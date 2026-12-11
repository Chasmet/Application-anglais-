import java.io.InputStream;
import java.nio.file.Path;
import java.security.CodeSigner;
import java.security.MessageDigest;
import java.security.cert.X509Certificate;
import java.util.HexFormat;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;

/** Verifies every AAB payload entry against the pinned upload certificate. */
class VerifyBundleSignature {
    public static void main(String[] args) throws Exception {
        if (args.length != 2 || !args[1].matches("[a-fA-F0-9]{64}")) {
            throw new IllegalArgumentException("Expected bundle path and certificate SHA-256");
        }
        String expected = args[1].toLowerCase(java.util.Locale.ROOT);
        int signedEntries = 0;
        try (JarFile jar = new JarFile(Path.of(args[0]).toFile(), true)) {
            var entries = jar.entries();
            byte[] buffer = new byte[65536];
            while (entries.hasMoreElements()) {
                JarEntry entry = entries.nextElement();
                if (entry.isDirectory()) continue;
                // Reading to EOF triggers JAR signature/digest verification.
                try (InputStream input = jar.getInputStream(entry)) {
                    while (input.read(buffer) != -1) { }
                }
                if (entry.getName().startsWith("META-INF/")) continue;
                CodeSigner[] signers = entry.getCodeSigners();
                if (signers == null || signers.length != 1) {
                    throw new SecurityException("Unsigned or multiply signed bundle entry: " + entry.getName());
                }
                X509Certificate certificate = (X509Certificate) signers[0].getSignerCertPath().getCertificates().get(0);
                certificate.checkValidity();
                String actual = HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(certificate.getEncoded()));
                if (!expected.equals(actual)) throw new SecurityException("Unexpected upload certificate");
                signedEntries++;
            }
        }
        if (signedEntries == 0) throw new SecurityException("Empty or unsigned bundle");
        System.out.println("{\"certificateSha256\":\"" + expected + "\",\"signedPayloadEntries\":" + signedEntries + "}");
    }
}
