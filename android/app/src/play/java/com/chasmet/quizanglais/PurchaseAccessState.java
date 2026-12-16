package com.chasmet.quizanglais;

import java.util.HashMap;
import java.util.Map;

/** Last confirmed access per Play product type, kept only for this process. */
final class PurchaseAccessState {
    private static final class State {
        final boolean entitled, pending;
        State(boolean entitled, boolean pending) {
            this.entitled = entitled;
            this.pending = pending;
        }
    }

    private final Map<String, State> confirmed = new HashMap<>();

    void record(String type, boolean querySucceeded, boolean entitled, boolean pending) {
        if (querySucceeded) confirmed.put(type, new State(entitled, pending));
    }

    boolean known(String type) { return confirmed.containsKey(type); }

    boolean owns(String type) {
        State state = confirmed.get(type);
        return state != null && state.entitled;
    }

    boolean entitled() {
        for (State state : confirmed.values()) if (state.entitled) return true;
        return false;
    }

    boolean pending() {
        for (State state : confirmed.values()) if (state.pending) return true;
        return false;
    }
}
