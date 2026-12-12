package com.chasmet.quizanglais;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

final class ReviewAccess {
    // SHA-256 of a randomly generated, high-entropy access code. Plaintext is supplied only in Play Console.
    private static final String EXPECTED = "408c94cfeba5a62bc75f703c02e6af03099b63c3b2349cefde3b490648ead2a5";
    private ReviewAccess() {}
    static boolean verify(String code) { return matches(code, EXPECTED); }
    static boolean matches(String code, String expectedHex) {
        if (code == null || !code.matches("PR-[a-f0-9]{32}") || expectedHex == null || !expectedHex.matches("[a-f0-9]{64}")) return false;
        try {
            byte[] expected = new byte[32];
            for (int i = 0; i < expected.length; i++) expected[i] = (byte) Integer.parseInt(expectedHex.substring(2*i, 2*i+2), 16);
            return MessageDigest.isEqual(expected, MessageDigest.getInstance("SHA-256").digest(code.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException | IllegalArgumentException error) { return false; }
    }
}
