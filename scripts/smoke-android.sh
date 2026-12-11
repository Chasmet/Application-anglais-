#!/usr/bin/env bash
set -euo pipefail
capture() {
  adb logcat -d > android-smoke-device.log || true
  adb exec-out screencap -p > android-smoke.png || true
  adb shell uiautomator dump /sdcard/langues-smoke.xml >/dev/null 2>&1 || true
  adb pull /sdcard/langues-smoke.xml android-smoke-final.xml >/dev/null 2>&1 || true
  adb forward --remove tcp:9222 >/dev/null 2>&1 || true
}
trap capture EXIT
SMOKE_APK="${SMOKE_APK:-android/app/build/outputs/apk/direct/debug/app-direct-debug.apk}"
SMOKE_PACKAGE="${SMOKE_PACKAGE:-com.chasmet.quizanglais.preview}"
export SMOKE_PACKAGE
adb install -r "$SMOKE_APK"
adb logcat -c
adb shell am start -W -n "$SMOKE_PACKAGE/com.chasmet.quizanglais.MainActivity"
python scripts/smoke-android.py
