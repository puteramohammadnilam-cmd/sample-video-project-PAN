# Air Sungai Perak, V3 review cut

71.5 seconds at 1080 × 1920, 60 fps. No music. The original FOKUS, V2 and V3 have separate entries. See the [source register and timing check](airperakv3_facts.md) and [viewer questions](airperakv3_netizen_qa.md).

The opening and ending share a regional map. The November target concerns the proposed start of bulk treated water purchases. Use the two RTM excerpts separately. Keep the wording about the missing date specific to that speech.

## Inputs

V3 shares the V2 inputs and 3D models. No additional media or V2 export is needed. Use the [asset instructions](../airperakv2/README.md) and [map credits](../airperakv2/GEOGRAPHY.md). Check for these files under `studio/public/radar/airperakv2/`.

- `north.jpg` and `muda.jpg` are the Esri satellite mosaics.
- `pm.mp4` is the 21.2-second RTM extract with original audio.
- `pba.png` is the full third page of the 12 November statement at 288 dpi. Changing the crop would move the highlight away from rows 3 and 2.

The two amber districts show where PBAPP plans additional supply. The locations of the illustrated plant, houses and underground pipes are schematic. The waterway pins use the V2 geography data.

## Local render

Run in `studio/` with a new output path. Use ANGLE on the Mac. SwANGLE produced occasional repeated tiles in the Mac stills pass. Inspect the tank exit at 26.2 seconds and the housing exit at 43.8 seconds as well as both speech cuts.

```sh
d=$(mktemp -d)
npx remotion render src/index.airperakv3.tsx FokusAirPerakV3 "$d/v3raw.mp4" \
  --codec h264 --crf 16 --gl=angle --concurrency=3 --timeout=120000 \
  --browser-executable="/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" \
  --props '{"noMusic":true}'
NO_MOBILE=1 bash ../tools/finish.sh "$d/v3raw.mp4" "$d/PAKSI_airperakv3_nomusic.mp4"
```

The two caption files retain the approved question from V2.
