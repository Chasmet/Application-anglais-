"""Check a signed Play AAB before it is offered for upload; no publishing API."""
import argparse
import hashlib
import json
import pathlib
import re
import subprocess
import xml.etree.ElementTree as ET
import zipfile


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('bundle', type=pathlib.Path)
    parser.add_argument('--bundletool', type=pathlib.Path, required=True)
    parser.add_argument('--expected-package', default='com.sync30.parloya')
    parser.add_argument('--expected-version', default='5.1.0')
    parser.add_argument('--expected-version-code', type=int, default=28)
    parser.add_argument('--expected-cert-sha256', required=True)
    parser.add_argument('--report', type=pathlib.Path, required=True)
    args = parser.parse_args()
    command = ['java', '-jar', str(args.bundletool)]
    subprocess.run(command + ['validate', '--bundle=' + str(args.bundle)], check=True)
    manifest_xml = subprocess.check_output(command + ['dump', 'manifest', '--bundle=' + str(args.bundle), '--module=base'], text=True)
    manifest = ET.fromstring(manifest_xml)
    a = '{http://schemas.android.com/apk/res/android}'
    assert manifest.get('package') == args.expected_package, 'Wrong Play package'
    assert manifest.get(a + 'versionName') == args.expected_version, 'Wrong Play version'
    assert int(manifest.get(a + 'versionCode')) == args.expected_version_code, 'Wrong Play versionCode'
    sdk = manifest.find('uses-sdk')
    assert sdk is not None and int(sdk.get(a + 'targetSdkVersion')) >= 36, 'Target API 36 is required'
    application = manifest.find('application')
    assert application is not None and application.get(a + 'debuggable', 'false') == 'false', 'Release must not be debuggable'
    permissions = sorted(item.get(a + 'name') for item in manifest.findall('uses-permission'))
    assert 'android.permission.REQUEST_INSTALL_PACKAGES' not in permissions, 'External installer permission in Play AAB'
    assert 'com.android.vending.BILLING' in permissions, 'Billing permission missing'
    config = subprocess.check_output(command + ['dump', 'config', '--bundle=' + str(args.bundle)], text=True)
    assert 'PAGE_ALIGNMENT_16K' in config, 'AAB does not request 16 KB APK alignment'
    signature = json.loads(subprocess.check_output(['java', 'scripts/VerifyBundleSignature.java', str(args.bundle), args.expected_cert_sha256], text=True))
    import os
    public_key = os.environ.get('PARLOYA_BILLING_PUBLIC_KEY', '').encode('ascii')
    assert public_key, 'Missing expected licensing public key'
    key_found = False
    with zipfile.ZipFile(args.bundle) as archive:
        assert len(archive.namelist()) == len(set(archive.namelist())), 'Duplicate bundle entries'
        for name in archive.namelist():
            if re.fullmatch(r'base/dex/classes\d*\.dex', name):
                bytecode = archive.read(name)
                key_found = key_found or public_key in bytecode
                for forbidden in (b'https://api.github.com/repos/Chasmet/Application-anglais-/releases',
                                  b'android.settings.MANAGE_UNKNOWN_APP_SOURCES', b'application/vnd.android.package-archive'):
                    assert forbidden not in bytecode, 'Direct APK updater compiled into Play: ' + forbidden.decode()
    assert key_found, 'Expected licensing public key not found in signed DEX'
    result = {'file': args.bundle.name, 'package': args.expected_package,
              'versionName': args.expected_version, 'versionCode': args.expected_version_code,
              'targetSdk': int(sdk.get(a + 'targetSdkVersion')), 'permissions': permissions,
              'debuggable': False, 'bundleAlignment': 'PAGE_ALIGNMENT_16K',
              'sha256': hashlib.sha256(args.bundle.read_bytes()).hexdigest(),
              'sizeBytes': args.bundle.stat().st_size, 'signature': signature,
              'externalApkUpdaterAbsent': True, 'billingPublicKeyPresent': True}
    args.report.write_text(json.dumps(result, indent=2) + '\n')
    print(json.dumps(result))


if __name__ == '__main__':
    main()
