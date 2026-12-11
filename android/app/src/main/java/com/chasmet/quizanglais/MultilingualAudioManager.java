package com.chasmet.quizanglais;

import android.content.Context;
import android.media.MediaPlayer;
import android.media.PlaybackParams;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.text.Normalizer;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Language-strict speech: authentic bundled lessons, then a matching Android voice. */
public final class MultilingualAudioManager {
    public interface Listener { void onStarted(String id); void onFinished(String id, String status); }
    private static final String[] LANGUAGES = {"en-US", "es-ES", "fr-FR", "ar-SA", "de-DE", "wo-SN"};
    private final Context context;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private final Map<String, String> wolofClips = new HashMap<>();
    private volatile List<Voice> voices = Collections.emptyList();
    private volatile boolean ready, released;
    private volatile String statuses = "[]";
    private TextToSpeech tts;
    private MediaPlayer player;
    private Listener listener;
    private long generation;
    private String currentId = "", utteranceId = "", phrase = "";
    private Locale currentLocale = Locale.US;
    private float currentRate = .82f;
    private boolean triedOffline, ttsStarted;
    private Voice selectedVoice;

    public MultilingualAudioManager(Context value) {
        context = value.getApplicationContext();
        loadClipIndex();
        tts = new TextToSpeech(context, status -> main.post(() -> {
            if (released || tts == null) return;
            ready = status == TextToSpeech.SUCCESS;
            if (ready) {
                try { Set<Voice> available = tts.getVoices(); if (available != null) voices = new ArrayList<>(available); } catch (Exception ignored) { }
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { main.post(() -> { if (id.equals(utteranceId)) { ttsStarted = true; if (listener != null) listener.onStarted(currentId); } }); }
                    @Override public void onDone(String id) { main.post(() -> { if (id.equals(utteranceId)) finish("done"); }); }
                    @Override public void onError(String id) { main.post(() -> failVoice(id)); }
                    @Override public void onError(String id, int code) { main.post(() -> failVoice(id)); }
                });
            }
            updateStatuses();
        }));
        updateStatuses();
    }

    public void setListener(Listener value) { listener = value; }
    public void refreshVoices() {
        if (!ready || released || tts == null) return;
        try { Set<Voice> available = tts.getVoices(); if (available != null) voices = new ArrayList<>(available); } catch (Exception ignored) { }
        updateStatuses();
    }
    public static Locale localeFor(String language) {
        if (language == null || language.trim().isEmpty()) return Locale.US;
        Locale locale = Locale.forLanguageTag(language.replace('_', '-'));
        for (String allowed : LANGUAGES) {
            Locale candidate = Locale.forLanguageTag(allowed);
            if (candidate.getLanguage().equals(locale.getLanguage())) return locale.getCountry().isEmpty() ? candidate : locale;
        }
        return null;
    }
    private static String key(String text) {
        return Normalizer.normalize(text == null ? "" : text, Normalizer.Form.NFC).trim().toLowerCase(Locale.ROOT)
            .replace('\u2019', '\'').replace('\u2018', '\'').replaceAll("\\s+", " ");
    }
    private void loadClipIndex() {
        try (InputStream input = context.getAssets().open("audio/wo/manifest.json")) {
            java.io.ByteArrayOutputStream data = new java.io.ByteArrayOutputStream();
            byte[] buffer = new byte[8192]; int n; while ((n = input.read(buffer)) != -1) data.write(buffer, 0, n);
            JSONArray clips = new JSONObject(new String(data.toByteArray(), StandardCharsets.UTF_8)).getJSONArray("clips");
            for (int i = 0; i < clips.length(); i++) {
                JSONObject clip = clips.getJSONObject(i);
                String file = clip.getString("file");
                if (file.matches("audio/wo/[a-zA-Z0-9_-]+\\.(wav|mp3|ogg)")) wolofClips.put(key(clip.getString("text")), file);
            }
        } catch (Exception ignored) { /* Exact device voice remains possible when no pack is bundled. */ }
    }
    private boolean usable(Voice voice, Locale locale, boolean offlineOnly) {
        if (voice == null || voice.getLocale() == null || !locale.getLanguage().equals(voice.getLocale().getLanguage())) return false;
        if ((offlineOnly || BuildConfig.PLAY_DISTRIBUTION) && voice.isNetworkConnectionRequired()) return false;
        Set<String> features = voice.getFeatures();
        return features == null || !features.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED);
    }
    private Voice bestVoice(Locale locale, boolean offlineOnly) {
        Voice best = null; long bestScore = Long.MIN_VALUE;
        for (Voice voice : voices) {
            if (!usable(voice, locale, offlineOnly)) continue;
            // Quality dominates. A region match and offline availability resolve close ties.
            long score = (long) voice.getQuality() * 10000L;
            if (locale.getCountry().equals(voice.getLocale().getCountry())) score += 1000;
            if (!voice.isNetworkConnectionRequired()) score += 100;
            score -= Math.max(0, voice.getLatency());
            if (score > bestScore) { best = voice; bestScore = score; }
        }
        return best;
    }
    private JSONObject statusFor(Locale locale) {
        JSONObject out = new JSONObject();
        try {
            Voice voice = bestVoice(locale, false);
            int clips = "wo".equals(locale.getLanguage()) ? wolofClips.size() : 0;
            out.put("language", locale.getLanguage()); out.put("locale", locale.toLanguageTag());
            out.put("ready", ready || clips > 0); out.put("available", voice != null || clips > 0);
            out.put("ttsAvailable", ready && voice != null); out.put("bundledCount", clips);
            out.put("voice", clips > 0 ? "Wolof · audio des leçons" : voice == null ? "Voix à installer" : voice.getName());
            out.put("quality", voice == null ? 0 : voice.getQuality());
            out.put("requiresNetwork", clips == 0 && voice != null && voice.isNetworkConnectionRequired());
            out.put("localOnly", BuildConfig.PLAY_DISTRIBUTION);
            out.put("message", clips > 0 ? "Audio wolof embarqué pour les leçons" : voice != null
                    ? (BuildConfig.PLAY_DISTRIBUTION ? "Voix locale disponible" : "Voix disponible")
                    : ready ? (BuildConfig.PLAY_DISTRIBUTION ? "Installe une voix hors ligne pour cette langue dans les réglages Android" : "Aucune voix dans cette langue sur cet appareil")
                    : "Initialisation des voix");
        } catch (Exception ignored) { }
        return out;
    }
    private void updateStatuses() {
        JSONArray array = new JSONArray(); for (String language : LANGUAGES) array.put(statusFor(Locale.forLanguageTag(language))); statuses = array.toString();
    }
    public String getAvailableLanguages() { return statuses; }
    public String getLanguageStatus(String language) { Locale locale = localeFor(language); return locale == null ? "{\"available\":false,\"message\":\"Langue non prise en charge\"}" : statusFor(locale).toString(); }
    public boolean isLanguageReady(String language) { Locale locale = localeFor(language); return locale != null && (bestVoice(locale, false) != null || ("wo".equals(locale.getLanguage()) && !wolofClips.isEmpty())); }
    public String getVoiceName(String language) { Locale locale = localeFor(language); if (locale == null) return "Voix indisponible"; return statusFor(locale).optString("voice", "Voix indisponible"); }

    public void speak(String text, float rate, String language, String id) {
        stop();
        if (released) return;
        currentId = id; phrase = text; currentRate = Math.max(.45f, Math.min(rate, 1.25f));
        currentLocale = localeFor(language);
        if (currentLocale == null) { finish("unsupported"); return; }
        String clip = "wo".equals(currentLocale.getLanguage()) ? wolofClips.get(key(text)) : null;
        if (clip != null) { playClip(clip, generation); return; }
        if (!ready) { finish("not_ready"); return; }
        selectedVoice = bestVoice(currentLocale, false); triedOffline = false;
        if (selectedVoice == null) { finish("unavailable"); return; }
        speakWithVoice(selectedVoice);
    }
    private void speakWithVoice(Voice voice) {
        if (tts == null || voice == null || !usable(voice, currentLocale, false)) { finish("unavailable"); return; }
        if (tts.setVoice(voice) != TextToSpeech.SUCCESS) { failVoice(utteranceId); return; }
        // Never allow an engine to silently fall back to a different language.
        Voice actual = tts.getVoice();
        if (!usable(actual, currentLocale, false)) { finish("unavailable"); return; }
        selectedVoice = voice; ttsStarted = false; tts.setPitch(1f); tts.setSpeechRate(currentRate);
        utteranceId = currentId + ":" + generation + ":" + (triedOffline ? "offline" : "primary");
        android.os.Bundle parameters = new android.os.Bundle();
        if (BuildConfig.PLAY_DISTRIBUTION) parameters.putString(TextToSpeech.Engine.KEY_FEATURE_EMBEDDED_SYNTHESIS, "true");
        if (tts.speak(phrase, TextToSpeech.QUEUE_FLUSH, parameters, utteranceId) == TextToSpeech.ERROR) failVoice(utteranceId);
        final String expected = utteranceId;
        if (voice.isNetworkConnectionRequired()) main.postDelayed(() -> {
            if (!released && !expected.isEmpty() && expected.equals(utteranceId) && !ttsStarted) {
                tts.stop(); failVoice(expected);
            }
        }, 7000);
    }
    private void failVoice(String id) {
        if (!id.equals(utteranceId) || currentId.isEmpty()) return;
        if (!triedOffline && selectedVoice != null && selectedVoice.isNetworkConnectionRequired()) {
            triedOffline = true; Voice offline = bestVoice(currentLocale, true);
            if (offline != null) { speakWithVoice(offline); return; }
        }
        finish("error");
    }
    private void playClip(String path, long token) {
        worker.execute(() -> {
            try {
                File clip = new File(context.getCacheDir(), "lesson-" + path.substring(path.lastIndexOf('/') + 1));
                if (!clip.exists() || clip.length() < 44) {
                    File temp = new File(clip.getPath() + ".tmp");
                    try (InputStream input = context.getAssets().open(path); FileOutputStream out = new FileOutputStream(temp)) {
                        byte[] bytes = new byte[8192]; int n; while ((n = input.read(bytes)) != -1) out.write(bytes, 0, n);
                    }
                    if (!temp.renameTo(clip)) { temp.delete(); throw new IllegalStateException("Audio indisponible"); }
                }
                main.post(() -> {
                    if (released || generation != token || currentId.isEmpty()) return;
                    try {
                        MediaPlayer next = new MediaPlayer(); player = next; next.setDataSource(clip.getAbsolutePath());
                        next.setOnPreparedListener(mp -> {
                            if (generation != token || player != mp || released) return;
                            try { mp.setPlaybackParams(new PlaybackParams().setSpeed(Math.max(.65f, Math.min(currentRate / .82f, 1.35f))).setPitch(1f)); } catch (Exception ignored) { }
                            mp.start(); if (listener != null) listener.onStarted(currentId);
                        });
                        next.setOnCompletionListener(mp -> { if (generation == token && player == mp) { releasePlayer(); finish("done"); } });
                        next.setOnErrorListener((mp, what, extra) -> { if (generation == token && player == mp) { releasePlayer(); finish("error"); } return true; });
                        next.prepareAsync();
                    } catch (Exception error) { releasePlayer(); finish("error"); }
                });
            } catch (Exception error) { main.post(() -> { if (generation == token) finish("error"); }); }
        });
    }
    private void finish(String status) {
        String id = currentId; currentId = ""; utteranceId = "";
        if (listener != null && !id.isEmpty()) listener.onFinished(id, status);
    }
    private void releasePlayer() { if (player != null) { try { player.release(); } catch (Exception ignored) { } player = null; } }
    public void stop() { generation++; currentId = ""; utteranceId = ""; if (tts != null) tts.stop(); releasePlayer(); }
    public void release() { released = true; stop(); listener = null; worker.shutdownNow(); if (tts != null) { tts.shutdown(); tts = null; } }
}
