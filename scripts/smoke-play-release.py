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
release_pids = []
sensitive_screen = False
REVIEW_HOME = 'Espace adulte · Formules et restauration'
REVIEW_MENU = 'Accès de vérification / Review access'
REVIEW_PROMPT = 'Enter the access code provided by the developer. No purchase is required.'
REVIEW_ACTIVE = 'Review access is active for this session. No purchase is required.'


def redacted(value):
    # Never retain review credentials in logs, XML or exception diagnostics.
    return re.sub(r'(?i)PR-[a-f0-9]{32}', '[REDACTED REVIEW CODE]', value)


def write_safe(file, value):
    pathlib.Path(file).write_text(redacted(value))


def save_tree(file, tree):
    safe = ET.fromstring(ET.tostring(tree, encoding='unicode'))
    for node in safe.iter('node'):
        if node.get('password') == 'true':
            node.set('text', '[REDACTED PASSWORD FIELD]')
    write_safe(file, ET.tostring(safe, encoding='unicode'))


def adb(*args):
    return subprocess.check_output(['adb', *args], text=True)


def dump():
    adb('shell', 'uiautomator', 'dump', '/sdcard/parloya-play.xml')
    xml = adb('shell', 'cat', '/sdcard/parloya-play.xml')
    tree = ET.fromstring(xml)
    save_tree('play-smoke-last.xml', tree)
    return tree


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
            if capture('visual-text'):
                recognized = image_text('play-smoke-visual-text.png')
                write_safe('play-smoke-visual-text.log', recognized)
                if expected in normalized(recognized):
                    visual_text_assertions.append(text)
                    return tree
        time.sleep(.8)
    raise AssertionError('Release screen missing: ' + text)


def home_visible_in_ocr(file):
    # The cards have accessible names such as "Apprendre l’espagnol",
    # but visually show shorter labels. Verify the actual home screen
    # rather than expecting an aria-label in OCR.
    recognized = normalized(image_text(file))
    return ('je veux apprendre' in recognized
            and all(re.search(r'\b' + label + r'\b', recognized)
                    for label in ('parloya', 'anglais', 'espagnol')))


def wait_home_after_settings(timeout=45):
    until = time.monotonic() + timeout
    while time.monotonic() < until:
        tree = dump()
        if normalized('Apprendre l’espagnol') in labels(tree):
            return tree
        if capture('home-after-settings'):
            if home_visible_in_ocr('play-smoke-home-after-settings.png'):
                visual_text_assertions.append('Home after Settings: Parloya, Je veux apprendre, Anglais, Espagnol')
                return tree
        time.sleep(.8)
    raise AssertionError('Home after Settings not visible in accessibility or screenshots')


def node_bounds(node):
    bounds = re.fullmatch(r'\[(\d+),(\d+)\]\[(\d+),(\d+)\]', node.get('bounds', ''))
    if bounds is None or node.get('enabled') == 'false':
        return None
    x1, y1, x2, y2 = map(int, bounds.groups())
    return (x1, y1, x2, y2) if x2 > x1 and y2 > y1 else None


