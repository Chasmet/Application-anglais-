package com.chasmet.quizanglais;
import org.junit.Test;
import static org.junit.Assert.*;
public class TrialClockTest {
    private static final long DAY = 86400000L;
    @Test public void boundary() {
        assertTrue(TrialClock.allowed(DAY-1,false));
        assertFalse(TrialClock.allowed(DAY,false));
        assertTrue(TrialClock.allowed(DAY,true));
    }
    @Test public void closedForDay() { assertEquals(DAY,TrialClock.advance(0,DAY+100,100,DAY+300,300,true)); }
    @Test public void reboot() { assertEquals(7200000,TrialClock.advance(3600000,3600100,100,20,6000000,false)); }
    @Test public void noDoubleCounting() { assertEquals(110,TrialClock.advance(10,1100,1000,200,100,true)); }
    @Test public void rollback() { assertEquals(DAY,TrialClock.advance(10,100,100000,500,400,true)); }
    @Test public void unchangedWall() { assertEquals(110,TrialClock.advance(10,100,100,200,100,true)); }
    @Test public void migration() {
        assertEquals(DAY,TrialClock.migrate(10800000));
        assertEquals(60000,TrialClock.migrate(60000));
        assertEquals(DAY,TrialClock.migrate(-1));
    }
}
