package com.chasmet.quizanglais;
import org.junit.Test;
import static org.junit.Assert.*;
public class TrialClockTest {
 @Test public void exactThreeHours() { assertTrue(TrialClock.allowed(TrialClock.LIMIT-1,false)); assertFalse(TrialClock.allowed(TrialClock.LIMIT,false)); }
 @Test public void saturates() { assertEquals(TrialClock.LIMIT,TrialClock.advance(TrialClock.LIMIT-5,Long.MAX_VALUE)); }
 @Test public void noNegativeTime() { assertEquals(42,TrialClock.advance(42,-100)); }
 @Test public void paidAccess() { assertTrue(TrialClock.allowed(TrialClock.LIMIT,true)); }
}
