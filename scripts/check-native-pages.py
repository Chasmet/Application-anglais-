"""Validate the actual ELF LOAD segments and APK ZIP offsets for 16 KB devices."""
import argparse
import hashlib
import json
import pathlib
import struct
import zipfile


def load_segments(data):
    if data[:4] != b'\x7fELF' or data[4] not in (1, 2) or data[5] not in (1, 2):
        raise ValueError('Not a supported ELF library')
    endian = '<' if data[5] == 1 else '>'
    if data[4] == 2:
        offset = struct.unpack_from(endian + 'Q', data, 32)[0]
        size, count = struct.unpack_from(endian + 'HH', data, 54)
        fmt = endian + 'IIQQQQQQ'
    else:
        offset = struct.unpack_from(endian + 'I', data, 28)[0]
        size, count = struct.unpack_from(endian + 'HH', data, 42)
        fmt = endian + 'IIIIIIII'
    result = []
    for i in range(count):
        header = struct.unpack_from(fmt, data, offset + i * size)
        if header[0] != 1:
            continue
        file_offset, virtual_address = (header[2], header[3]) if data[4] == 2 else (header[1], header[2])
        result.append({'alignment': header[-1], 'offset': file_offset, 'virtualAddress': virtual_address})
    if not result:
        raise ValueError('ELF has no LOAD segments')
    return result


def inspect(path):
    libraries = []
    with zipfile.ZipFile(path) as archive, path.open('rb') as raw:
        for info in archive.infolist():
            if not info.filename.endswith('.so'):
                continue
            data = archive.read(info)
            segments = load_segments(data)
            is_64 = '/arm64-v8a/' in info.filename or '/x86_64/' in info.filename
            if is_64:
                assert all(x['alignment'] >= 16384 and x['alignment'] % 16384 == 0
                           and x['offset'] % 16384 == x['virtualAddress'] % 16384 for x in segments), \
                    '16 KB ELF alignment failed: ' + info.filename
            zip_offset = None
            if path.suffix == '.apk' and info.compress_type == zipfile.ZIP_STORED:
                raw.seek(info.header_offset)
                header = raw.read(30)
                assert header[:4] == b'PK\x03\x04', 'Invalid local ZIP header'
                filename_length, extra_length = struct.unpack_from('<HH', header, 26)
                zip_offset = info.header_offset + 30 + filename_length + extra_length
                if is_64:
                    assert zip_offset % 16384 == 0, '16 KB APK ZIP alignment failed: ' + info.filename
            libraries.append({'path': info.filename, 'is64Bit': is_64, 'segments': segments,
                              'zipOffset': zip_offset, 'sha256': hashlib.sha256(data).hexdigest()})
    assert libraries and any('/arm64-v8a/' in item['path'] for item in libraries), 'Missing ARM64 native libraries'
    return {'file': path.name, 'native16KbVerified': True, 'libraries': libraries}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('archive', type=pathlib.Path)
    parser.add_argument('--report', type=pathlib.Path)
    args = parser.parse_args()
    result = inspect(args.archive)
    output = json.dumps(result, indent=2) + '\n'
    if args.report:
        args.report.write_text(output)
    print(output)


if __name__ == '__main__':
    main()
