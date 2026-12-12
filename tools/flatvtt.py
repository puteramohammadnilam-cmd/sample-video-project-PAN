import re, sys
raw = open(sys.argv[1], encoding='utf-8').read()
out = []
for blk in raw.split('\n\n'):
    ls = blk.strip().split('\n')
    if len(ls) < 2 or '-->' not in ls[0]: continue
    t = ls[0].split(' --> ')[0]
    txt = re.sub(r'<[^>]+>', '', ' '.join(ls[1:])).strip()
    if txt and (not out or txt != out[-1][1]): out.append((t, txt))
open(sys.argv[2], 'w').write('\n'.join(f'{t} {x}' for t, x in out))
