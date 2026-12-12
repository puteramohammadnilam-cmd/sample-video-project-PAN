# Word timings for a final clip (Whisper word timestamps, starts/ends snapped out of detected silences).
# Usage: <venv>/bin/python -I tools/words.py <clip.mp4> [lang=ms] [model=medium]
# Whisper tends to start a word at the beginning of the pause before it, so starts are moved to the end of that pause.
import os, re, subprocess, sys, tempfile, wave
import numpy as np
from faster_whisper import WhisperModel

src = sys.argv[1]
lang = sys.argv[2] if len(sys.argv) > 2 else 'ms'
size = sys.argv[3] if len(sys.argv) > 3 else 'medium'
with tempfile.TemporaryDirectory() as tmp:
    wav = os.path.join(tmp, 'a.wav')
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-ac', '1', '-ar', '16000', wav], check=True)
    sil = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', 'silencedetect=noise=-32dB:d=0.15', '-f', 'null', '-'], capture_output=True, text=True).stderr
    with wave.open(wav) as w:
        pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768  # numpy input: faster-whisper's own decode breaks here
starts = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', sil)]
ends = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', sil)]
gaps = list(zip(starts, ends + [9e9] * (len(starts) - len(ends))))
segs, _ = WhisperModel(size, device='cpu', compute_type='int8').transcribe(pcm, language=lang, word_timestamps=True, beam_size=5)
out = []
for s in segs:
    for x in s.words:
        a, b = x.start, x.end
        for g0, g1 in gaps:
            if g0 - 0.02 <= a < g1: a = g1
            if g0 < b <= g1 + 0.02: b = g0
        out.append((x.word.strip(), round(a, 2), round(max(a + 0.05, b), 2)))
print('gaps', [(round(a, 2), round(b, 2)) for a, b in gaps])
print('  '.join(f'{w}[{a}-{b}]' for w, a, b in out))
