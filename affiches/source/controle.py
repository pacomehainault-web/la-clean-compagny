# Contrôle des PDF finis : rendu à la coupe, taux d'encre, lecture des QR codes, aperçus écran dans out/.
import os, subprocess
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageCms
Image.MAX_IMAGE_PIXELS = None
H = os.path.dirname(os.path.abspath(__file__)); I = '/usr/share/color/icc/'
t = ImageCms.buildTransform(I + 'PSOcoated_v3.icc', I + 'sRGB.icc', 'CMYK', 'RGB', 1, ImageCms.Flags.BLACKPOINTCOMPENSATION)
def f(j):
    nom, dpi, n = j; o = f'{H}/out/{nom} %d.tif'
    subprocess.run(['gs', '-q', '-dNOPAUSE', '-dBATCH', '-dUseTrimBox', '-dGraphicsAlphaBits=4', '-dTextAlphaBits=4', '-sDEVICE=tiff32nc', f'-r{dpi}', '-sOutputFile=' + o, f'{H}/../{nom}.pdf'], check=True)
    r = []
    for i in range(1, n + 1):
        im = Image.open(o % i); e = np.asarray(im).astype(int).sum(2) / 2.55; p = (o % i)[:-3] + 'png'
        ImageCms.applyTransform(im, t).save(p); q = subprocess.run(['zbarimg', '-q', '--raw', p], capture_output=True, text=True).stdout.strip()
        r.append(f'{nom} p{i} {im.size} encre max {e.max():.0f} % · QR : {q or "ILLISIBLE"}')
    return '\n'.join(r)
with ThreadPoolExecutor(3) as ex: print('\n'.join(ex.map(f, [('Flyer A5 recto verso', 220, 2), ('Affiche chevalet A1 recto', 55, 1), ('Affiche chevalet A1 verso', 55, 1)])))
