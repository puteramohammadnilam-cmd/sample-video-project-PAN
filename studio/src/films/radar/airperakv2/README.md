# Air Sungai Perak, V2

This 80.4-second cut uses the first 6.3 seconds of the original FOKUS composition. It keeps the approved question and the original film intact. The entry is `studio/src/index.airperakv2.tsx`, composition `FokusAirPerakV2`. The composition renders at 1080 × 1920 and 60 fps. Both speech excerpts use original RTM audio.

## Local media

Run the following from the repository root on a fresh machine. Keep all four generated inputs under `studio/public/radar/airperakv2/`. Each is ignored by git. [Map provenance and licences](GEOGRAPHY.md) covers the two satellite mosaics. The map pins mark water features only. The plant and tanks are illustrative Three.js scenes.

### north.jpg and muda.jpg

Use the project's Python environment with Pillow and NumPy installed.

```sh
python3 -I studio/src/films/radar/airperakv2/geography.py
```

### pba.png

Page 3 of the [12 November 2026 statement](https://pba.com.my/pdf/news/2026/12112026_PBAHB_EGM_P-PWP_BM_v2.pdf) at 288 dpi. Use the full page so the marked row stays aligned.

```sh
work=$(mktemp -d)
curl --fail -L https://pba.com.my/pdf/news/2026/12112026_PBAHB_EGM_P-PWP_BM_v2.pdf -o "$work/pba.pdf"
pdftoppm -f 3 -l 3 -singlefile -r 288 -png "$work/pba.pdf" studio/public/radar/airperakv2/pba
```

### pm.mp4

Use [Berita RTM's 12 December broadcast](https://www.youtube.com/watch?v=Adsr_hUmtXM&t=562s). Preserve the logos, source framing and 48 kHz audio. The input clip covers 09:22.80 through 09:44.00. Verify the first words “Saya umumkan” against the [transcript](https://www.pmo.gov.my/ms/ucapanterkini/verbatim-teks-ucapan-yab-perdana-menteri-majlis-peluncuran-pengoperasian-rasmi-tren-ecrl/), paragraph 14, because keyframe seeking can vary.

```sh
work=$(mktemp -d)
yt-dlp --js-runtimes "node:$(command -v node)" --download-sections '*00:09:20-00:09:46' -f 137+140 -o "$work/source.mp4" 'https://www.youtube.com/watch?v=Adsr_hUmtXM'
ffmpeg -i "$work/source.mp4" -ss 2.80 -t 21.20 -map_metadata -1 -c:v libx264 -preset veryfast -crf 15 -g 15 -c:a aac -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -b:a 192k -movflags +faststart studio/public/radar/airperakv2/pm.mp4
```

## Review

See [line sources and reading times](airperakv2_facts.md) and [viewer questions](airperakv2_netizen_qa.md). On the production Mac, use ANGLE for the final render and inspect the map and treatment transitions in the encoded MP4. For this cut the Edge executable worked with the installed Remotion version.
