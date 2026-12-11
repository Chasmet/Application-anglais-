package com.chasmet.quizanglais;
import org.junit.Test;
import static org.junit.Assert.*;
public class UpdatePolicyTest {
    @Test public void acceptsOnlyOfficialVersionedAsset() {
        String url = "https://github.com/Chasmet/Application-anglais-/releases/download/v4.0.0/Anglais-Plus-v4.0.0.apk";
        assertTrue(UpdatePolicy.officialAsset(url, "4.0.0"));
        assertFalse(UpdatePolicy.officialAsset(url.replace("Chasmet", "other"), "4.0.0"));
        assertFalse(UpdatePolicy.officialAsset(url + "?redirect=other", "4.0.0"));
        assertFalse(UpdatePolicy.officialAsset(url, "../4.0.0"));
        assertFalse(UpdatePolicy.officialAsset(url, "4.0.1"));
    }
    @Test public void comparesNumericVersionsAndRejectsMalformedMetadata() {
        assertTrue(UpdatePolicy.compareVersions("4.10.0", "4.9.2") > 0);
        assertTrue(UpdatePolicy.compareVersions("4.0.0", "4.0.1") < 0);
        assertEquals(0, UpdatePolicy.compareVersions("4.0.0", "4.0.0"));
        assertFalse(UpdatePolicy.validVersion("4.0.0-preview"));
        assertFalse(UpdatePolicy.validVersion("999999999999999.0.0"));
    }
    @Test public void separatesPreviewAssetsAndNormalizesInstalledVersions() {
        String version = "5.0.0-beta.1";
        String url = "https://github.com/Chasmet/Application-anglais-/releases/download/v" + version + "/Sync30-Langues-v" + version + "-preview.apk";
        assertTrue(UpdatePolicy.officialAsset(url, version, true));
        assertFalse(UpdatePolicy.officialAsset(url, version, false));
        assertFalse(UpdatePolicy.officialAsset(url.replace("Chasmet", "someone"), version, true));
        assertFalse(UpdatePolicy.officialAsset(url + "?redirect=other", version, true));
        assertEquals("5.0.0-beta.1-preview", UpdatePolicy.installedVersion(version, true));
        assertEquals(version, UpdatePolicy.baseVersion("5.0.0-beta.1-preview"));
        assertEquals(0, UpdatePolicy.compareVersions(version, "5.0.0-beta.1-preview"));
    }
    @Test public void sortsBetasNumericallyBeforeFinalRelease() {
        assertTrue(UpdatePolicy.compareVersions("5.0.0-beta.10", "5.0.0-beta.2-preview") > 0);
        assertTrue(UpdatePolicy.compareVersions("5.0.0", "5.0.0-beta.999999") > 0);
        assertTrue(UpdatePolicy.compareVersions("5.0.0-beta.1", "4.1.0") > 0);
        assertTrue(UpdatePolicy.compareVersions("5.0.0-beta.1", "5.0.0") < 0);
        assertFalse(UpdatePolicy.validVersion("5.0.0-beta.1-preview"));
        assertFalse(UpdatePolicy.validVersion("5.0.0-beta.99999999999999"));
        assertFalse(UpdatePolicy.validVersion("5.0.0-rc.1"));
    }
}
