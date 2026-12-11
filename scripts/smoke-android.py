"""Exercise the APK's actual WebView, assets and Java bridges on Android.

CDP is exposed only by the debug test build. This does not substitute for checking
voice quality, microphone recognition or a signed upgrade on the owner's phone.
"""
import json
import os
import pathlib
import re
import subprocess
import time
import urllib.request
import websocket

PACKAGE = os.environ.get('SMOKE_PACKAGE', 'com.chasmet.quizanglais.preview')
PLAY = os.environ.get('SMOKE_CHANNEL') == 'play'

def adb(*args):
    return subprocess.check_output(['adb', *args], text=True)

pid = adb('shell', 'pidof', PACKAGE).strip()
assert pid, 'Android process did not start'
page_size = int(adb('shell', 'getconf', 'PAGE_SIZE').strip())
if os.environ.get('SMOKE_REQUIRE_16K') == '1':
    assert page_size == 16384, 'The emulator must actually use 16 KB memory pages'
adb('forward', 'tcp:9222', 'localabstract:webview_devtools_remote_' + pid)
for _ in range(60):
    try:
        targets = json.load(urllib.request.urlopen('http://127.0.0.1:9222/json', timeout=2))
        target = next(item for item in targets if item.get('type') == 'page')
        break
    except Exception:
        time.sleep(0.5)
else:
    raise AssertionError('Debug WebView did not expose a page for the Android smoke test')

ws = websocket.create_connection(target['webSocketDebuggerUrl'], timeout=35, suppress_origin=True)
sequence = 0

def command(method, params=None):
    global sequence
    sequence += 1
    identifier = sequence
    ws.send(json.dumps({'id': identifier, 'method': method, 'params': params or {}}))
    while True:
        result = json.loads(ws.recv())
        if result.get('id') == identifier:
            assert 'error' not in result, result
            return result.get('result', {})

def evaluate(expression):
    result = command('Runtime.evaluate', {'expression': expression, 'returnByValue': True, 'awaitPromise': True})
    assert 'exceptionDetails' not in result, result
    return result.get('result', {}).get('value')

def wait_for(expression, description, timeout=30):
    until = time.monotonic() + timeout
    while time.monotonic() < until:
        try:
            # DOM nodes serialize as {} with CDP returnByValue; coerce in JS.
            if evaluate('Boolean(' + expression + ')'):
                return
        except (AssertionError, websocket.WebSocketException):
            pass
        time.sleep(0.3)
    state = evaluate('JSON.stringify({url:location.href,readyState:document.readyState,text:document.body?.innerText,errors:window.__smokeErrors})')
    pathlib.Path('android-smoke-state.log').write_text(state or '')
    raise AssertionError('Timed out: ' + description + '\n' + str(state))

def click(selector):
    # A linked page can expose its static controls before trailing scripts bind
    # their handlers. Wait for those scripts, as navigate() already does.
    wait_for('document.readyState==="complete"', 'page loaded before clicking ' + selector)
    expression = '''(() => {const e=document.querySelector(SELECTOR);if(!e||e.disabled||!e.getClientRects().length)throw new Error('Control unavailable: '+SELECTOR);e.scrollIntoView({block:'center'});e.click();return true;})()'''
    evaluate(expression.replace('SELECTOR', json.dumps(selector)))

def choose(selector, value):
    expression = '''(() => {const e=document.querySelector(SELECTOR);if(!e||![...e.options].some(o=>o.value===VALUE&&!o.disabled))throw new Error('Choice unavailable');e.value=VALUE;e.dispatchEvent(new Event('change',{bubbles:true}));return e.value;})()'''
    assert evaluate(expression.replace('SELECTOR', json.dumps(selector)).replace('VALUE', json.dumps(value))) == value

def navigate(page):
    previous_document = evaluate('window.__smokeDocumentId||""')
    command('Page.navigate', {'url': 'file:///android_asset/' + page})
    wait_for('window.__smokeDocumentId&&window.__smokeDocumentId!==' + json.dumps(previous_document)
             + '&&location.pathname.endsWith(' + json.dumps('/' + page) + ')&&document.readyState==="complete"', page)

def assert_clean():
    assert evaluate('JSON.stringify(window.__smokeErrors||[])') == '[]', evaluate('JSON.stringify(window.__smokeErrors)')

