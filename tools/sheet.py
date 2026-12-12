import sys
from PIL import Image
out, files = sys.argv[1], sys.argv[2:]
w, h = 540, 960
cols = 3
rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (w * cols, h * rows), 'black')
for i, f in enumerate(files):
    sheet.paste(Image.open(f).convert('RGB').resize((w, h)), ((i % cols) * w, (i // cols) * h))
sheet.save(out)
