"""Exercise the exact signed universal APK using Android UI and captured screens.

The app does not enable WebView debugging, JavaScript injection or a test-only
bridge in the release. Android userdebug/eng images can force WebView debugging
at the OS level; that limitation is recorded separately from release app flags.
Screenshots are taken from the installed release application.
"""
import json
import os
import pathlib
import re
import subprocess
import time
import xml.etree.ElementTree as ET

PACKAGE = os.environ.get('PLAY_PACKAGE', 'com.sync30.parloya')
APK = os.environ.get('PLAY_RELEASE_APK', 'play-deliverables/Parloya-5.0.0-universal.apk')
screenshots = []
visual_text_assertions = []


def adb(*args):
    return subprocess.check_output(['adb', *args], text=True)


def dump():
    adb('shell', 'uiautomator', 'dump', '/sdcard/parloya-play.xml')
    xml = adb('shell', 'cat', '/sdcard/parloya-play.xml')
    pathlib.Path('play-smoke-last.xml').write_text(xml)
    return ET.fromstring(xml)


def normalized(value):
    return ' '.join(value.lower().replace('’', "'").split())


def labels(tree):
    return '\n'.join(normalized(node.get('text', '') + ' ' + node.get('content-desc', '')) for node in tree.iter('node'))


def image_text(file):
    return subprocess.check_output(['tesseract', file, 'stdout', '--psm', '6', '-l', 'eng'],
                                   text=True, stderr=subprocess.PIPE)


def wait_text(text, timeout=45, visual_fallback=False):
    expected = normalized(text)
    until = time.monotonic() + timeout
    while time.monotonic() < until:
        tree = dump()
        if expected in labels(tree):
            return tree
        if visual_fallback:
            # Some WebView versions expose only the page title to UIAutomator
            # after navigation. Still require the actual visible button text.
            capture('visual-text')
            recognized = image_text('play-smoke-visual-text.png')
            pathlib.Path('play-smoke-visual-text.log').write_text(recognized)
            if expected in normalized(recognized):
                visual_text_assertions.append(text)
                return tree
        time.sleep(.8)
    raise AssertionError('Release screen missing: ' + text)


