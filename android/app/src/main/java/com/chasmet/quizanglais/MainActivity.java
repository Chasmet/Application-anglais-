package com.chasmet.quizanglais;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.media.AudioManager;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.graphics.Bitmap;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.os.Build;
import android.speech.RecognitionSupport;
import android.speech.RecognitionSupportCallback;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Locale;
import java.util.Set;

public class MainActivity extends Activity {
    private static final int REQUEST_RECORD_AUDIO = 41;
    private static final String TTS_UTTERANCE_ID = "quiz-english";
    private static final String TTS_FRENCH_UTTERANCE_ID = "quiz-french";

    private WebView webView;
    private CommerceManager commerce;
    private MultilingualAudioManager multilingualAudio;
    private LocalRecordingManager localRecording;
    private KokoroTtsManager kokoro;
    private SpeechRecognizer speechRecognizer;
    private UpdateManager updateManager;
    private BackupManager backupManager;
    private AudioManager audioManager;
    private String currentRequestId = "", currentText = "";
    private float currentRate = .78f;
    private String currentLanguage = "en-US";
    private int recognitionGeneration = 0;
    private boolean destroyed = false;
    private final AudioManager.OnAudioFocusChangeListener focusListener = change -> {
        if (change < 0) runOnUiThread(() -> { stopAllAudio(); cancelRecognition(); evaluate("if(window.onNativeAudioInterrupted)window.onNativeAudioInterrupted();"); });
    };
    private String pendingRecognitionLang = "en-US";
    private boolean recognitionBusy = false;
    private android.window.OnBackInvokedCallback platformBackCallback;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);
        NativeRuntimeCheck.verify();
        if (Build.VERSION.SDK_INT >= 33 && BuildConfig.PLAY_DISTRIBUTION) {
            platformBackCallback = this::handleBackNavigation;
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, platformBackCallback);
        }
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        setContentView(R.layout.activity_main);
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.appRoot), (view, insets) -> {
            Insets safe = insets.getInsets(WindowInsetsCompat.Type.systemBars()
                    | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
            return insets;
        });

        multilingualAudio = new MultilingualAudioManager(this);
        multilingualAudio.setListener(new MultilingualAudioManager.Listener() {
            public void onStarted(String id) { sendTtsStarted(id); }
            public void onFinished(String id, String status) { sendTtsFinished(id, status); }
        });
        localRecording = new LocalRecordingManager(this);
        localRecording.setListener((state, message) -> {
            evaluate("if(window.onNativeRecordingState)window.onNativeRecordingState(" + JSONObject.quote(state) + "," + JSONObject.quote(message) + ");");
            if (("ready".equals(state) || "error".equals(state)) && audioManager != null) audioManager.abandonAudioFocus(focusListener);
        });
        kokoro = new KokoroTtsManager(this);
        audioManager = (AudioManager) getSystemService(AUDIO_SERVICE);
        kokoro.setPlaybackListener(new KokoroTtsManager.PlaybackListener() {
            public void onStarted(String id) { sendTtsStarted(id); }
            public void onFinished(String id, boolean success) {
                if (!id.equals(currentRequestId)) return;
                if (success) sendTtsFinished(id, "done"); else speakSystem(currentText, currentRate, currentLanguage, id);
            }
        });
        webView = findViewById(R.id.webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setTextZoom(Math.round(getResources().getConfiguration().fontScale * 100));
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override public void onPageStarted(WebView view, String url, Bitmap icon) { stopAllAudio(); cancelRecognition(); }
            private boolean navigate(String url) {
                if (url.startsWith("file:///android_asset/")) return false;
                if (url.startsWith("https://")) { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception ignored) {} }
                return true;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, String url) { return navigate(url); }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) { return navigate(request.getUrl().toString()); }
        });
        webView.setWebChromeClient(new WebChromeClient());
        updateManager = new UpdateManager(this, webView);
        backupManager = new BackupManager(this, webView);
        webView.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        webView.addJavascriptInterface(new SpeechBridge(), "AndroidSpeech");
        webView.addJavascriptInterface(new UpdateBridge(), "AndroidUpdater");
        webView.addJavascriptInterface(new BackupBridge(), "AndroidBackup");
        commerce = new CommerceManager(this, webView, () -> { stopAllAudio(); cancelRecognition(); });
        webView.loadUrl("file:///android_asset/index.html");
        webView.postDelayed(() -> { if (updateManager != null) updateManager.autoCheck(); }, 1800);
    }

    private void evaluate(String script) { if (webView != null && !destroyed) webView.evaluateJavascript(script, null); }
    private void stopAllAudio() {
        currentRequestId = "";
        if (kokoro != null) kokoro.stop();
        if (multilingualAudio != null) multilingualAudio.stop();
        if (localRecording != null) localRecording.stop();
        if (audioManager != null) audioManager.abandonAudioFocus(focusListener);
    }
    private void sendTtsStarted(String id) { runOnUiThread(() -> { if (id.equals(currentRequestId)) evaluate("if(window.onNativeTtsStarted)window.onNativeTtsStarted(" + JSONObject.quote(id) + ");"); }); }
    private void sendTtsFinished(String id, String status) {
        runOnUiThread(() -> {
            if (!id.equals(currentRequestId)) return;
            currentRequestId = "";
            if (audioManager != null) audioManager.abandonAudioFocus(focusListener);
            evaluate("if(window.onNativeTtsFinished)window.onNativeTtsFinished(" + JSONObject.quote(id) + "," + JSONObject.quote(status) + ");");
        });
    }
    private void speakSystem(String text, float rate, String language, String id) {
        if (multilingualAudio == null) { sendTtsFinished(id, "not_ready"); return; }
        multilingualAudio.speak(text, rate, language, id);
    }
    private void speakRequest(String text, float rate, String language, String id) {
        runOnUiThread(() -> {
            stopAllAudio(); cancelRecognition();
            currentRequestId = id; currentText = text; currentRate = rate;
            Locale locale = MultilingualAudioManager.localeFor(language);
            if (locale == null) { sendTtsFinished(id, "unsupported"); return; }
            currentLanguage = locale.toLanguageTag();
            if (text == null || text.trim().isEmpty()) { sendTtsFinished(id, "done"); return; }
            if (audioManager != null && audioManager.requestAudioFocus(focusListener, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT) != AudioManager.AUDIOFOCUS_REQUEST_GRANTED) { sendTtsFinished(id, "error"); return; }
            // Kokoro's existing model is English-only. Every other language uses its own voice.
            if ("en".equals(locale.getLanguage()) && "natural".equals(getSharedPreferences("quiz_anglais_voice", MODE_PRIVATE).getString("engine", "fast")) && kokoro != null && kokoro.speak(text, rate, id)) return;
            speakSystem(text, rate, currentLanguage, id);
        });
    }
    private void cancelRecognition() {
        recognitionGeneration++; recognitionBusy = false;
        if (speechRecognizer != null) { try { speechRecognizer.cancel(); speechRecognizer.destroy(); } catch (Exception ignored) {} speechRecognizer = null; }
    }

    private void sendSpeechResult(String text) {
        recognitionBusy = false;
        if (webView == null) return;
        final String quoted = JSONObject.quote(text == null ? "" : text);
        runOnUiThread(() -> webView.evaluateJavascript("if(window.onNativeSpeechResult){window.onNativeSpeechResult(" + quoted + ");}", null));
    }

    private void sendSpeechError(String text) {
        recognitionBusy = false;
        if (webView == null) return;
        final String quoted = JSONObject.quote(text == null ? "Erreur de reconnaissance" : text);
        runOnUiThread(() -> webView.evaluateJavascript("if(window.onNativeSpeechError){window.onNativeSpeechError(" + quoted + ");}", null));
    }

    private String speechErrorLabel(int code) {
        switch (code) {
            case SpeechRecognizer.ERROR_AUDIO: return "erreur audio";
            case SpeechRecognizer.ERROR_CLIENT: return "reconnaissance interrompue";
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: return "permission micro refusée";
            case SpeechRecognizer.ERROR_NETWORK: return "réseau indisponible pour ce moteur";
            case SpeechRecognizer.ERROR_NETWORK_TIMEOUT: return "délai réseau dépassé";
            case SpeechRecognizer.ERROR_NO_MATCH: return "je n’ai pas compris, recommence";
            case SpeechRecognizer.ERROR_RECOGNIZER_BUSY: return "micro déjà occupé";
            case SpeechRecognizer.ERROR_SERVER: return "service de reconnaissance indisponible";
            case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: return "aucune parole détectée";
            case SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED: return "Cette langue n’est pas prise en charge par le moteur vocal. Tu peux répondre au clavier.";
            case SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE: return "Le module vocal de cette langue doit être installé. Tu peux répondre au clavier.";
            default: return "erreur de reconnaissance (" + code + ")";
        }
    }

    private void ensureSpeechRecognizer() {
        if (speechRecognizer != null) return;
        final int requestGeneration = recognitionGeneration;
        if (BuildConfig.PLAY_DISTRIBUTION && Build.VERSION.SDK_INT >= 31) {
            speechRecognizer = SpeechRecognizer.createOnDeviceSpeechRecognizer(this);
        } else {
            speechRecognizer = SpeechRecognizer.createSpeechRecognizer(this);
        }
        speechRecognizer.setRecognitionListener(new RecognitionListener() {
            @Override public void onReadyForSpeech(Bundle params) { if (requestGeneration == recognitionGeneration) evaluate("if(window.onNativeSpeechState)window.onNativeSpeechState(\"listening\");"); }
            @Override public void onBeginningOfSpeech() { }
            @Override public void onRmsChanged(float rmsdB) { }
            @Override public void onBufferReceived(byte[] buffer) { }
            @Override public void onEndOfSpeech() { if (requestGeneration == recognitionGeneration) evaluate("if(window.onNativeSpeechState)window.onNativeSpeechState(\"processing\");"); }
            @Override public void onPartialResults(Bundle partialResults) { }
            @Override public void onEvent(int eventType, Bundle params) { }
            @Override public void onError(int error) { if (requestGeneration == recognitionGeneration) sendSpeechError(speechErrorLabel(error)); }
            @Override public void onResults(Bundle results) {
                if (requestGeneration != recognitionGeneration) return;
                ArrayList<String> matches = results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                sendSpeechResult(matches != null && !matches.isEmpty() ? matches.get(0) : "");
            }
        });
    }

    private boolean containsLanguage(java.util.List<String> values, Locale locale) {
        if (values == null) return false;
        for (String value : values) if (locale.getLanguage().equals(Locale.forLanguageTag(value.replace('_', '-')).getLanguage())) return true;
        return false;
    }
    private boolean recognitionAvailable() {
        if (BuildConfig.PLAY_DISTRIBUTION) {
            return Build.VERSION.SDK_INT >= 31 && SpeechRecognizer.isOnDeviceRecognitionAvailable(this);
        }
        return SpeechRecognizer.isRecognitionAvailable(this);
    }
    private void startNativeRecognition(String language) {
        Locale locale = MultilingualAudioManager.localeFor(language);
        if (locale == null) { sendSpeechError("Langue de reconnaissance non prise en charge."); return; }
        if (!recognitionAvailable()) {
            sendSpeechError(BuildConfig.PLAY_DISTRIBUTION
                    ? "La reconnaissance vocale locale nécessite Android 12 ou plus et un moteur compatible installé. Tu peux utiliser le clavier ou t’enregistrer et te réécouter, sans envoi de ta voix."
                    : "Reconnaissance vocale non disponible sur ce téléphone. Tu peux répondre au clavier.");
            return;
        }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            pendingRecognitionLang = locale.toLanguageTag();
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQUEST_RECORD_AUDIO);
            return;
        }
        if (recognitionBusy) return;
        stopAllAudio(); cancelRecognition();
        try { ensureSpeechRecognizer(); }
        catch (Exception unavailable) { sendSpeechError("Le moteur vocal local n’est pas disponible. Le clavier et la réécoute restent utilisables."); return; }
        recognitionBusy = true;
        final int requestGeneration = recognitionGeneration;
        Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, locale.toLanguageTag());
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, locale.toLanguageTag());
        intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3);
        intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, false);
        if (BuildConfig.PLAY_DISTRIBUTION) intent.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true);
        Runnable listen = () -> {
            if (requestGeneration != recognitionGeneration || speechRecognizer == null || destroyed) return;
            try { speechRecognizer.startListening(intent); }
            catch (Exception error) { sendSpeechError("Micro indisponible. Tu peux répondre au clavier."); }
        };
        if (Build.VERSION.SDK_INT >= 33) {
            try {
                speechRecognizer.checkRecognitionSupport(intent, getMainExecutor(), new RecognitionSupportCallback() {
                    @Override public void onSupportResult(RecognitionSupport support) {
                        if (requestGeneration != recognitionGeneration) return;
                        boolean supported = containsLanguage(support.getInstalledOnDeviceLanguages(), locale)
                                || (!BuildConfig.PLAY_DISTRIBUTION && containsLanguage(support.getOnlineLanguages(), locale));
                        if (supported) listen.run();
                        else sendSpeechError("Reconnaissance non disponible pour cette langue sur cet appareil. Tu peux écouter puis répondre au clavier.");
                    }
                    @Override public void onError(int error) {
                        if (requestGeneration != recognitionGeneration) return;
                        // Older engines cannot report their catalog. Wolof must never use a guessed French/English recognizer.
                        if ("wo".equals(locale.getLanguage())) sendSpeechError("Le moteur ne confirme pas la reconnaissance en wolof. Écoute la leçon et réponds au clavier.");
                        else listen.run();
                    }
                });
            } catch (Exception error) {
                if ("wo".equals(locale.getLanguage())) sendSpeechError("Reconnaissance wolof indisponible sur cet appareil. Tu peux répondre au clavier.");
                else listen.run();
            }
        } else if ("wo".equals(locale.getLanguage())) {
            sendSpeechError("La reconnaissance wolof ne peut pas être vérifiée sur cette version Android. Tu peux répondre au clavier.");
        } else listen.run();
    }

    public final class TtsBridge {
        @JavascriptInterface public boolean isLocalOnly() { return BuildConfig.PLAY_DISTRIBUTION; }
        @JavascriptInterface public void speak(String text, float rate) { MainActivity.this.speakRequest(text, rate, "en-US", "legacy-" + System.nanoTime()); }
        @JavascriptInterface public void speakWithLanguage(String text, float rate, String language) { MainActivity.this.speakRequest(text, rate, language, "legacy-" + System.nanoTime()); }
        @JavascriptInterface public void speakRequest(String text, float rate, String language, String id) { if (id != null) MainActivity.this.speakRequest(text, rate, language, id); }
        @JavascriptInterface public void stop() { runOnUiThread(MainActivity.this::stopAllAudio); }
        @JavascriptInterface public boolean preload(String text, float rate) { return "natural".equals(getEngine()) && kokoro != null && kokoro.preload(text, rate); }
        @JavascriptInterface public String getEngine() { return getSharedPreferences("quiz_anglais_voice", MODE_PRIVATE).getString("engine", "fast"); }
        @JavascriptInterface public void setEngine(String engine) {
            if (!"fast".equals(engine) && !"natural".equals(engine)) return;
            getSharedPreferences("quiz_anglais_voice", MODE_PRIVATE).edit().putString("engine", engine).apply();
            runOnUiThread(() -> { stopAllAudio(); if ("natural".equals(engine)) kokoro.prepare(); });
        }
        @JavascriptInterface public String getVoiceName() { return "natural".equals(getEngine()) && kokoro != null ? kokoro.getStatus() : multilingualAudio == null ? "Initialisation" : multilingualAudio.getVoiceName("en-US"); }
        @JavascriptInterface public String getFrenchVoiceName() { return multilingualAudio == null ? "Initialisation" : multilingualAudio.getVoiceName("fr-FR"); }
        @JavascriptInterface public String getAvailableLanguages() { return multilingualAudio == null ? "[]" : multilingualAudio.getAvailableLanguages(); }
        @JavascriptInterface public String getLanguageStatus(String language) { return multilingualAudio == null ? "{\"available\":false,\"message\":\"Initialisation\"}" : multilingualAudio.getLanguageStatus(language); }
        @JavascriptInterface public void installVoices() { runOnUiThread(() -> { try { startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA)); } catch (Exception ignored) { } }); }
        @JavascriptInterface public boolean isKokoroReady() { return kokoro != null && kokoro.isReady(); }
        @JavascriptInterface public boolean isFrenchReady() { return multilingualAudio != null && multilingualAudio.isLanguageReady("fr-FR"); }
    }
    public final class BackupBridge {
        @JavascriptInterface public void exportData(String json) { runOnUiThread(() -> backupManager.exportData(json)); }
        @JavascriptInterface public void importData() { runOnUiThread(() -> backupManager.importData()); }
    }

    private void startLocalRecording() {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQUEST_RECORD_AUDIO);
            evaluate("if(window.onNativeRecordingState)window.onNativeRecordingState('error','Autorise le microphone puis appuie de nouveau sur Enregistrer.');");
            return;
        }
        stopAllAudio(); cancelRecognition();
        if (localRecording == null) return;
        if (audioManager != null && audioManager.requestAudioFocus(focusListener, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT) != AudioManager.AUDIOFOCUS_REQUEST_GRANTED) {
            evaluate("if(window.onNativeRecordingState)window.onNativeRecordingState('error','Le microphone est momentanément indisponible.');"); return;
        }
        localRecording.startRecording();
    }
    private void playLocalRecording() {
        stopAllAudio(); cancelRecognition();
        if (localRecording == null) return;
        if (audioManager != null && audioManager.requestAudioFocus(focusListener, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT) != AudioManager.AUDIOFOCUS_REQUEST_GRANTED) return;
        localRecording.playRecording();
    }
    public final class SpeechBridge {
        @JavascriptInterface public void startRecording() { runOnUiThread(MainActivity.this::startLocalRecording); }
        @JavascriptInterface public void stopRecording() { runOnUiThread(() -> { if (localRecording != null) localRecording.stop(); }); }
        @JavascriptInterface public void playRecording() { runOnUiThread(MainActivity.this::playLocalRecording); }
        @JavascriptInterface public boolean hasRecording() { return localRecording != null && localRecording.hasRecording(); }
        @JavascriptInterface public void startRecognition(final String language) { runOnUiThread(() -> startNativeRecognition(language)); }
        @JavascriptInterface public void cancelRecognition() { runOnUiThread(MainActivity.this::cancelRecognition); }
        @JavascriptInterface public boolean isAvailable() { return recognitionAvailable(); }
        @JavascriptInterface public boolean isOnDeviceOnly() { return BuildConfig.PLAY_DISTRIBUTION; }
    }

    public final class UpdateBridge {
        @JavascriptInterface public boolean isPlayStoreBuild() { return BuildConfig.PLAY_DISTRIBUTION; }
        @JavascriptInterface public String getCurrentVersion() { return updateManager == null ? BuildConfig.VERSION_NAME : updateManager.getCurrentVersion(); }
        @JavascriptInterface public boolean isAutoCheckEnabled() { return updateManager != null && updateManager.isAutoCheckEnabled(); }
        @JavascriptInterface public void setAutoCheckEnabled(boolean enabled) { if (updateManager != null) updateManager.setAutoCheckEnabled(enabled); }
        @JavascriptInterface public void checkLatest() { if (updateManager != null) updateManager.checkLatest(true); }
        @JavascriptInterface public void downloadAndInstall(String url, String version) { if (updateManager != null) updateManager.downloadAndInstall(url, version); }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQUEST_RECORD_AUDIO) {
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) sendSpeechError("Micro autorisé. Appuie de nouveau sur le micro pour parler.");
            else sendSpeechError("permission micro refusée");
        }
    }

    @Override
    // Play API 33+ uses platformBackCallback; this override is required by
    // Android 7–12 and the preserved direct variant. Lint cannot infer flavors.
    @SuppressLint("GestureBackNavigation")
    public void onBackPressed() {
        handleBackNavigation();
    }

    private void handleBackNavigation() {
        if (commerce != null && commerce.handleBack()) return;
        final WebView current = webView;
        final String currentUrl = current == null ? null : current.getUrl();
        final String page = currentUrl == null ? null : Uri.parse(currentUrl).getLastPathSegment();
        // Match the settings page Home link and rebuild its accessible content.
        if ("settings.html".equals(page)) {
            current.loadUrl("file:///android_asset/index.html");
            return;
        }
        if ("course.html".equals(page) || "index.html".equals(page)) {
            current.evaluateJavascript("(function(){return typeof window.appBack==='function' && window.appBack()===true;})()", handled -> {
                if (destroyed || webView != current || !currentUrl.equals(current.getUrl()) || "true".equals(handled)) return;
                // These two screens have fixed parents. Old WebView history must
                // never reopen an earlier course when leaving language selection.
                if ("course.html".equals(page)) current.loadUrl("file:///android_asset/index.html");
                else leaveRootScreen();
            });
            return;
        }
        if (webView != null && webView.canGoBack()) { webView.goBack(); return; }
        if (webView != null && webView.getUrl() != null && webView.getUrl().endsWith("quiz.html")) { evaluate("if(window.appBack)window.appBack();"); return; }
        super.onBackPressed();
    }

    private void leaveRootScreen() { super.onBackPressed(); }

    @Override protected void onPause() {
        if (commerce != null) commerce.pause();
        stopAllAudio(); cancelRecognition();
        evaluate("if(window.onNativeAudioInterrupted)window.onNativeAudioInterrupted();");
        super.onPause();
    }
    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (backupManager != null) backupManager.onResult(request, result, data);
    }
    @Override protected void onResume() { super.onResume(); if (commerce != null) commerce.resume(); if (updateManager != null) updateManager.resumePendingInstall(); if (multilingualAudio != null) multilingualAudio.refreshVoices(); }
    @Override
    protected void onDestroy() {
        destroyed = true;
        if (commerce != null) commerce.close();
        if (Build.VERSION.SDK_INT >= 33 && platformBackCallback != null) {
            getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(platformBackCallback);
            platformBackCallback = null;
        }
        if (backupManager != null) backupManager.release();
        recognitionBusy = false;
        if (speechRecognizer != null) {
            try { speechRecognizer.cancel(); } catch (Exception ignored) { }
            try { speechRecognizer.destroy(); } catch (Exception ignored) { }
            speechRecognizer = null;
        }
        if (updateManager != null) { updateManager.release(); updateManager = null; }
        if (webView != null) {
            webView.removeJavascriptInterface("AndroidTTS");
            webView.removeJavascriptInterface("AndroidSpeech");
            webView.removeJavascriptInterface("AndroidUpdater");
            webView.removeJavascriptInterface("AndroidBackup");
            webView.destroy();
        }
        if (kokoro != null) kokoro.release();
        if (multilingualAudio != null) { multilingualAudio.release(); multilingualAudio = null; }
        if (localRecording != null) { localRecording.release(); localRecording = null; }
        super.onDestroy();
    }
}
