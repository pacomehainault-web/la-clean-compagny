# Passe les PDF de out/ en fichiers imprimeur : CMJN (PSO Coated v3 / FOGRA51), textes vectorisés, noir pur, cotes de coupe.
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import io
import numpy as np
import pikepdf
from PIL import Image, ImageCms
H = os.path.dirname(os.path.abspath(__file__)); O = H + '/out/'; D = H + '/../'
ICC = '/usr/share/color/icc/'; MM = 72 / 25.4; FOND = 3
JOBS = [('Flyer A5 recto verso', ['flyer-recto', 'flyer-verso'], 148, 210), ('Affiche chevalet A1 recto', ['affiche-recto'], 594, 841), ('Affiche chevalet A1 verso', ['affiche-verso'], 594, 841)]

def gs(src, dst):
    subprocess.run(['gs', '-q', '-dNOPAUSE', '-dBATCH', '-dSAFER', '--permit-file-read=' + ICC, '-sDEVICE=pdfwrite', '-dCompatibilityLevel=1.6', '-dNoOutputFonts',
        '-sColorConversionStrategy=CMYK', '-sProcessColorModel=DeviceCMYK', '-sOutputICCProfile=' + ICC + 'PSOcoated_v3.icc', '-sDefaultRGBProfile=' + ICC + 'sRGB.icc', '-dRenderIntent=1', '-dBlackPtComp=1',
        '-dDownsampleColorImages=false', '-dAutoFilterColorImages=false', '-dColorImageFilter=/DCTEncode', '-dAutoFilterGrayImages=false', '-dGrayImageFilter=/FlateEncode',
        '-sOutputFile=' + dst, '-c', '<</ColorImageDict <</QFactor 0.15 /Blend 1 /HSamples [1 1 1 1] /VSamples [1 1 1 1]>>>> setdistillerparams', '-f', *src], check=True)

NOIR = (.6, .45, .35, 1)   # noir profond des fonds (240 % d'encre)
def photo_affiche(pdf):  # photo GT3 convertie en CMJN, fondue vers le même noir que le reste
    t = ImageCms.buildTransform(ICC + 'sRGB.icc', ICC + 'PSOcoated_v3.icc', 'RGB', 'CMYK', 1, ImageCms.Flags.BLACKPOINTCOMPENSATION)
    a = np.asarray(ImageCms.applyTransform(Image.open(H + '/img/gt3.jpg').convert('RGB'), t)).astype('float32')
    m = np.asarray(Image.open(H + '/img/gt3-fondu.png').convert('L')).astype('float32')[:, :1, None] / 255
    a = a * m + np.array(NOIR, 'float32') * 255 * (1 - m)
    b = io.BytesIO()  # Pillow écrit le JPEG CMJN en négatif, d'où le Decode [1 0] plus bas
    Image.fromarray(a.round().clip(0, 255).astype('uint8'), 'CMYK').save(b, 'JPEG', quality=92, subsampling=0)
    n = 0
    for o in pdf.objects:
        if isinstance(o, pikepdf.Stream) and o.get('/Subtype') == '/Image' and int(o.Width) > 4000:
            o.write(b.getvalue(), filter=pikepdf.Name.DCTDecode); o.ColorSpace = pikepdf.Name.DeviceCMYK; o.Width, o.Height = a.shape[1], a.shape[0]; o.BitsPerComponent = 8; n += 1
            if '/Decode' in o: del o.Decode
            o.Decode = pikepdf.Array([1, 0] * 4)
    assert n == 1

def noir_pur(pdf, holder, seen, stats):
    ops = []
    for operands, op in pikepdf.parse_content_stream(holder):
        if str(op) in ('k', 'K'):
            c = tuple(round(float(x), 3) for x in operands); stats[c] = stats.get(c, 0) + 1
            n = REMAP.get(c)
            if n: operands = [pikepdf.Object.parse(str(x).encode()) for x in n]
        ops.append((operands, op))
    data = pikepdf.unparse_content_stream(ops)
    if isinstance(holder, pikepdf.Page): holder.obj.Contents = pdf.make_stream(data)
    else: holder.write(data)
    res = holder.obj.get('/Resources', {}) if isinstance(holder, pikepdf.Page) else holder.get('/Resources', {})
    for x in (res.get('/XObject', {}) or {}).values():
        if x.get('/Subtype') == '/Form' and x.objgen not in seen: seen.add(x.objgen); noir_pur(pdf, x, seen, stats)

REMAP = {}
def encre(rgb):  # valeur CMJN donnée par Ghostscript à une couleur d'encre de texte
    ps, out = O + 'encre.ps', O + 'encre.pdf'
    open(ps, 'w').write('%%!PS\n<</PageSize [20 20]>> setpagedevice %s setrgbcolor 2 2 9 9 rectfill showpage\n' % ' '.join(f'{v/255:.6f}' for v in rgb)); gs([ps], out)
    with pikepdf.open(out) as p:
        for a, op in pikepdf.parse_content_stream(p.pages[0]):
            if str(op) == 'k': return tuple(round(float(x), 3) for x in a)

if __name__ == '__main__':
    REMAP[encre((1, 1, 1))] = (0, 0, 0, 1); REMAP[encre((80, 80, 80))] = (0, 0, 0, .75); 
    REMAP[encre((20, 22, 26))] = NOIR; REMAP[encre((10, 108, 255))] = (.9, .52, 0, 0); REMAP[encre((79, 195, 255))] = (.64, .04, 0, 0); print('encres', REMAP)
    assert len(REMAP) == 5
    def job(j):
        nom, src, w, h = j; tmp = O + nom + '.pdf'; gs([O + s + '.pdf' for s in src], tmp); stats = {}
        with pikepdf.open(tmp) as p:
            for pg in p.pages:
                noir_pur(p, pg, set(), stats)
                X, Y = (w + 2 * FOND) * MM, (h + 2 * FOND) * MM; top = float(pg.mediabox[3])
                full = [0, top - Y, X, top]; pg.mediabox = full; pg.cropbox = full; pg.obj.BleedBox = full
                pg.trimbox = [FOND * MM, top - Y + FOND * MM, X - FOND * MM, top - FOND * MM]
            if 'A1 recto' in nom: photo_affiche(p)
            with p.open_metadata() as m: m['dc:title'] = 'La Clean Compagny · ' + nom
            p.save(D + nom + '.pdf')
        return nom, stats
    with ThreadPoolExecutor(3) as ex:
        for nom, st in ex.map(job, JOBS):
            print(nom, round(os.path.getsize(D + nom + '.pdf') / 1e6, 1), 'Mo', '| encres réglées :', sum(n for c, n in st.items() if c in REMAP), '| encre max :', round(100 * max(sum(REMAP.get(c, c)) for c in st)), '%')