def visible_controls(tree, text):
    matches = []
    for node in tree.iter('node'):
        if normalized(text) not in normalized(node.get('text', '') + ' ' + node.get('content-desc', '')):
            continue
        bounds = node_bounds(node)
        if bounds is not None:
            x1, y1, x2, y2 = bounds
            matches.append((node.get('clickable') != 'true', (x2-x1)*(y2-y1), (x1+x2)//2, (y1+y2)//2))
    return sorted(matches)


def scroll_to_control(text, max_scrolls=12):
    # Scroll only within the WebView observed in the current accessibility tree.
    # A label with zero-height bounds is off screen and must never be tapped.
    for attempt in range(max_scrolls + 1):
        tree = dump()
        matches = visible_controls(tree, text)
        if matches:
            return matches[0][2:]
        # Review entry lives below the home language cards. Only before
        # opening a protected dialog, locate the exact visible button.
        if text == REVIEW_HOME and capture('home-review-control'):
            bounds = visual_control_bounds('play-smoke-home-review-control.png', text)
            if bounds:
                x1, y1, x2, y2 = bounds
                visual_text_assertions.append('Home review entry: ' + text)
                return (x1+x2)//2, (y1+y2)//2
        if attempt == max_scrolls:
            break
        viewports = [node_bounds(node) for node in tree.iter('node')
                     if node.get('class') == 'android.webkit.WebView'
                     and node.get('scrollable') == 'true']
        viewports = [bounds for bounds in viewports if bounds is not None]
        assert viewports, 'No visible scrollable release WebView'
        x1, y1, x2, y2 = max(viewports, key=lambda b: (b[2]-b[0])*(b[3]-b[1]))
        x = (x1+x2)//2
        height = y2-y1
        adb('shell', 'input', 'swipe', str(x), str(y1+height*4//5),
            str(x), str(y1+height//4), '300')
        time.sleep(.4)
    raise AssertionError('Release control not visible after scrolling: ' + text)


def tap_text(text, scroll=False):
    if scroll:
        x, y = scroll_to_control(text)
    else:
        matches = visible_controls(wait_text(text), text)
        assert matches, 'No visible release control: ' + text
        _, _, x, y = matches[0]
    adb('shell', 'input', 'tap', str(x), str(y))


def visual_control_bounds(file, text):
    # UIAutomator can omit newly visible WebView nodes. Match the complete
    # label in OCR, not a fixed coordinate, and reject ambiguous matches.
    import csv
    import io
    expected = re.findall(r'\w+', normalized(text))
    tsv = subprocess.check_output(['tesseract', file, 'stdout', '--psm', '6',
                                   '-l', 'eng', 'tsv'], text=True, stderr=subprocess.PIPE)
    words = []
    for row in csv.DictReader(io.StringIO(tsv), delimiter='\t'):
        if row.get('level') != '5':
            continue
        tokens = re.findall(r'\w+', normalized(row.get('text') or ''))
        if not tokens:
            continue
        left, top, width, height = (int(row[key]) for key in ('left', 'top', 'width', 'height'))
        confidence = float(row['conf'])
        words.extend((token, confidence, left, top, left+width, top+height) for token in tokens)
    matches = []
    for i in range(len(words) - len(expected) + 1):
        segment = words[i:i+len(expected)]
        if [w[0] for w in segment] != expected or min(w[1] for w in segment) < 50:
            continue
        x1 = min(w[2] for w in segment)
        y1 = min(w[3] for w in segment)
        x2 = max(w[4] for w in segment)
        y2 = max(w[5] for w in segment)
        # Match a compact button label (including a two-line wrap), not
        # words distributed across unrelated controls.
        if x2 > x1 and y2 > y1 and y2-y1 <= 4*max(w[5]-w[3] for w in segment):
            matches.append((x1, y1, x2, y2))
    return matches[0] if len(matches) == 1 else None


def tap_settings_billing():
    # The billing entry is the first section in Settings. Do not scroll
    # away from it just because the accessibility snapshot is stale.
    until = time.monotonic() + 20
    while time.monotonic() < until:
        tree = dump()
        matches = visible_controls(tree, REVIEW_HOME)
        if matches:
            _, _, x, y = matches[0]
            adb('shell', 'input', 'tap', str(x), str(y))
            return
        if capture('settings-billing-control'):
            bounds = visual_control_bounds('play-smoke-settings-billing-control.png', REVIEW_HOME)
            if bounds:
                x1, y1, x2, y2 = bounds
                visual_text_assertions.append('Settings billing: ' + REVIEW_HOME)
                adb('shell', 'input', 'tap', str((x1+x2)//2), str((y1+y2)//2))
                return
        time.sleep(.5)
    raise AssertionError('Settings billing button absent from accessibility and visible screen')


def wait_review_closed(timeout=30):
    global sensitive_screen
    until = time.monotonic() + timeout
    while time.monotonic() < until:
        tree = dump()
        if (normalized(REVIEW_HOME) in labels(tree)
                and not any(node.get('class') == 'android.widget.EditText'
                            for node in tree.iter('node'))):
            sensitive_screen = False
            return tree
        time.sleep(.4)
    raise AssertionError('Review access dialog did not close to the home screen')


def open_review_dialog():
    global sensitive_screen
    tap_text(REVIEW_HOME, scroll=True)
    wait_text('Espace adulte')
    # Suppress all screenshots while a password field could be visible.
    sensitive_screen = True
    tap_text(REVIEW_MENU)
    return wait_text('Review access code')


def enter_review_credential(value):
    # The accepted format contains no shell metacharacters. Never use adb()
    # here: a CalledProcessError would include its secret argument in a traceback.
    assert re.fullmatch(r'PR-[a-f0-9]{32}', value), 'Invalid review credential configuration'
    tree = dump()
    fields = [node for node in tree.iter('node')
              if node.get('class') == 'android.widget.EditText'
              and node.get('password') == 'true' and node_bounds(node) is not None]
    assert len(fields) == 1, 'Expected exactly one visible protected review code field'
    x1, y1, x2, y2 = node_bounds(fields[0])
    adb('shell', 'input', 'tap', str((x1+x2)//2), str((y1+y2)//2))
    try:
        result = subprocess.run(['adb', 'shell', 'input', 'text', value],
                                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                                check=False, timeout=15)
    except (OSError, subprocess.TimeoutExpired):
        raise AssertionError('Could not enter the protected review credential') from None
    assert result.returncode == 0, 'Could not enter the protected review credential'


def test_review_access(review_code):
    open_review_dialog()
    wait_text(REVIEW_PROMPT)
    enter_review_credential('PR-' + '0'*32)
    tap_text('Unlock')
    tree = wait_text('Invalid access code', timeout=15)
    assert normalized(REVIEW_ACTIVE) not in labels(tree), 'Incorrect code granted review access'
    assert any(node.get('password') == 'true' for node in tree.iter('node')), \
        'Incorrect code unexpectedly closed the protected access dialog'
    save_tree('play-smoke-review-rejected.xml', tree)
    tap_text('Retour')
    wait_review_closed()

    open_review_dialog()
    wait_text(REVIEW_PROMPT)
    enter_review_credential(review_code)
    tap_text('Unlock')
    wait_review_closed()

    # Reopen the real adult dialog: a persistent, user-visible session state
    # verifies success independently of the short-lived toast.
    open_review_dialog()
    tree = wait_text(REVIEW_ACTIVE)
    save_tree('play-smoke-review-active.xml', tree)
    tap_text('Retour')
    wait_review_closed()

    previous_pid = adb('shell', 'pidof', PACKAGE).strip()
    assert previous_pid, 'Release process disappeared before session reset'
    release_pids.append(previous_pid)
    adb('shell', 'am', 'force-stop', PACKAGE)
    adb('shell', 'am', 'start', '-W', '-n', PACKAGE + '/com.chasmet.quizanglais.MainActivity')
    wait_text('Apprendre l’espagnol')
    current_pid = adb('shell', 'pidof', PACKAGE).strip()
    assert current_pid and current_pid != previous_pid, 'Release process did not restart'
    release_pids.append(current_pid)
    open_review_dialog()
    tree = wait_text(REVIEW_PROMPT)
    assert normalized(REVIEW_ACTIVE) not in labels(tree), 'Review access persisted after process restart'
    save_tree('play-smoke-review-reset.xml', tree)
    tap_text('Retour')
    wait_review_closed()
    return {'invalidCodeRejected': True, 'accessActiveInSession': True,
            'accessResetAfterRestart': True, 'restartCreatedNewProcess': True,
            'expiredTrialGateTested': False, 'purchaseFlowsTested': False}


def capture(name):
    if sensitive_screen:
        return False
    file = 'play-smoke-' + name + '.png'
    with open(file, 'wb') as output:
        subprocess.run(['adb', 'exec-out', 'screencap', '-p'], stdout=output, check=True)
    if file not in screenshots:
        screenshots.append(file)
    return True


def main():
    review_code = os.environ.pop('PARLOYA_REVIEW_ACCESS_CODE', '')
    assert re.fullmatch(r'PR-[a-f0-9]{32}', review_code), 'PARLOYA_REVIEW_ACCESS_CODE is required and must have the expected format'
    assert review_code != 'PR-' + '0'*32, 'Review credential must differ from the negative test value'
    build_type = adb('shell', 'getprop', 'ro.build.type').strip()
    os_debuggable = adb('shell', 'getprop', 'ro.debuggable').strip()
    fingerprint = adb('shell', 'getprop', 'ro.build.fingerprint').strip()
    webview_details = adb('shell', 'dumpsys', 'webviewupdate')
    write_safe('play-smoke-webview.log', webview_details)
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
    tap_settings_billing()
    wait_text('Je suis adulte')
    wait_text('Restaurer')
    capture('05b-espace-adulte-depuis-reglages')
    tap_text('Retour')
    wait_text('Ouvrir Google Play', visual_fallback=True)
    tree = dump()
    settings_text = labels(tree)
    visual_log = pathlib.Path('play-smoke-visual-text.log')
    if visual_log.exists():
        settings_text += '\n' + normalized(visual_log.read_text())
    for installer_text in ('télécharger et installer', 'telecharger et installer'):
        assert installer_text not in settings_text, 'External updater visible in Play release'

    adb('shell', 'input', 'keyevent', '4')
    wait_home_after_settings()
    review_report = test_review_access(review_code)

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
    log = redacted('\n'.join(adb('logcat', '-d', '--pid=' + observed_pid)
                             for observed_pid in dict.fromkeys(release_pids + [pid])))
    write_safe('play-smoke-release.log', log)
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
              'reviewAccess': review_report,
              'scenarios': ['six-language home', 'source/target selection', 'Spanish course', 'reading exercise',
                            'Android back twice', 'Google Play settings', 'adult billing entry from settings', 'review access invalid code',
                            'review access active session', 'review access reset after restart'], 'screenshots': screenshots}
    pathlib.Path('play-smoke-release.json').write_text(json.dumps(report, indent=2) + '\n')
    print(json.dumps(report))


if __name__ == '__main__':
    try:
        main()
    except Exception:
        capture('failure')
        write_safe('play-smoke-device.log', adb('logcat', '-d'))
        raise
