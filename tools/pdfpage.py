import sys, json, pypdfium2 as pdfium
src, out, scale = sys.argv[1], sys.argv[2], float(sys.argv[3])
pages = [int(p) for p in sys.argv[4].split(',')]
needles = sys.argv[5].split('|')
pdf = pdfium.PdfDocument(src)
res = {}
for n in pages:
    pg = pdf[n - 1]
    w, h = pg.get_size()
    pg.render(scale=scale).to_pil().save(f'{out}/p{n}.png')
    tp = pg.get_textpage()
    hits = []
    for s in needles:
        se = tp.search(s, match_case=False)
        while (m := se.get_next()):
            i, c = m
            boxes = [tp.get_charbox(k) for k in range(i, i + c)]
            l = min(b[0] for b in boxes); r = max(b[2] for b in boxes)
            b = min(b[1] for b in boxes); t = max(b[3] for b in boxes)
            hits.append({'s': s, 'x': round(l * scale), 'y': round((h - t) * scale), 'w': round((r - l) * scale), 'h': round((t - b) * scale)})
    res[n] = {'w': round(w * scale), 'h': round(h * scale), 'hits': hits}
print(json.dumps(res, indent=1))
