package com.chasmet.quizanglais;
/** Pure policy: elapsed foreground time only, saturated at three hours. */
final class TrialClock {
    static final long LIMIT = 3L * 60 * 60 * 1000;
    static long advance(long used, long elapsed) {
        long safe = Math.max(0, Math.min(LIMIT, used));
        return safe + Math.min(LIMIT - safe, Math.max(0, elapsed));
    }
    static boolean allowed(long used, boolean paid) { return paid || used < LIMIT; }
}
