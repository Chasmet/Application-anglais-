package com.chasmet.quizanglais;

/** Debug builds prove the packaged JNI runtime can really load on the test device. */
final class NativeRuntimeCheck {
    private NativeRuntimeCheck() { }
    static void verify() {
        String version = ai.onnxruntime.OrtEnvironment.getEnvironment().getVersion();
        android.util.Log.i("ParloyaNativeCheck", "ONNX native runtime loaded: " + version);
    }
}
