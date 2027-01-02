# Affiches et flyers à imprimer

| Fichier | Format fini | À donner à l'imprimeur |
|---|---|---|
| `Flyer A5 recto verso.pdf` | 148 × 210 mm, 2 pages | tel quel |
| `Affiche chevalet A1 recto.pdf` | 594 × 841 mm | tel quel |
| `Affiche chevalet A1 verso.pdf` | 594 × 841 mm | tel quel |

Couleurs CMJN, 3 mm de fond perdu, textes vectorisés. Les prix et l'offre viennent de `site/lib/data/pricing.js`.
Les liens des QR codes sont marqués `flyer` ou `affiche`.

Refaire les fichiers après un changement de prix (il faut Ghostscript, `icc-profiles`, et en Python pikepdf, Pillow, numpy, opencv, fonttools, brotli) :

```
cd affiches/source && npm install && mkdir -p out
python3 -c "from fontTools.ttLib import TTFont; f=TTFont('node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2'); f.flavor=None; f.save('out/archivo.ttf')"
python3 photo_gt3.py && node build.mjs && python3 impression.py && python3 controle.py
```