def tap_text(text):
    tree = wait_text(text)
    matches = []
    for node in tree.iter('node'):
        if normalized(text) not in normalized(node.get('text', '') + ' ' + node.get('content-desc', '')):
            continue
        bounds = re.fullmatch(r'\[(\d+),(\d+)\]\[(\d+),(\d+)\]', node.get('bounds', ''))
        if bounds is None or node.get('enabled') == 'false':
            continue
        x1, y1, x2, y2 = map(int, bounds.groups())
        if x2 > x1 and y2 > y1:
            matches.append((node.get('clickable') != 'true', (x2-x1)*(y2-y1), (x1+x2)//2, (y1+y2)//2))
    assert matches, 'No visible release control: ' + text
    _, _, x, y = sorted(matches)[0]
    adb('shell', 'input', 'tap', str(x), str(y))


def capture(name):
    file = 'play-smoke-' + name + '.png'
    with open(file, 'wb') as output:
        subprocess.run(['adb', 'exec-out', 'screencap', '-p'], stdout=output, check=True)
    if file not in screenshots:
        screenshots.append(file)


def main():
    build_type = adb('shell', 'getprop', 'ro.build.type').strip()
    os_debuggable = adb('shell', 'getprop', 'ro.debuggable').strip()
    fingerprint = adb('shell', 'getprop', 'ro.build.fingerprint').strip()
    webview_details = adb('shell', 'dumpsys', 'webviewupdate')
    pathlib.Path('play-smoke-webview.log').write_text(webview_details)
    environment = {'buildType': build_type, 'debuggable': os_debuggable,
                   'fingerprint': fingerprint, 'pageSize': int(adb('shell', 'getconf', 'PAGE_SIZE'))}
    pathlib.Path('play-smoke-environment.json').write_text(json.dumps(environment, indent=2) + '\n')
    if os.environ.get('SMOKE_REQUIRE_USER_BUILD') == '1':
        assert build_type == 'user' and os_debuggable == '0', 'Release smoke requires a non-debug Android user image'
    print(adb('install', '-r', APK), flush=True)
    adb('shell', 'am', 'force-stop', os.environ.get('SMOKE_PACKAGE', PACKAGE + '.preview'))
    adb('logcat', '-c')
    print(adb('shell', 'am', 'start', '-W', '-n', PACKAGE + '/com.chasmet.quizanglais.MainActivity'), flush=True)
    tree = wait_text('Apprendre l’espagnol')
    for language in ('anglais', 'espagnol', 'français', 'arabe', 'allemand', 'wolof'):
        assert language in labels(tree), 'Release language missing: ' + language
    assert 'parloya' in labels(tree), 'Release branding missing'
    capture('01-accueil-release')

    tap_text('Apprendre l’espagnol')
    wait_text('Commencer le cours')
    capture('02-choix-langues-release')
    tap_text('Commencer le cours')
    wait_text('Lecture seule')
    capture('03-cours-espagnol-release')
    tap_text('Lecture seule')
    wait_text('C’est parti')
    tap_text('C’est parti')
    wait_text('Valider')
    capture('04-exercice-release')

    adb('shell', 'input', 'keyevent', '4')
    wait_text('Lecture seule')
    adb('shell', 'input', 'keyevent', '4')
    wait_text('Apprendre l’espagnol')
    tap_text('Réglages')
    wait_text('Ouvrir Google Play', visual_fallback=True)
    capture('05-reglages-release')
    tree = dump()
    settings_text = labels(tree)
    visual_log = pathlib.Path('play-smoke-visual-text.log')
    if visual_log.exists():
        settings_text += '\n' + normalized(visual_log.read_text())
    for installer_text in ('télécharger et installer', 'telecharger et installer'):
        assert installer_text not in settings_text, 'External updater visible in Play release'

    pid = adb('shell', 'pidof', PACKAGE).strip()
    assert pid, 'Release process disappeared'
    sockets = adb('shell', 'cat', '/proc/net/unix')
    socket_present = any(line.split()[-1] == '@webview_devtools_remote_' + pid
                         for line in sockets.splitlines() if line.split())
    assert build_type in ('user', 'userdebug', 'eng'), 'Unknown Android build type: ' + build_type
    debug_os = build_type in ('userdebug', 'eng') and os_debuggable == '1'
    # Chromium forces DevTools on debug Android images and ignores the app's
    # setWebContentsDebuggingEnabled(false). Keep the socket gate on user builds.
    # https://github.com/chromium/chromium/blob/main/android_webview/docs/net-debugging.md
    if not debug_os:
        assert not socket_present, 'Release exposes WebView debugging on a non-debug Android image'
    run_as = subprocess.run(['adb', 'shell', 'run-as', PACKAGE, 'id'], capture_output=True, text=True)
    assert run_as.returncode != 0, 'Release unexpectedly permits debug run-as'
    assert 'not debuggable' in (run_as.stdout + run_as.stderr).lower(), 'run-as failed for an unexpected reason'
    package_info = adb('shell', 'dumpsys', 'package', PACKAGE)
    assert not re.search(r'\bDEBUGGABLE\b', package_info), 'Installed release has the DEBUGGABLE flag'
    assert 'android.permission.REQUEST_INSTALL_PACKAGES' not in package_info, 'Play release requests external installation'
    page_size = int(adb('shell', 'getconf', 'PAGE_SIZE').strip())
    if os.environ.get('SMOKE_REQUIRE_16K') == '1':
        assert page_size == 16384, 'Release must be exercised on 16 KB pages'
    log = adb('logcat', '-d', '--pid=' + pid)
    pathlib.Path('play-smoke-release.log').write_text(log)
    for failure in ('FATAL EXCEPTION', 'Fatal signal', "crash wasn't handled",
                    'Uncaught ReferenceError', 'Uncaught TypeError', 'UnsatisfiedLinkError'):
        assert failure not in log, log
    report = {'package': PACKAGE, 'apk': APK, 'apiLevel': int(adb('shell', 'getprop', 'ro.build.version.sdk')),
              'pageSize': page_size, 'appDebuggable': False, 'runAsDeniedAsNotDebuggable': True,
              'deviceBuildType': build_type, 'deviceDebuggable': os_debuggable,
              'deviceFingerprint': fingerprint,
              'webViewDevtoolsSocketPresent': socket_present,
              'webViewDebuggingCheck': ('not_verifiable_on_debug_android_image' if debug_os
                                       else 'no_socket_on_non_debug_android_image'),
              'externalInstallerPermissionAbsent': True,
              'visualTextAssertions': visual_text_assertions,
              'scenarios': ['six-language home', 'source/target selection', 'Spanish course', 'reading exercise',
                            'Android back twice', 'Google Play settings'], 'screenshots': screenshots}
    pathlib.Path('play-smoke-release.json').write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps(report))


if __name__ == '__main__':
    try:
        main()
    except Exception:
        capture('failure')
        pathlib.Path('play-smoke-device.log').write_text(adb('logcat', '-d'))
        raise
