package com.chasmet.quizanglais;

import org.junit.Test;
import static org.junit.Assert.*;

public class PurchaseAccessStateTest {
    @Test public void coldStartAndErrorsCannotCreateAnEntitlement() {
        PurchaseAccessState state = new PurchaseAccessState();
        assertFalse(state.known("inapp"));
        assertFalse(state.known("subs"));
        assertFalse(state.entitled());
        state.record("inapp", false, true, true);
        state.record("subs", false, true, true);
        assertFalse(state.known("inapp"));
        assertFalse(state.known("subs"));
        assertFalse(state.entitled());
        assertFalse(state.pending());
        assertFalse(TrialClock.allowed(TrialClock.LIMIT, state.entitled()));
    }

    @Test public void errorsPreserveAnAlreadyConfirmedLifetimePurchase() {
        PurchaseAccessState state = new PurchaseAccessState();
        state.record("inapp", true, true, false);
        state.record("subs", true, false, false);
        state.record("inapp", false, false, false);
        state.record("subs", false, false, false);
        assertTrue(state.entitled());
        assertFalse(state.pending());
        assertTrue(TrialClock.allowed(TrialClock.LIMIT, state.entitled()));
    }

    @Test public void successfulTypeIsUsableWhenTheOtherTypeIsUnknown() {
        PurchaseAccessState lifetime = new PurchaseAccessState();
        lifetime.record("subs", false, false, false);
        lifetime.record("inapp", true, true, false);
        assertTrue(lifetime.entitled());
        assertFalse(lifetime.known("subs"));
        PurchaseAccessState subscription = new PurchaseAccessState();
        subscription.record("subs", true, true, false);
        subscription.record("inapp", false, false, false);
        assertTrue(subscription.entitled());
        assertFalse(subscription.known("inapp"));
    }

    @Test public void successfulEmptyResponseRevokesOnlyItsOwnType() {
        PurchaseAccessState state = new PurchaseAccessState();
        state.record("inapp", true, true, false);
        state.record("subs", true, true, false);
        state.record("subs", true, false, false);
        assertTrue(state.entitled());
        state.record("inapp", false, false, false);
        assertTrue(state.entitled());
        state.record("inapp", true, false, false);
        assertFalse(state.entitled());
        assertFalse(TrialClock.allowed(TrialClock.LIMIT, state.entitled()));
    }

    @Test public void pendingPaymentNeverGrantsAccessOrErasesAnotherType() {
        PurchaseAccessState state = new PurchaseAccessState();
        state.record("subs", true, false, true);
        assertTrue(state.pending());
        assertFalse(state.entitled());
        state.record("subs", false, false, false);
        assertTrue(state.pending());
        state.record("inapp", true, true, false);
        assertTrue(state.entitled());
        assertTrue(state.pending());
        state.record("inapp", true, false, false);
        assertFalse(state.entitled());
        assertTrue(state.pending());
        state.record("subs", true, false, false);
        assertFalse(state.pending());
    }
}
