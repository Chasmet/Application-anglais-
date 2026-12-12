package com.chasmet.quizanglais;

import org.junit.Test;
import java.security.MessageDigest;
import java.nio.charset.StandardCharsets;
import static org.junit.Assert.*;

public class ReviewAccessTest {
    @Test public void rejectsMissingOrIncorrectCredentials() {
        assertFalse(ReviewAccess.verify(null));
        assertFalse(ReviewAccess.verify(""));
        assertFalse(ReviewAccess.verify("PR-00000000000000000000000000000000"));
    }
    @Test public void digestComparisonAcceptsOnlyMatchingTestCredential() throws Exception {
        String code = "PR-0123456789abcdef0123456789abcdef";
        byte[] digest = MessageDigest.getInstance("SHA-256").digest(code.getBytes(StandardCharsets.UTF_8));
        StringBuilder hex = new StringBuilder();
        for(byte b : digest) hex.append(String.format(java.util.Locale.ROOT,"%02x",b & 255));
        assertTrue(ReviewAccess.matches(code, hex.toString()));
        assertFalse(ReviewAccess.matches("PR-1123456789abcdef0123456789abcdef", hex.toString()));
        assertFalse(ReviewAccess.matches(code, "invalid"));
    }
}
