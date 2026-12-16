package com.chasmet.quizanglais;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.util.AtomicFile;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.Toast;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.view.View;
import android.view.ViewGroup;
import android.text.InputType;
import com.android.billingclient.api.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import java.util.*;

final class CommerceManager implements PurchasesUpdatedListener {
    static final String MONTH = "parloya_monthly";
    static final String LIFE = "parloya_lifetime";
    private final Activity host;
    private final WebView web;
    private final Runnable stopAudio;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private final AtomicFile ledger;
    private final BillingClient client;
    private final PublicKey publicKey;
    private final PurchaseAccessState purchaseAccess = new PurchaseAccessState();
    private volatile long used;
    private volatile String plan = "trial";
    private long wall, uptime, lastRefresh, savedAt;
    private int boot;
    private static final int MAGIC = 0x504C5932;
    private boolean foreground, closed, paid, connecting, pending, purchaseOpen, reviewAccess;
    private boolean hasAccess() { return paid || reviewAccess; }
    private int generation;
    private AlertDialog gate, menu;
    private final Runnable tick = new Runnable() {
        public void run() {
            if (closed || !foreground) return;
            account();
            if (SystemClock.elapsedRealtime() - lastRefresh >= 60000) connectOrRefresh();
            enforce();
            ui.postDelayed(this, 1000);
        }
    };
    CommerceManager(Activity activity, WebView webView, Runnable stopAudio) {
        host = activity; web = webView; this.stopAudio = stopAudio;
        ledger = new AtomicFile(new File(host.getNoBackupFilesDir(), "parloya-trial-v1"));
        loadClock();
        publicKey = readKey();
        client = BillingClient.newBuilder(host).setListener(this)
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .enableAutoServiceReconnection().build();
        web.addJavascriptInterface(new Object() {
            @JavascriptInterface public void openOffers() { ui.post(() -> showOffers(false)); }
            @JavascriptInterface public String accessPlan() { return plan; }
            @JavascriptInterface public long remainingSeconds() { return Math.max(0, (TrialClock.LIMIT - used + 999) / 1000); }
        }, "AndroidCommerce");
    }
    private void loadClock() {
        wall = System.currentTimeMillis();
        uptime = SystemClock.elapsedRealtime();
        boot = android.provider.Settings.Global.getInt(host.getContentResolver(),
            android.provider.Settings.Global.BOOT_COUNT, -1);
        try (DataInputStream in = new DataInputStream(ledger.openRead())) {
            long first = in.readLong();
            if (first == MAGIC) {
                long prior = in.readLong(), timestamp = in.readLong(), elapsed = in.readLong();
                int priorBoot = in.readInt();
                used = TrialClock.advance(prior, wall, timestamp, uptime, elapsed,
                    boot >= 0 && priorBoot == boot);
            } else {
                used = TrialClock.migrate(first);
            }
            if (in.read() != -1) used = TrialClock.LIMIT;
        } catch (FileNotFoundException missing) {
            used = ledger.getBaseFile().exists() ? TrialClock.LIMIT : 0;
        } catch (IOException damaged) { used = TrialClock.LIMIT; }
        persist();
    }
    private void persist() {
        FileOutputStream out = null;
        try {
            out = ledger.startWrite();
            DataOutputStream data = new DataOutputStream(out);
            data.writeLong(MAGIC);
            data.writeLong(used);
            data.writeLong(wall);
            data.writeLong(uptime);
            data.writeInt(boot);
            data.flush();
            ledger.finishWrite(out);
            savedAt = uptime;
        } catch (IOException failure) {
            if (out != null) ledger.failWrite(out);
            used = TrialClock.LIMIT;
        }
    }
    private void account() {
        if (used >= TrialClock.LIMIT) return;
        long now = System.currentTimeMillis(), elapsed = SystemClock.elapsedRealtime();
        used = TrialClock.advance(used, now, wall, elapsed, uptime, true);
        wall = now;
        uptime = elapsed;
        if (used >= TrialClock.LIMIT || elapsed - savedAt >= 60000) persist();
    }
    void resume() {
        if (closed) return;
        account(); foreground = true;
        connectOrRefresh(); enforce(); ui.removeCallbacks(tick); ui.postDelayed(tick, 1000);
    }
    void pause() { account(); persist(); foreground = false; ui.removeCallbacks(tick); }
    void close() {
        pause(); closed = true; generation++;
        if (gate != null) gate.dismiss();
        if (menu != null) menu.dismiss();
        web.removeJavascriptInterface("AndroidCommerce");
        client.endConnection(); ui.removeCallbacksAndMessages(null);
    }
    boolean handleBack() { if (!TrialClock.allowed(used, hasAccess())) { host.finish(); return true; } return false; }
    private PublicKey readKey() {
        try { return KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(Base64.decode(BuildConfig.BILLING_PUBLIC_KEY, Base64.DEFAULT))); }
        catch (Exception missing) { return null; }
    }
    private boolean authentic(Purchase purchase) {
        if (publicKey == null || purchase.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return false;
        try {
            Signature s = Signature.getInstance("SHA1withRSA");
            s.initVerify(publicKey); s.update(purchase.getOriginalJson().getBytes(StandardCharsets.UTF_8));
            return s.verify(Base64.decode(purchase.getSignature(), Base64.DEFAULT));
        } catch (Exception invalid) { return false; }
    }
    private void connectOrRefresh() {
        if (closed) return;
        lastRefresh = SystemClock.elapsedRealtime();
        if (client.isReady()) { refresh(); return; }
        if (connecting) return;
        connecting = true;
        client.startConnection(new BillingClientStateListener() {
            public void onBillingSetupFinished(BillingResult result) { ui.post(() -> { connecting = false; if (!closed && ok(result)) refresh(); }); }
            public void onBillingServiceDisconnected() { ui.post(() -> connecting = false); }
        });
    }
    private static boolean ok(BillingResult r) { return r.getResponseCode() == BillingClient.BillingResponseCode.OK; }
    private void refresh() {
        if (closed || !client.isReady()) return;
        int request = ++generation;
        for (String type : Arrays.asList(BillingClient.ProductType.INAPP, BillingClient.ProductType.SUBS)) {
            client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(type).build(), (result, list) ->
                ui.post(() -> {
                    if (closed || request != generation) return;
                    applyPurchases(type, ok(result) && list != null, list);
                }));
        }
    }
    private void applyPurchases(String type, boolean querySucceeded, List<Purchase> purchases) {
        account(); boolean entitled = false, paymentPending = false;
        if (querySucceeded) {
            for (Purchase p : purchases) {
                if (!p.getProducts().contains(BillingClient.ProductType.INAPP.equals(type) ? LIFE : MONTH)) continue;
                if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) { paymentPending = true; continue; }
                if (!authentic(p)) continue;
                if (p.isAcknowledged()) entitled = true;
                else client.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.getPurchaseToken()).build(),
                    result -> ui.post(() -> { if (!closed && ok(result)) refresh(); }));
            }
        }
        // An error is unknown, not confirmation that this type has no purchases.
        // Only a successful query can replace its last confirmed access state.
        purchaseAccess.record(type, querySucceeded, entitled, paymentPending);
        paid = purchaseAccess.entitled();
        pending = purchaseAccess.pending();
        plan = purchaseAccess.owns(BillingClient.ProductType.INAPP) ? "life"
            : paid ? "monthly" : reviewAccess ? "review" : pending ? "pending" : "trial";
        if (hasAccess() && gate != null) { gate.dismiss(); gate = null; }
        enforce();
    }
    @Override public void onPurchasesUpdated(BillingResult result, List<Purchase> purchases) {
        ui.post(() -> {
            purchaseOpen = false;
            if (closed) return;
            if (ok(result)) message("Achat reçu. Vérification Google Play en cours.");
            else if (result.getResponseCode() != BillingClient.BillingResponseCode.USER_CANCELED) message("Achat non confirmé. Tu peux réessayer ou restaurer.");
            connectOrRefresh(); enforce();
        });
    }
    private void message(String text) { if (!closed && foreground) Toast.makeText(host, text, Toast.LENGTH_LONG).show(); }
    private void enforce() {
        if (closed || !foreground || TrialClock.allowed(used, hasAccess()) || gate != null || menu != null || purchaseOpen || host.isFinishing()) return;
        stopAudio.run();
        gate = new AlertDialog.Builder(host).setTitle("Découverte terminée")
            .setMessage(pending ? "Un paiement est en attente. Un parent peut vérifier les droits Google Play." : "Ton essai de 24 heures est terminé. Demande à un parent ou à un adulte de gérer l’accès.")
            .setCancelable(false)
            .setPositiveButton("Espace adulte", (d,w) -> { gate = null; showOffers(true); })
            .setNeutralButton("Restaurer", (d,w) -> { gate = null; connectOrRefresh(); })
            .setNegativeButton("Quitter", (d,w) -> host.finish()).create();
        gate.show();
    }
    private void showOffers(boolean locked) {
        if (closed || !foreground || menu != null || purchaseOpen) return;
        account();
        Button review = new Button(host);
        review.setText("Accès de vérification / Review access");
        review.setAllCaps(false);
        review.setOnClickListener(v -> {
            if (menu != null) { menu.dismiss(); menu = null; }
            showReviewAccess();
        });
        menu = new AlertDialog.Builder(host).setTitle("Espace adulte")
            .setView(review)
            .setMessage("Essai de 24 h dès la première ouverture, même application fermée. Aucun débit automatique à la fin de l’essai. Les achats sont réservés aux adultes. Si tu es enfant, demande à un parent. Les tarifs et conditions sont affichés par Google Play.")
            .setPositiveButton("Je suis adulte", (d,w) -> { menu = null; loadOffers(); })
            .setNegativeButton("Retour", (d,w) -> { menu = null; enforce(); })
            .setNeutralButton("Restaurer", (d,w) -> { menu = null; connectOrRefresh(); enforce(); }).create();
        menu.setOnCancelListener(d -> { menu = null; enforce(); });
        menu.show();
    }
    // Reusable, explicit access credential for the store review team.
    // This grants the same learning content, not a Google Play purchase.
    private void showReviewAccess() {
        if (closed || !foreground || menu != null || purchaseOpen || host.isFinishing()) return;
        account();
        EditText code = new EditText(host);
        code.setSingleLine(true);
        code.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
        code.setHint("Review access code");
        code.setContentDescription("Review access code");

        // Keep invalid-code feedback inside the dialog. EditText.setError()
        // can expose only a temporary popup/icon to assistive technology.
        // The inline label is visible and announced without exposing the code.
        int padding = Math.round(16 * host.getResources().getDisplayMetrics().density);
        LinearLayout form = new LinearLayout(host);
        form.setOrientation(LinearLayout.VERTICAL);
        form.setPadding(padding, 0, padding, 0);
        form.addView(code, new LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        TextView error = new TextView(host);
        error.setTextSize(14);
        error.setPadding(0, padding / 2, 0, padding / 2);
        error.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        error.setVisibility(View.GONE);
        form.addView(error, new LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        menu = new AlertDialog.Builder(host)
            .setTitle("Accès de vérification / Review access")
            .setMessage(reviewAccess
                ? "Review access is active for this session. No purchase is required."
                : "Enter the access code provided by the developer. No purchase is required.")
            .setView(form)
            .setPositiveButton("Unlock", null)
            .setNegativeButton("Retour", (d,w) -> { menu = null; enforce(); })
            .create();
        menu.setOnCancelListener(d -> { menu = null; enforce(); });
        menu.show();
        menu.getButton(AlertDialog.BUTTON_POSITIVE).setOnClickListener(v -> {
            if (!ReviewAccess.verify(code.getText().toString())) {
                error.setText("Invalid access code");
                error.setVisibility(View.VISIBLE);
                return;
            }
            account();
            reviewAccess = true;
            if (!paid) plan = "review";
            menu.dismiss(); menu = null;
            if (gate != null) { gate.dismiss(); gate = null; }
            message("Review access unlocked for this session.");
        });
    }
    private void loadOffers() {
        if (publicKey == null) { message("Paiements indisponibles : configuration Google Play non finalisée."); enforce(); return; }
        if (!client.isReady()) { connectOrRefresh(); message("Google Play indisponible. Réessaie après connexion."); enforce(); return; }
        ArrayList<ProductDetails> offers = new ArrayList<>();
        int[] left = {2};
        for (String id : Arrays.asList(MONTH, LIFE)) {
            String type = id.equals(MONTH) ? BillingClient.ProductType.SUBS : BillingClient.ProductType.INAPP;
            QueryProductDetailsParams.Product product = QueryProductDetailsParams.Product.newBuilder().setProductId(id).setProductType(type).build();
            client.queryProductDetailsAsync(QueryProductDetailsParams.newBuilder().setProductList(Collections.singletonList(product)).build(),
                (r, result) -> ui.post(() -> {
                    if (closed) return;
                    if (ok(r)) offers.addAll(result.getProductDetailsList());
                    if (--left[0] == 0) displayOffers(offers);
                }));
        }
    }
    private void displayOffers(List<ProductDetails> products) {
        if (closed || !foreground || host.isFinishing()) return;
        if (gate != null) { gate.dismiss(); gate = null; }
        ArrayList<String> labels = new ArrayList<>(), tokens = new ArrayList<>();
        ArrayList<ProductDetails> available = new ArrayList<>();
        for (ProductDetails p : products) {
            if (MONTH.equals(p.getProductId()) && p.getSubscriptionOfferDetails() != null) {
                for (ProductDetails.SubscriptionOfferDetails offer : p.getSubscriptionOfferDetails()) {
                    if (!"monthly".equals(offer.getBasePlanId()) || offer.getOfferId() != null) continue;
                    List<ProductDetails.PricingPhase> phases = offer.getPricingPhases().getPricingPhaseList();
                    if (phases.size() != 1 || !"P1M".equals(phases.get(0).getBillingPeriod())) continue;
                    labels.add("Mensuel — " + phases.get(0).getFormattedPrice() + " / mois (renouvellement automatique)");
                    tokens.add(offer.getOfferToken()); available.add(p); break;
                }
            } else if (LIFE.equals(p.getProductId()) && p.getOneTimePurchaseOfferDetails() != null) {
                ProductDetails.OneTimePurchaseOfferDetails offer = p.getOneTimePurchaseOfferDetails();
                labels.add("À vie — " + offer.getFormattedPrice() + " (paiement unique)");
                tokens.add(offer.getOfferToken()); available.add(p);
            }
        }
        if (available.isEmpty()) { message("Aucune offre disponible dans ce pays ou pour ce compte."); enforce(); return; }
        menu = new AlertDialog.Builder(host).setTitle("Formules Parloya")
            .setItems(labels.toArray(new String[0]), (d,i) -> {
                menu = null;
                BillingFlowParams.ProductDetailsParams.Builder builder = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(available.get(i));
                if (tokens.get(i) != null && !tokens.get(i).isEmpty()) builder.setOfferToken(tokens.get(i));
                purchaseOpen = true;
                BillingResult result = client.launchBillingFlow(host, BillingFlowParams.newBuilder().setProductDetailsParamsList(Collections.singletonList(builder.build())).build());
                if (!ok(result)) { purchaseOpen = false; message("Google Play n’a pas lancé l’achat."); connectOrRefresh(); enforce(); }
            }).setNegativeButton("Retour", (d,w) -> { menu = null; enforce(); })
            .setNeutralButton("Gérer l’abonnement", (d,w) -> {
                menu = null;
                try { host.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/account/subscriptions"))); }
                catch (Exception ignored) {}
                enforce();
            }).create();
        menu.setOnCancelListener(d -> { menu = null; enforce(); });
        menu.show();
    }
}