def snapshot(name):
    with open('android-smoke-' + name + '.png', 'wb') as screenshot:
        subprocess.run(['adb', 'exec-out', 'screencap', '-p'], stdout=screenshot, check=True)

command('Page.enable')
command('Runtime.enable')
error_hook = "window.__smokeDocumentId=String(Date.now())+Math.random();window.__smokeErrors=[];addEventListener('error',e=>window.__smokeErrors.push(e.message||'resource error'));addEventListener('unhandledrejection',e=>window.__smokeErrors.push(String(e.reason)));"
command('Page.addScriptToEvaluateOnNewDocument', {'source': error_hook})
evaluate(error_hook)

# Home selector, all six target courses, source language persistence, real lesson UI.
modules = {'reading', 'quiz', 'path', 'vocabulary', 'numbers', 'grammar', 'dialogues', 'oral', 'review', 'daily', 'placement'}
for target_code in ('en', 'es', 'fr', 'ar', 'de', 'wo'):
    navigate('index.html')
    wait_for('document.querySelectorAll("#languageGrid button[data-language]").length===6', 'six language cards')
    assert set(evaluate('[...document.querySelectorAll("#languageGrid button")].map(e=>e.dataset.language)')) == {'en', 'es', 'fr', 'ar', 'de', 'wo'}
    source_code = 'es' if target_code == 'en' else 'ar' if target_code == 'de' else 'de' if target_code == 'fr' else 'fr'
    click('#languageGrid button[data-language="' + target_code + '"]')
    wait_for('document.querySelector("#courseDialog").open', 'source selection dialog')
    choose('#dialogSource', source_code)
    click('#startCourse')
    wait_for('document.querySelectorAll("button[data-module]").length>=11', 'course modules')
    assert evaluate('Lang.pair') == {'source': source_code, 'target': target_code}
    assert set(evaluate('[...document.querySelectorAll("button[data-module]")].map(e=>e.dataset.module)')) >= modules
    assert evaluate('document.documentElement.dir') == ('rtl' if source_code == 'ar' else 'ltr')
    snapshot(target_code)
    click('button[data-module="reading"]')
    wait_for('document.querySelector("#startQuiz")', 'reading setup')
    click('#startQuiz')
    wait_for('document.querySelectorAll("#answerGrid button[data-answer]").length>=2', 'written choices')
    assert evaluate('document.querySelectorAll("#answerGrid button[data-answer]").length') <= 4
    click('#answerGrid button[data-answer]')
    click('#validateAnswer')
    wait_for('document.querySelector("#feedback")?.textContent.trim().length>0', 'answer correction')
    wait_for('document.querySelector("#continueQuestion")', 'next question button')
    click('#continueQuestion')
    assert_clean()
    if target_code == 'wo':
        # Real Android Back must first close the activity, then leave the course.
        adb('shell', 'input', 'keyevent', '4')
        wait_for('location.pathname.endsWith("/course.html")&&!document.querySelector("#courseHome").hidden&&document.querySelector("#activityView").hidden', 'Android Back returns to course home')
        adb('shell', 'input', 'keyevent', '4')
        wait_for('location.pathname.endsWith("/index.html")&&document.querySelectorAll("#languageGrid button[data-language]").length===6', 'second Android Back returns to language selection')
        click('#languageGrid button[data-language="wo"]')
        wait_for('document.querySelector("#courseDialog").open', 'language choice dialog before Android Back')
        adb('shell', 'input', 'keyevent', '4')
        wait_for('location.pathname.endsWith("/index.html")&&!document.querySelector("#courseDialog").open', 'Android Back closes the language dialog without leaving home')
        assert_clean()
    print('Android course verified:', source_code, '->', target_code, flush=True)

# Each shared module renders from the installed APK, including the Wolof course.
for module in sorted(modules):
    navigate('course.html')
    wait_for('document.querySelector("#moduleGrid")', 'course home')
    click('button[data-module="' + module + '"]')
    wait_for('!document.querySelector("#activityView").hidden&&document.querySelector("#activityContent")?.textContent.trim().length>0', 'module ' + module)
    assert_clean()

