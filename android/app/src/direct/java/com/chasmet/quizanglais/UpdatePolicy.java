package com.chasmet.quizanglais;

final class UpdatePolicy {
    private UpdatePolicy() {}
    static boolean validVersion(String version) {
        return version != null && version.matches("[0-9]{1,6}\\.[0-9]{1,6}\\.[0-9]{1,6}(?:-beta\\.[0-9]{1,6})?");
    }
    static boolean officialAsset(String url, String version) {
        return officialAsset(url, version, false);
    }
    static boolean officialAsset(String url, String version, boolean preview) {
        String file = preview ? "Sync30-Langues-v" + version + "-preview.apk" : "Anglais-Plus-v" + version + ".apk";
        return validVersion(version) && ("https://github.com/Chasmet/Application-anglais-/releases/download/v"
                + version + "/" + file).equals(url);
    }
    static String baseVersion(String installedVersion) {
        if (installedVersion == null) return "";
        return installedVersion.replaceFirst("-preview$", "");
    }
    static String installedVersion(String version, boolean preview) {
        return version + (preview ? "-preview" : "");
    }
    static int compareVersions(String a, String b) {
        a = baseVersion(a); b = baseVersion(b);
        if (!validVersion(a) || !validVersion(b)) return 0;
        String[] apart = a.split("-beta\\."), bpart = b.split("-beta\\.");
        String[] aa = apart[0].split("\\."), bb = bpart[0].split("\\.");
        for (int i = 0; i < 3; i++) {
            int difference = Integer.compare(Integer.parseInt(aa[i]), Integer.parseInt(bb[i]));
            if (difference != 0) return difference;
        }
        if (apart.length == 1 && bpart.length > 1) return 1;
        if (apart.length > 1 && bpart.length == 1) return -1;
        if (apart.length > 1) return Integer.compare(Integer.parseInt(apart[1]), Integer.parseInt(bpart[1]));
        return 0;
    }
}
