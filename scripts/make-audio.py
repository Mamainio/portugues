"""Creates the voice files: public/audio/*.mp3 and data/audio.json (text -> [normal, slow]).

Setup once:  uv venv --python 3.12 .venv-audio && uv pip install --python .venv-audio/bin/python edge-tts numpy soundfile
Run:         .venv-audio/bin/python scripts/make-audio.py      (needs internet; only missing files are created)
"""
import asyncio, hashlib, io, json, subprocess, sys
from pathlib import Path
import edge_tts
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
OUT, MAP = ROOT / 'public/audio', ROOT / 'data/audio.json'
ANTONIO, FRANCISCA = 'pt-BR-AntonioNeural', 'pt-BR-FranciscaNeural'
RATES = ('+0%', '-25%')
# Words that change with the speaker keep the matching voice. The rest: about one in three is Francisca.
FIXED = {'Obrigado': ANTONIO, 'Estou perdido': ANTONIO, 'Obrigada': FRANCISCA, 'Estou perdida': FRANCISCA}


def texts():
    js = subprocess.run(['node_modules/.bin/esbuild', 'scripts/audio-texts.ts', '--bundle', '--platform=node'], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return json.loads(subprocess.run(['node', '-'], input=js, capture_output=True, text=True, check=True).stdout)


def voice_for(text):
    return FIXED.get(text) or (FRANCISCA if hashlib.sha1(text.encode()).digest()[0] % 3 == 0 else ANTONIO)


def name(text, rate):
    return hashlib.sha1(f'{text}|{voice_for(text)}|{rate}'.encode()).hexdigest()[:12]


def trim(data):
    """Drops the silence after the last word by cutting whole MP3 frames, so nothing is encoded twice."""
    x, sr = sf.read(io.BytesIO(data))
    x = x if x.ndim == 1 else x.mean(axis=1)
    loud = np.where(np.abs(x) > 0.004)[0]
    if not len(loud):
        raise RuntimeError('silent')
    keep, at, seconds = loud[-1] / sr + 0.2, 0, 0.0
    while at + 4 <= len(data) and seconds < keep:
        head = int.from_bytes(data[at:at + 4], 'big')
        if head >> 19 != 0b1111111111110 or (head >> 17) & 3 != 1:
            return data  # not the MPEG-2 layer 3 the service sends today: leave it whole
        rate = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0][(head >> 12) & 15] * 1000
        hz = [22050, 24000, 16000, 0][(head >> 10) & 3]
        if not rate or not hz:
            return data
        at += 72 * rate // hz + ((head >> 9) & 1)
        seconds += 576 / hz
    return data[:at]


async def create(text, rate, gate):
    path = OUT / f'{name(text, rate)}.mp3'
    if path.exists():
        return False
    async with gate:
        for attempt in range(4):
            try:
                async with asyncio.timeout(20):
                    data = b''.join([c['data'] async for c in edge_tts.Communicate(text, voice_for(text), rate=rate).stream() if c['type'] == 'audio'])
                if len(data) < 2000:
                    raise RuntimeError('too short')
                path.write_bytes(trim(data))
                return True
            except Exception as e:
                if attempt == 3:
                    raise RuntimeError(f'{text} {rate}: {e}') from e
                await asyncio.sleep(1.5 * (attempt + 1))


async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    items, gate = texts(), asyncio.Semaphore(4)
    done = await asyncio.gather(*(create(t, r, gate) for t in items for r in RATES), return_exceptions=True)
    failed = [d for d in done if isinstance(d, Exception)]
    if failed:
        sys.exit('\n'.join(map(str, failed)))
    table = {t: [name(t, r) for r in RATES] for t in items}
    MAP.write_text(json.dumps(table, ensure_ascii=False, indent=1) + '\n')
    used = {f for pair in table.values() for f in pair}
    extra = [p.name for p in OUT.glob('*.mp3') if p.stem not in used]
    size = sum(p.stat().st_size for p in OUT.glob('*.mp3'))
    print(f'{len(items)} texts, {sum(map(bool, done))} new files, {len(used)} in use, {size / 1e6:.1f} MB', '| no longer used:' if extra else '', *extra)


asyncio.run(main())
