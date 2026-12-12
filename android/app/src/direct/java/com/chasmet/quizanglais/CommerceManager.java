package com.chasmet.quizanglais;
import android.app.Activity;
import android.webkit.WebView;
/** Direct APK deliberately has no payment system or time restriction. */
final class CommerceManager {
    CommerceManager(Activity activity, WebView web, Runnable stopAudio) {}
    void resume() {}
    void pause() {}
    void close() {}
    boolean handleBack() { return false; }
}