# The native bridge reports the real packaged version and returns its updater state.
navigate('settings.html')
version = os.environ.get('SMOKE_VERSION') or re.search(r"versionName '([^']+)'", pathlib.Path('android/app/build.gradle').read_text())[1] + '-preview'
wait_for('document.querySelector("#currentVersion")?.textContent===' + json.dumps(version), 'native app version')
assert evaluate('AndroidUpdater.getCurrentVersion()') == version
assert evaluate('AndroidUpdater.isPlayStoreBuild()') is PLAY
if PLAY:
    assert evaluate('AndroidUpdater.isAutoCheckEnabled()') is False
    assert evaluate('AndroidSpeech.isOnDeviceOnly()') is True
    assert evaluate('AndroidTTS.isLocalOnly()') is True
    assert evaluate('document.querySelector("#checkUpdate").textContent.includes("Google Play")')
    assert evaluate('document.querySelector("#directUpdateOptions").hidden')
    assert evaluate('document.querySelector("#downloadUpdate").hidden')
else:
    click('#checkUpdate')
    wait_for('!document.querySelector("#checkUpdate").disabled', 'updater callback', timeout=30)
    assert evaluate('document.querySelector("#updateStatus").textContent').strip()
assert_clean()

# Check bundled Wolof audio actually goes through Android playback without depending on installed TTS.
wait_for('JSON.parse(AndroidTTS.getAvailableLanguages()).length===6', 'six native language statuses')
if PLAY:
    assert evaluate('JSON.parse(AndroidTTS.getAvailableLanguages()).every(v=>v.localOnly&&!v.requiresNetwork)')
wait_for('JSON.parse(AndroidTTS.getLanguageStatus("wo-SN")).bundledCount>0', 'Wolof bundled voice')
evaluate("""(() => {AndroidTTS.stop();window.__smokeVoice={};const oldStart=window.onNativeTtsStarted,oldFinish=window.onNativeTtsFinished;window.onNativeTtsStarted=id=>{if(id==='ci-wolof')window.__smokeVoice.started=true;if(oldStart)oldStart(id)};window.onNativeTtsFinished=(id,status)=>{if(id==='ci-wolof')window.__smokeVoice.status=status;if(oldFinish)oldFinish(id,status)};AndroidTTS.speakRequest('Naka nga def?',0.82,'wo-SN','ci-wolof');})()""")
wait_for('window.__smokeVoice.status', 'native Wolof playback completion', timeout=30)
assert evaluate('window.__smokeVoice.status') == 'done', evaluate('window.__smokeVoice')
assert evaluate('window.__smokeVoice.started') is True
print('Android bundled Wolof clip: playback started and completed', flush=True)

# Existing English course is still navigable and reading mode still has no audio controls.
navigate('legacy-home.html')
click('a[href="classic.html"]')
wait_for("document.querySelector('a[href=\"training-reading.html\"]')", 'original English navigation')
click('a[href="training-reading.html"]')
wait_for("document.querySelector('button[data-quick=\"5\"]')", 'original reading setup')
click('button[data-quick="5"]')
wait_for('document.querySelectorAll("#exercise .answer").length===4', 'four original reading choices')
click('#exercise .answer')
click('#validate')
wait_for('document.querySelector("#validate")?.textContent.includes("CONTINUER")', 'original reading correction')
assert not evaluate('document.querySelector("#reveal")?.textContent.includes("Écouter la bonne réponse")')
assert_clean()

# A reload keeps local data. This is not a claim that an old production APK upgrade was tested.
evaluate('localStorage.setItem("langues_ci_sentinel","persisted")')
navigate('index.html')
assert evaluate('localStorage.getItem("langues_ci_sentinel")') == 'persisted'
wait_for('document.querySelectorAll("#languageGrid button[data-language]").length===6', 'return to multilingual home')
snapshot('final')
log = adb('logcat', '-d', '--pid=' + pid)
pathlib.Path('android-smoke.log').write_text(log)
assert 'FATAL EXCEPTION' not in log, log
assert 'Uncaught ReferenceError' not in log, log
assert 'Uncaught TypeError' not in log, log
if PLAY:
    assert 'ONNX native runtime loaded: 1.22.0' in log, 'Native JNI runtime was not loaded on the 16 KB test device'
ws.close()
print('Android verified:', PACKAGE, 'page size', page_size, 'six languages, source selection, RTL, shared modules, correct distribution updater, Wolof playback, original English reading and reload persistence')
