package com.chasmet.quizanglais;

final class TrialClock {
    static final long LIMIT = 86_400_000L;
    static final long OLD_LIMIT = 10_800_000L;
    static long migrate(long old) {
        return old < 0 || old >= OLD_LIMIT ? LIMIT : old;
    }
    static long advance(long used, long wall, long previousWall, long uptime, long previousUptime, boolean sameBoot) {
        if (used < 0 || used >= LIMIT || wall <= 0 || previousWall <= 0 ||
            uptime < 0 || previousUptime < 0 || wall < previousWall - 60_000L) return LIMIT;
        long elapsed = Math.max(0, wall - previousWall);
        if (sameBoot) elapsed = Math.max(elapsed, uptime - previousUptime);
        return used + Math.min(LIMIT - used, elapsed);
    }
    static boolean allowed(long used, boolean paid) { return paid || (used >= 0 && used < LIMIT); }
}
