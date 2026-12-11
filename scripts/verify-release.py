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
import sys

SIGNER_CERTIFICATE = re.compile(
    r'Signer (?:#[0-9]+|\([^\r\n)]*\)) certificate SHA-256 digest:'
    r'[ \t]*([0-9a-fA-F]{64})[ \t]*'
)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def signing_certificates(output):
    """Accept numbered or SDK-range signers, never Source Stamp/public keys.

    Both certificate labels are emitted by apksigner and documented in AOSP's
    tools/releasetools/check_target_files_signatures.py. A malformed signer
    digest must fail even when another signer has a valid digest.
    """
    certs = set()
    for line in output.splitlines():
        if line.startswith('Signer ') and ' certificate SHA-256 digest:' in line:
            match = SIGNER_CERTIFICATE.fullmatch(line)
            require(match is not None, 'Malformed signing certificate SHA-256 digest')
            certs.add(match[1].lower())
    require(certs, 'Missing signing certificate')
    return sorted(certs)


def read(apk, build_tools):
    command = [str(build_tools/'apksigner'), 'verify', '--verbose', '--print-certs', str(apk)]
    verification = subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                                  text=True, errors='replace', check=False)
    try:
        require(verification.returncode == 0,
                f'apksigner rejected the APK (exit {verification.returncode})')
        certs = signing_certificates(verification.stdout)
    except ValueError:
        print(f'apksigner {build_tools.name} verification output for {apk.name}:', file=sys.stderr)
        print(verification.stdout, file=sys.stderr)
        raise
    badging = subprocess.check_output([str(build_tools/'aapt'), 'dump', 'badging', str(apk)], text=True)
    match = re.search(r"package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'", badging)
    require(match is not None, 'Cannot inspect the APK manifest')
    package, code, version = match.groups()
    with apk.open('rb') as file:
        digest = hashlib.file_digest(file, 'sha256').hexdigest()
    return {'package': package, 'versionCode': int(code), 'versionName': version, 'certificateSha256': certs,
            'targetSdk': int(re.search(r"targetSdkVersion:'(\d+)'", badging)[1]),
            'debuggable': 'application-debuggable' in badging,
            'label': (re.search(r"application-label:'([^']*)'", badging) or [None, ''])[1],
            'permissions': sorted(set(re.findall(r"uses-permission(?:-sdk-\d+)?: name='([^']+)'", badging))),
            'fileName': apk.name, 'sizeBytes': apk.stat().st_size, 'sha256': digest,
            'buildToolsVersion': build_tools.name}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('apk', type=pathlib.Path)
    parser.add_argument('previous', type=pathlib.Path, nargs='?')
    parser.add_argument('--expected-package', default='com.chasmet.quizanglais')
    parser.add_argument('--metadata-out', type=pathlib.Path)
    parser.add_argument('--expected-version')
    parser.add_argument('--expected-version-code', type=int)
    parser.add_argument('--expected-cert-sha256')
    parser.add_argument('--play-release', action='store_true')
    args = parser.parse_args()
    # Match the version installed by CI; never silently select a newer SDK tool.
    build_tools_version = os.environ.get('ANDROID_BUILD_TOOLS_VERSION', '36.0.0')
    require(re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+', build_tools_version),
            'Invalid ANDROID_BUILD_TOOLS_VERSION')
    build_tools = pathlib.Path(os.environ['ANDROID_HOME']) / 'build-tools' / build_tools_version
    require(all((build_tools/tool).is_file() for tool in ('apksigner', 'aapt')),
            f'Android build-tools {build_tools_version} must be installed')

    new = read(args.apk, build_tools)
    require(new['package'] == args.expected_package, 'Wrong package name')
    config = pathlib.Path('android/app/build.gradle').read_text()
    expected = args.expected_version or re.search(r"versionName '([^']+)'", config)[1]
    if not args.expected_version and args.expected_package.endswith('.preview'):
        expected += '-preview'
    require(new['versionName'] == expected, 'Unexpected APK version')
    expected_code = args.expected_version_code or int(re.search(r'versionCode (\d+)', config)[1])
    require(new['versionCode'] == expected_code, 'Unexpected APK versionCode')
    if args.expected_cert_sha256:
        require(new['certificateSha256'] == [args.expected_cert_sha256.lower().replace(':', '')], 'Unexpected upload certificate')
    if args.play_release:
        require(new['targetSdk'] >= 36, 'Play requires target SDK 36 or later')
        require(not new['debuggable'], 'Play release must not be debuggable')
        require(new['label'] == 'Parloya', 'Wrong Play application label')
        require('android.permission.REQUEST_INSTALL_PACKAGES' not in new['permissions'], 'External APK installation permission in Play release')
    new['previousSignatureVerified'] = False
    if args.previous is not None:
        previous = [read(path, build_tools) for path in args.previous.glob('*.apk')]
        matching = [old for old in previous if old['package'] == args.expected_package]
        require(len(matching) == 1, 'Cannot identify the currently distributed APK')
        old = matching[0]
        require(old['certificateSha256'] == new['certificateSha256'],
                'Signing certificate differs: keep the existing release and recover its original private key')
        require(new['versionCode'] > old['versionCode'], 'Version code must increase')
        new['previousSignatureVerified'] = True
        new['previousVersionName'] = old['versionName']
        new['previousVersionCode'] = old['versionCode']
    if args.metadata_out:
        args.metadata_out.write_text(json.dumps(new, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(new, ensure_ascii=False))


if __name__ == '__main__':
    main()
