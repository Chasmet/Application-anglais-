"""Check shipped multilingual assets in the built APK, not only Gradle inputs."""
import hashlib
import json
import pathlib
import re
import sys
import unicodedata
import zipfile


def normalized(text):
    """Use the same lookup key as the native and browser Wolof players."""
    return ' '.join(unicodedata.normalize('NFC', text).strip().lower()
                    .replace('’', "'").replace('‘', "'").split())


def wolof_texts(corpus):
    """Every corpus value that a lesson can pass to the Wolof audio player."""
    values = []
    values.extend(item['text']['wo'] for item in corpus['words'])
    values.extend(item['text']['wo'] for item in corpus['phrases'])
    values.extend(turn['text']['wo'] for item in corpus['dialogues'] for turn in item['turns'])
    for language, lessons in corpus['grammar'].items():
        for lesson in lessons:
            for example in lesson['examples']:
                values.append(example['meaning']['wo'])
                if language == 'wo':
                    values.append(example['target'])
    values.extend(corpus['numbers']['wo'])
    for item in corpus['alphabets']['wo']:
        values.extend((item['letter'], item['name'], item['example']))
    for verb in corpus['verbs']['wo']:
        values.append(verb['infinitive'])
        values.extend(form['text'] for form in verb['forms'])
    values.extend(corpus['subjects']['wo'].values())
    encouragement = corpus['encouragement']['wo']
    values.extend(encouragement if isinstance(encouragement, list) else [encouragement])
    assert all(isinstance(value, str) and value.strip() for value in values), 'Empty Wolof audio text in corpus'
    return {normalized(value) for value in values}


with zipfile.ZipFile(sys.argv[1]) as apk:
    prefix = 'base/assets/' if pathlib.Path(sys.argv[1]).suffix == '.aab' else 'assets/'
    names = set(apk.namelist())
    assert len(names) == len(apk.namelist()), 'Duplicate ZIP members in APK'
    for suffix in ('*.html', '*.js', '*.css'):
        for source in pathlib.Path('.').glob(suffix):
            name = prefix + source.name
            assert name in names, f'Missing asset: {source}'
            assert apk.read(name) == source.read_bytes(), f'Stale packaged asset: {source}'
    for required in ('index.html', 'course.html', 'legacy-home.html', 'language-content.js',
                     'language-core.js', 'language-home.js', 'language-course.js', 'language.css'):
        assert prefix + required in names, f'Missing multilingual asset: {required}'
    audio = pathlib.Path('audio')
    if audio.exists():
        for source in audio.rglob('*'):
            if source.is_file():
                assert prefix + source.as_posix() in names, f'Missing audio asset: {source}'

    content_bytes = apk.read(prefix + 'language-content.js')
    match = re.search(r'window\.LANGUAGE_CONTENT\s*=\s*(\{.*\})\s*;\s*$',
                      content_bytes.decode('utf-8'), re.DOTALL)
    assert match, 'Packaged language corpus must expose its JSON data'
    corpus = json.loads(match[1])
    manifest_path = prefix + 'audio/wo/manifest.json'
    assert manifest_path in names, 'Wolof audio manifest missing'
    manifest = json.loads(apk.read(manifest_path))
    assert manifest.get('language') == 'wo-SN', 'Incorrect bundled audio language'
    assert manifest.get('sourceSha256') == hashlib.sha256(content_bytes).hexdigest(), 'Wolof manifest belongs to a different corpus'
    clips = manifest.get('clips', [])
    assert clips, 'Wolof audio manifest is empty'
    lookup, checked_files = {}, set()
    for clip in clips:
        text, path, digest = clip.get('text'), clip.get('file'), clip.get('sha256')
        assert isinstance(text, str) and text.strip(), 'Audio clip has no lesson text'
        assert isinstance(path, str) and re.fullmatch(r'audio/wo/[a-zA-Z0-9_-]+\.(?:mp3|wav|ogg)', path), f'Invalid clip path: {path}'
        assert isinstance(digest, str) and re.fullmatch(r'[0-9a-f]{64}', digest), f'Invalid clip SHA-256: {path}'
        name = prefix + path
        assert name in names, f'Wolof lesson clip missing from APK: {path}'
        key = normalized(text)
        assert key not in lookup or lookup[key] == path, f'Conflicting Wolof audio entries: {text}'
        lookup[key] = path
        # Hash each actual packaged file, not just its workspace original.
        assert hashlib.sha256(apk.read(name)).hexdigest() == digest, f'Packaged Wolof clip hash mismatch: {path}'
        checked_files.add(path)
    missing = wolof_texts(corpus) - lookup.keys()
    assert not missing, f'Wolof audio missing for {len(missing)} lesson texts: {sorted(missing)[:8]}'
    assert any(name.endswith('.onnx') for name in names), 'Offline English voice model missing'
    assert any(name.endswith('.so') for name in names), 'Native libraries missing'
    assert apk.testzip() is None, 'Corrupted ZIP member in APK'
print(f'APK verified: multilingual courses, preserved English pages, {len(checked_files)} hashed Wolof clips covering all lesson texts, offline English model and native libraries')
