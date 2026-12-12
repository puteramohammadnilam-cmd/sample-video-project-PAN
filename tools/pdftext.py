import sys, pypdfium2 as pdfium
pdf = pdfium.PdfDocument(sys.argv[1])
with open(sys.argv[2], 'w', encoding='utf-8') as f:
    for i in range(len(pdf)):
        f.write(f'\n[p{i+1}]\n' + pdf[i].get_textpage().get_text_range())
print(len(pdf))
