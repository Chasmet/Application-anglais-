#!/usr/bin/env python3
"""Pre-render Wolof lesson audio. Model weights stay outside the APK/repository.

Tested: Python 3.12, torch 2.5.1 CPU, transformers 4.46.3, sentencepiece 0.2.0,
soundfile 0.13.1, huggingface-hub 0.36.0. Requires ffmpeg and Node.js.
The shipped MP3 lessons run offline with no API account or download.
"""
import argparse
import hashlib
import io
import json
import os
from pathlib import Path
import subprocess
import time
import unicodedata
import zipfile

os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
MODEL = "AYI-TEKK/tts-wo"
MODEL_REVISION = "49130f09caeec64cd62a0ba3c5b66489be11ed85"
VOCODER = "microsoft/speecht5_hifigan"
VOCODER_REVISION = "bb6f429406e86a9992357a972c0698b22043307d"
VECTORS = "Matthijs/cmu-arctic-xvectors"
VECTORS_REVISION = "5c1297a9eb6c91714ea77c0d4ac5aca9b6a952e5"
SPEAKER_FILE = "spkrec-xvect/cmu_us_slt_arctic-wav-arctic_a0001.npy"


def normalize(text):
    return " ".join(unicodedata.normalize("NFC", text).strip().lower().replace("’", "'").replace("‘", "'").split())


def export_texts(source):
    code = r"""
const fs=require('fs'),vm=require('vm');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),ctx);
const c=ctx.window.LANGUAGE_CONTENT;if(!c)throw new Error('LANGUAGE_CONTENT missing');
const values=new Set();const add=v=>{if(typeof v==='string'&&v.trim())values.add(v.trim());};
(c.words||[]).forEach(x=>add(x.text?.wo));
(c.phrases||[]).forEach(x=>add(x.text?.wo));
(c.dialogues||[]).forEach(x=>(x.turns||[]).forEach(t=>add(t.text?.wo)));
for (const [language, lessons] of Object.entries(c.grammar||{})) for (const lesson of lessons) for (const example of lesson.examples||[]) {
  add(example.meaning?.wo); if (language === 'wo') add(example.target);
}
(c.numbers?.wo||[]).forEach(add);
(c.alphabets?.wo||[]).forEach(x=>{add(x.name);add(x.example);add(x.letter);});
(c.verbs?.wo||[]).forEach(x=>{add(x.infinitive);(x.forms||[]).forEach(f=>add(f.text));});
Object.values(c.subjects?.wo||{}).forEach(add);
if(Array.isArray(c.encouragement?.wo))c.encouragement.wo.forEach(add);else add(c.encouragement?.wo);
process.stdout.write(JSON.stringify([...values]));
"""
    return json.loads(subprocess.check_output(["node", "-e", code, str(source)], text=True))


def main():
    ap = argparse.ArgumentParser()
    root = Path(__file__).resolve().parents[1]
    ap.add_argument("--source", type=Path, default=root / "language-content.js")
    ap.add_argument("--output", type=Path, default=root / "audio" / "wo")
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--threads", type=int, default=4)
    args = ap.parse_args()
    source_hash = hashlib.sha256(args.source.read_bytes()).hexdigest()
    originals = export_texts(args.source)
    texts = list(dict.fromkeys(originals))
    if args.limit:
        texts = texts[:args.limit]
    args.output.mkdir(parents=True, exist_ok=True)
    import numpy as np
    import soundfile as sf
    import torch
    from huggingface_hub import hf_hub_download
    from transformers import SpeechT5ForTextToSpeech, SpeechT5HifiGan, SpeechT5Processor
    torch.set_num_threads(args.threads)
    processor = SpeechT5Processor.from_pretrained(MODEL, revision=MODEL_REVISION)
    model = SpeechT5ForTextToSpeech.from_pretrained(MODEL, revision=MODEL_REVISION, use_safetensors=True).eval()
    vocoder = SpeechT5HifiGan.from_pretrained(VOCODER, revision=VOCODER_REVISION).eval()
    archive = hf_hub_download(VECTORS, "spkrec-xvect.zip", repo_type="dataset", revision=VECTORS_REVISION)
    with zipfile.ZipFile(archive) as z:
        speaker = torch.tensor(np.load(io.BytesIO(z.read(SPEAKER_FILE))), dtype=torch.float32).reshape(1, -1)
    clips, metrics = [], []
    start = time.time()
    for i, original in enumerate(texts):
        spoken = normalize(original)
        digest = hashlib.sha256(spoken.encode()).hexdigest()[:20]
        filename = f"wo_{digest}.mp3"
        dest = args.output / filename
        duration = None
        if not dest.exists() or dest.stat().st_size < 500:
            tokens = processor(text=spoken, return_tensors="pt")
            if processor.tokenizer.unk_token_id in tokens["input_ids"]:
                raise ValueError(f"Unsupported character: {original!r}")
            torch.manual_seed(int(digest[:8], 16))
            with torch.inference_mode():
                audio = model.generate_speech(tokens["input_ids"], speaker_embeddings=speaker,
                                              vocoder=vocoder, threshold=.5, minlenratio=0., maxlenratio=15.)
            wave = audio.cpu().numpy()
            if not np.isfinite(wave).all() or len(wave) < 1600 or float(np.max(np.abs(wave))) < .01:
                raise ValueError(f"Invalid or silent synthesis: {original!r}")
            # Keep headroom, preserve dynamics, and fade only the ends to avoid clicks.
            peak = float(np.max(np.abs(wave)))
            wave = wave * min(.94 / peak, 1.8)
            n = min(160, len(wave) // 4)
            wave[:n] *= np.linspace(0, 1, n); wave[-n:] *= np.linspace(1, 0, n)
            tmp = args.output / f".wo_{digest}.wav"
            sf.write(tmp, wave, 16000, subtype="PCM_16")
            subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(tmp),
                            "-codec:a", "libmp3lame", "-b:a", "64k", "-ar", "16000", str(dest)], check=True)
            tmp.unlink()
            duration = round(len(wave) / 16000, 3)
        else:
            duration = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(dest)], text=True))
        clips.append({"text": original, "file": f"audio/wo/{filename}", "seconds": duration,
                      "sha256": hashlib.sha256(dest.read_bytes()).hexdigest()})
        if (i + 1) % 20 == 0 or i + 1 == len(texts):
            print(f"{i + 1}/{len(texts)} clips · {time.time() - start:.0f}s", flush=True)
    if hashlib.sha256(args.source.read_bytes()).hexdigest() != source_hash:
        raise RuntimeError("Corpus modified during generation; rerun to complete its new contents.")
    manifest = {
        "version": 1, "language": "wo-SN", "sampleRate": 16000, "format": "mp3",
        "model": MODEL, "modelRevision": MODEL_REVISION, "vocoder": VOCODER,
        "vocoderRevision": VOCODER_REVISION, "modelLicense": "MIT",
        "sourceSha256": source_hash,
        "synthetic": True, "linguisticReview": "pending-native-speaker-test", "clips": clips,
    }
    tmp = args.output / ".manifest.tmp"
    tmp.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
    tmp.replace(args.output / "manifest.json")
    print(f"Completed {len(clips)} clips; {sum(p.stat().st_size for p in args.output.glob('*.mp3')) / 1e6:.2f} MB", flush=True)


if __name__ == "__main__":
    main()
