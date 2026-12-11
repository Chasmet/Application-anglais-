package com.chasmet.quizanglais;

import android.content.Context;
import android.media.MediaMetadataRetriever;
import android.media.MediaPlayer;
import android.media.MediaRecorder;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import java.io.File;

/** Private pronunciation practice: microphone recordings never leave the device. */
public final class LocalRecordingManager {
    public interface Listener { void onState(String state, String message); }
    private final Context context;
    private final Handler main = new Handler(Looper.getMainLooper());
    private Listener listener;
    private MediaRecorder recorder;
    private MediaPlayer player;
    private File pending;
    private volatile File latest;
    private boolean released;
    private long generation;
    private final Runnable stopAfterLimit = () -> stopRecording();

    public LocalRecordingManager(Context value) {
        context = value.getApplicationContext();
        File old = new File(context.getCacheDir(), "language-practice.m4a");
        if (old.isFile() && old.length() > 512) latest = old;
    }
    public void setListener(Listener value) { listener = value; }
    public boolean hasRecording() { File file = latest; return file != null && file.isFile() && file.length() > 512; }
    public boolean isRecording() { return recorder != null; }
    private void emit(String state, String message) { if (!released && listener != null) listener.onState(state, message); }
    public void startRecording() {
        if (released || recorder != null) return;
        stopPlayback();
        pending = new File(context.getCacheDir(), "language-practice-pending.m4a");
        if (pending.exists()) pending.delete();
        try {
            recorder = Build.VERSION.SDK_INT >= 31 ? new MediaRecorder(context) : new MediaRecorder();
            recorder.setAudioSource(MediaRecorder.AudioSource.MIC);
            recorder.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
            recorder.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
            recorder.setAudioEncodingBitRate(96000);
            recorder.setAudioSamplingRate(44100);
            recorder.setOutputFile(pending.getAbsolutePath());
            recorder.setMaxDuration(60000);
            recorder.setOnInfoListener((mr, what, extra) -> { if (what == MediaRecorder.MEDIA_RECORDER_INFO_MAX_DURATION_REACHED && recorder == mr) stopRecording(); });
            recorder.setOnErrorListener((mr, what, extra) -> { if (recorder == mr) { discardPending(); emit("error", "L'enregistrement a été interrompu. Réessaie."); } });
            recorder.prepare(); recorder.start();
            main.postDelayed(stopAfterLimit, 60000);
            emit("recording", "Parle maintenant. Ton enregistrement reste sur cet appareil (60 secondes maximum).");
        } catch (Exception error) { discardPending(); emit("error", "Enregistrement indisponible. Vérifie l'autorisation du microphone."); }
    }
    public void stopRecording() {
        if (recorder == null) return;
        main.removeCallbacks(stopAfterLimit);
        MediaRecorder current = recorder; recorder = null;
        try { current.stop(); } catch (Exception ignored) { }
        try { current.release(); } catch (Exception ignored) { }
        File file = pending; pending = null;
        long duration = 0;
        if (file != null && file.isFile() && file.length() > 512) {
            MediaMetadataRetriever metadata = new MediaMetadataRetriever();
            try { metadata.setDataSource(file.getAbsolutePath()); duration = Long.parseLong(metadata.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION)); }
            catch (Exception ignored) { }
            finally { try { metadata.release(); } catch (Exception ignored) { } }
        }
        if (duration >= 200 && file != null) {
            File destination = new File(context.getCacheDir(), "language-practice.m4a");
            // Same-directory rename replaces the last take atomically on Android.
            if (file.renameTo(destination)) {
                latest = destination;
                emit("ready", "Enregistrement prêt. Réécoute-toi et compare avec la voix de la leçon.");
                return;
            }
        }
        if (file != null) file.delete();
        emit("error", "Enregistrement trop court ou interrompu. Appuie puis prononce une phrase complète.");
    }
    private void discardPending() {
        main.removeCallbacks(stopAfterLimit);
        if (recorder != null) { try { recorder.release(); } catch (Exception ignored) { } recorder = null; }
        if (pending != null) { pending.delete(); pending = null; }
    }
    public void playRecording() {
        if (released) return;
        stopRecording(); stopPlayback();
        if (!hasRecording()) { emit("error", "Enregistre d'abord ta voix."); return; }
        final long token = ++generation;
        try {
            MediaPlayer next = new MediaPlayer(); player = next; next.setDataSource(latest.getAbsolutePath());
            next.setOnPreparedListener(mp -> { if (!released && generation == token && player == mp) { mp.start(); emit("playing", "Écoute ta prononciation."); } });
            next.setOnCompletionListener(mp -> { if (generation == token && player == mp) { stopPlayback(); emit("ready", "Tu peux réécouter ou refaire ton enregistrement."); } });
            next.setOnErrorListener((mp, what, extra) -> { if (generation == token && player == mp) { stopPlayback(); emit("error", "Lecture de l'enregistrement indisponible."); } return true; });
            next.prepareAsync();
        } catch (Exception error) { stopPlayback(); emit("error", "Lecture de l'enregistrement indisponible."); }
    }
    public void stopPlayback() { generation++; if (player != null) { try { player.release(); } catch (Exception ignored) { } player = null; } }
    public void stop() { stopRecording(); stopPlayback(); }
    public void release() { stop(); released = true; listener = null; }
}
