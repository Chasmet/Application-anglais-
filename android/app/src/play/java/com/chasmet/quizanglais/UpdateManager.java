package com.chasmet.quizanglais;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.webkit.WebView;
import org.json.JSONObject;

/** Play distribution: Android/Google Play owns installation and update delivery. */
public final class UpdateManager {
    private final Activity activity;
    private final WebView webView;
    private volatile boolean released;

    public UpdateManager(Activity activity, WebView webView) {
        this.activity = activity;
        this.webView = webView;
    }

    public String getCurrentVersion() { return BuildConfig.VERSION_NAME; }
    public boolean isAutoCheckEnabled() { return false; }
    public void setAutoCheckEnabled(boolean ignored) { }
    public void autoCheck() { }
    public void resumePendingInstall() { }

    public void checkLatest(boolean userRequested) {
        if (userRequested) openStore();
    }

    /** Compatibility with older settings pages; never consumes an APK URL. */
    public void downloadAndInstall(String ignoredUrl, String ignoredVersion) { openStore(); }

    private void openStore() {
        activity.runOnUiThread(() -> {
            if (released) return;
            String packageName = BuildConfig.APPLICATION_ID.replaceFirst("\\.preview$", "");
            String status = "Les mises à jour de Parloya sont gérées par Google Play.";
            try {
                activity.startActivity(new Intent(Intent.ACTION_VIEW,
                        Uri.parse("market://details?id=" + packageName)).setPackage("com.android.vending"));
            } catch (android.content.ActivityNotFoundException noPlayStore) {
                try {
                    activity.startActivity(new Intent(Intent.ACTION_VIEW,
                            Uri.parse("https://play.google.com/store/apps/details?id=" + packageName)));
                } catch (android.content.ActivityNotFoundException noBrowser) {
                    status = "Ouvre Google Play et recherche Parloya pour vérifier les mises à jour.";
                }
            }
            webView.evaluateJavascript("if(window.onUpdateCheck)onUpdateCheck(false,"
                    + JSONObject.quote(getCurrentVersion()) + ",\"\","
                    + JSONObject.quote(status) + ");", null);
        });
    }

    public void release() { released = true; }
}
