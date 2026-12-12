package com.chasmet.quizanglais;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

final class ReviewAccess {
    // SHA-256 of a randomly generated, high-entropy access code. Plaintext is kept in a private CI secret and supplied only in Play Console.
    private static final String EXPECTED = "37ce0446cf89bbb619eaed01fee1429d9b7bedff9dc7d3c8493cfd7c52121289";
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

