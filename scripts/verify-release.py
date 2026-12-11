"""Verify the actual Android package and certificate before any APK is delivered.

The optional previous directory proves an in-place update. Without it this only
verifies a standalone test package and makes no compatibility claim.
"""
import argparse
import hashlib
import json
import os
import pathlib
import re
import subprocess

parser = argparse.ArgumentParser()
parser.add_argument('apk', type=pathlib.Path)
parser.add_argument('previous', type=pathlib.Path, nargs='?')
parser.add_argument('--expected-package', default='com.chasmet.quizanglais')
parser.add_argument('--metadata-out', type=pathlib.Path)
args = parser.parse_args()
sdk = pathlib.Path(os.environ['ANDROID_HOME']) / 'build-tools'
build_tools = sorted(sdk.iterdir(), key=lambda p: [int(n) for n in re.findall(r'\d+', p.name)])[-1]

def read(apk):
    signatures = subprocess.check_output([str(build_tools/'apksigner'), 'verify', '--verbose', '--print-certs', str(apk)], text=True)
    certs = sorted(set(re.findall(r'Signer #\d+ certificate SHA-256 digest: (\w+)', signatures)))
    assert certs, 'Missing signing certificate'
    badging = subprocess.check_output([str(build_tools/'aapt'), 'dump', 'badging', str(apk)], text=True)
    match = re.search(r"package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'", badging)
    assert match, 'Cannot inspect the APK manifest'
    package, code, version = match.groups()
    return {'package': package, 'versionCode': int(code), 'versionName': version, 'certificateSha256': certs,
            'fileName': apk.name, 'sizeBytes': apk.stat().st_size, 'sha256': hashlib.file_digest(apk.open('rb'), 'sha256').hexdigest()}

new = read(args.apk)
assert new['package'] == args.expected_package, 'Wrong package name'
config = pathlib.Path('android/app/build.gradle').read_text()
expected = re.search(r"versionName '([^']+)'", config)[1]
if args.expected_package.endswith('.preview'):
    expected += '-preview'
assert new['versionName'] == expected, 'Unexpected APK version'
assert new['versionCode'] == int(re.search(r'versionCode (\d+)', config)[1]), 'Unexpected APK versionCode'
new['previousSignatureVerified'] = False
if args.previous is not None:
    previous = [read(path) for path in args.previous.glob('*.apk')]
    matching = [old for old in previous if old['package'] == args.expected_package]
    assert len(matching) == 1, 'Cannot identify the currently distributed APK'
    old = matching[0]
    assert old['certificateSha256'] == new['certificateSha256'], 'Signing certificate differs: keep the existing release and recover its original private key'
    assert new['versionCode'] > old['versionCode'], 'Version code must increase'
    new['previousSignatureVerified'] = True
    new['previousVersionName'] = old['versionName']
    new['previousVersionCode'] = old['versionCode']
if args.metadata_out:
    args.metadata_out.write_text(json.dumps(new, ensure_ascii=False, indent=2) + '\n')
print(json.dumps(new, ensure_ascii=False))
