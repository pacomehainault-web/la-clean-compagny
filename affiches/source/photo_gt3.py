# Prépare la photo de la GT3 pour l'affiche : plaque remplacée par celle de La Clean, plaques des voitures garées floutées.
import cv2, numpy as np, os
from PIL import Image, ImageOps, ImageDraw, ImageFont, ImageFilter
H = os.path.dirname(os.path.abspath(__file__))
im = ImageOps.exif_transpose(Image.open(H + '/../../Luxe rénovation /IMG_8580.jpeg')).convert('RGB')
# plaques en arrière-plan (coordonnées dans la photo d'origine)
for x0, y0, x1, y1 in [(1130, 1390, 1300, 1475), (2020, 1430, 2170, 1505), (2720, 1340, 2850, 1420), (3190, 1290, 3320, 1360), (4030, 1470, 4240, 1550)]:
    im.paste(im.crop((x0, y0, x1, y1)).filter(ImageFilter.GaussianBlur(16)), (x0, y0))
# plaque avant
W, Hp = 1560, 330
pl = Image.new('RGB', (W, Hp), (20, 22, 26)); d = ImageDraw.Draw(pl)
d.rounded_rectangle((8, 8, W - 9, Hp - 9), 26, outline=(70, 76, 84), width=6)
f = ImageFont.truetype(H + '/out/archivo.ttf', 150)
f.set_variation_by_axes([800, 100])
while d.textlength('LA CLEAN COMPAGNY', font=f) > W - 170:
    f = ImageFont.truetype(H + '/out/archivo.ttf', f.size - 2); f.set_variation_by_axes([800, 100])
d.text((W / 2, Hp / 2), 'LA CLEAN COMPAGNY', font=f, fill=(79, 195, 255), anchor='mm')
a = np.array(im); src = np.float32([[0, 0], [W, 0], [W, Hp], [0, Hp]])
dst = np.float32([[116, 424], [768, 78], [762, 280], [112, 642]]) + np.float32([3400, 3600])
M = cv2.getPerspectiveTransform(src, dst); size = (a.shape[1], a.shape[0])
w = cv2.warpPerspective(np.array(pl), M, size, flags=cv2.INTER_AREA)
m = Image.new('L', (W, Hp), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, W - 1, Hp - 1), 26, fill=255)
m = cv2.GaussianBlur(cv2.warpPerspective(np.array(m), M, size), (0, 0), 1.6)[..., None] / 255.0
w = cv2.GaussianBlur(w, (0, 0), 1.3).astype(float) * .93 + 14   # léger voile, comme le reste de la photo
a = (a * (1 - m) + w * m).clip(0, 255).astype('uint8')
# Cadre de l'affiche : 910 x 1040 unités du plan de travail (photo posée 80 unités plus bas), fondu noir en haut.
u_ = a.shape[1] / 910; top, haut = round(80 * u_), round(1040 * u_)
cadre = np.zeros((haut, a.shape[1], 3), 'uint8'); cadre[:] = (20, 22, 26); cadre[top:] = a[:haut - top]
y = np.arange(haut) / u_; t = np.interp(y, [414, 459, 560], [0, .28, 1])   # 0 = noir, 1 = photo
Image.fromarray(cadre).save(H + '/img/gt3.jpg', quality=93, subsampling=0, dpi=(300, 300))
Image.fromarray(np.repeat((t[:, None] * 255).round().astype('uint8'), 8, 1)).save(H + '/img/gt3-fondu.png')
