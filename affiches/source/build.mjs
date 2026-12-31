// Fabrique les PDF à imprimer de La Clean Compagny : flyer A5 recto verso et affiche de chevalet recto verso.
// node build.mjs  →  out/*.pdf (couleurs écran), puis python3 impression.py → PDF imprimeur (CMJN, fonds perdus).
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import QRCode from 'qrcode'
import { FORMULAS_PRICING, EXTERIOR_PROMO } from '../../site/lib/data/pricing.js'
const { chromium } = createRequire(import.meta.url)('playwright')

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const u = (p) => pathToFileURL(path.join(ROOT, p)).href
const FOND = 3 // mm de fond perdu de chaque côté

// ---- contenu : les prix et l'offre viennent directement du site ----
const TEL = '06 38 57 83 04', WEB = 'lacleancompagny.com', IG = '@la_clean_compagny'
const [CDP, SDC] = FORMULAS_PRICING
const T = [['citadine', 'Citadine'], ['compacte-berline', 'Berline / Compacte'], ['suv-break', 'SUV / Break'], ['grand-suv', 'Grand SUV / Utilitaire']]
const D1 = ['Aspiration complète de l’habitacle et du coffre', 'Tableau de bord, contre-portes et plastiques dépoussiérés', 'Vitres intérieures', 'Tapis et moquettes', 'Désodorisation de l’habitacle']
const D2 = ['Tout le Coup de Propre', 'Plastiques nettoyés en profondeur, puis dressing UV', 'Shampouinage des tapis et moquettes', 'Recoins difficiles : rails de sièges, aérateurs, contre-portes', 'Dressing cuir ou tissu selon la sellerie', 'Contrôle qualité rigoureux']

function qr(source, campagne) {
  const q = QRCode.create(`https://www.lacleancompagny.com/reserver?utm_source=${source}&utm_medium=print&utm_campaign=${campagne}`, { errorCorrectionLevel: 'M' })
  const n = q.modules.size, d = q.modules.data
  let p = ''
  // une barre par suite de carrés : pas de filet blanc entre les modules à l'impression
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[y * n + x]) { let l = 1; while (x + l < n && d[y * n + x + l]) l++; p += `M${x} ${y}h${l}v1.02h-${l}z`; x += l }
  return `<svg class="qr" viewBox="-4 -4 ${n + 8} ${n + 8}"><rect x="-4" y="-4" width="${n + 8}" height="${n + 8}" fill="#fff"/><path d="${p}" fill="#010101"/></svg>`
}

// #010101 et #505050 = encres de texte : impression.py les passe en noir pur (pas de décalage de couleurs sur les petits caractères)
const base = `
@font-face{font-family:'Archivo';src:url('${u('node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2')}') format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:'Inter';src:url('${u('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')}') format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}ul{list-style:none}img,svg{display:block}
html,body{background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.feuille{position:relative;overflow:hidden}
.page{position:absolute;transform-origin:0 0;font-family:'Inter',sans-serif;background:#14161a;color:#eeece7}
.page>*{position:absolute}
h1,h2{font-family:'Archivo';font-weight:800;letter-spacing:-.04em;line-height:.96}
h1{color:#fff}h1 em{font-style:normal;color:#4fc3ff}
.qrb{display:flex;align-items:center;gap:18px}.qrb .qr{flex:none;width:136px;height:136px}
.qrb b{display:block;font:800 30px/1 'Archivo';letter-spacing:-.03em}
.qrb span{display:block;font:500 16px/1.35 'Inter';margin-top:8px;color:#505050}
.px{display:flex;gap:30px}
.px span{display:block;font:600 15.5px 'Inter';white-space:nowrap}
.px b{display:block;font:800 56px/1 'Archivo';letter-spacing:-.045em;margin-top:4px;white-space:nowrap}
.px b i{font:600 17px 'Inter';letter-spacing:0;margin-right:6px}
.px div+div b{color:#0a6cff}
.tel{text-align:right}
.tel b{display:block;font:800 34px/1 'Archivo';letter-spacing:-.03em;color:#0a6cff;white-space:nowrap}
.tel span{display:block;font:500 16px/1.35 'Inter';color:#505050;margin-top:8px}
.bot{left:-18px;right:-18px;bottom:-18px;background:#eeece7;color:#010101;padding:0 64px 18px;display:flex;flex-direction:column;justify-content:center}
.l2{display:flex;justify-content:space-between;align-items:center}
`
const pied = (q, ig) => `<div class="l2"><div class="qrb">${q}<div><b>Réservez en quelques clics</b><span>Scannez et choisissez votre créneau.</span></div></div><div class="tel"><b>${TEL}</b><span>${WEB}${ig ? '<br>' + IG : ''}</span></div></div>`
const prix = () => `<div class="px"><div><span>${CDP.name}</span><b><i>dès</i>${CDP.prices.citadine} €</b></div><div><span>${SDC.name}</span><b><i>dès</i>${SDC.prices.citadine} €</b></div></div>`

// ---- flyer, recto (choisi par Enzo) ----
const recto = { css: `
.ph{right:-18px;top:-18px;width:454px;height:902px;overflow:hidden}
.ph img{width:100%;height:100%;object-fit:cover;object-position:30% 50%}
.col{left:46px;top:0;width:356px;height:884px;display:flex;flex-direction:column}
.lg{height:204px;align-self:flex-start;margin:36px 0 0 -12px}
h1{font-size:57px;margin-top:30px}
.rows{margin-top:auto;padding-bottom:34px}
.rows li{padding:19px 0;border-top:1.5px solid #46484a}
.rows b{display:block;font:800 24px/1.1 'Archivo';letter-spacing:-.025em;color:#fff}
.rows span{display:block;font:500 16.5px/1.35 'Inter';color:#b4b3b0;margin-top:6px}
.bot{top:884px;gap:26px}
.l1{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:24px;border-bottom:3px solid #010101}
.dos{font:500 15px/1.35 'Inter';color:#505050;text-align:right;max-width:190px}
`, body: `<div class="ph"><img src="${u('img/roue.jpg')}"></div>
<div class="col"><img class="lg" src="${u('img/logo-dark.png')}"><h1>Entretien auto <em>directement à&nbsp;domicile.</em></h1>
<ul class="rows"><li><b>Autonomes en eau et en électricité</b><span>Nous arrivons avec tout notre matériel.</span></li><li><b>Angers et ses alentours</b><span>Chez vous, sur rendez-vous.</span></li><li><b>Réservé en quelques clics</b><span>En ligne, au créneau qui vous arrange.</span></li></ul></div>
<div class="bot"><div class="l1">${prix()}<small class="dos">Prix TTC « à partir de ». Le détail des formules est au dos.</small></div>${pied(qr('flyer', 'tarifs'))}</div>` }

// ---- verso : le détail des formules (sert au flyer et à l'affiche) ----
const verso = (q) => ({ css: `
.top{left:0;right:0;top:0;height:772px;padding:0 46px}
.hd{display:flex;justify-content:space-between;align-items:flex-start;padding-top:40px}
.hd h1{font-size:50px}
.hd p{font:500 16.5px/1.4 'Inter';color:#b4b3b0;margin-top:12px;max-width:470px}
.hd .lg{height:132px;margin:-10px -12px 0 0}
.cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin-top:30px}
.c{padding-top:16px;border-top:3px solid #eeece7}
.c:first-child{padding-right:24px}
.c+.c{padding-left:24px;border-left:1.5px solid #46484a}
.eb{font:600 14.5px 'Inter';color:#a3a29f}
.c h2{font-size:30px;color:#fff;margin-top:6px}
.pr{display:flex;align-items:baseline;gap:7px;margin-top:10px;padding-bottom:14px}
.pr i{font:600 16px 'Inter'}
.pr b{font:800 60px/.9 'Archivo';letter-spacing:-.05em;color:#fff}
.c+.c .pr b{color:#4fc3ff}
.c li{font:500 16.5px/1.3 'Inter';color:#dddbd6;padding:10px 0;border-top:1.5px solid #3a3c3f}
.c li.o{font:800 20px/1.15 'Archivo';letter-spacing:-.02em;color:#4fc3ff}
.c li.o small{display:block;font:500 14px/1.35 'Inter';letter-spacing:0;color:#b4b3b0;margin-top:4px}
blockquote{margin-top:26px;font:500 16.5px/1.4 'Inter';color:#dddbd6}
cite{display:block;font:600 14px 'Inter';color:#a3a29f;margin-top:6px}
.bot{top:772px;gap:24px}
.tb{padding-bottom:16px;border-bottom:3px solid #010101}
.th,.r{display:grid;grid-template-columns:1fr 150px 170px}
.th{align-items:end;padding-bottom:6px}
.th h2{font-size:24px}
.th span{font:600 13.5px/1.15 'Inter';color:#505050;text-align:right}
.r{align-items:baseline;padding:8px 0;border-top:1.5px solid #cbc9c5;font:500 17px 'Inter'}
.r b{font:800 24px 'Archivo';letter-spacing:-.03em;text-align:right}
.r b+b{color:#0a6cff}
.tb small{display:block;font:500 13.5px 'Inter';color:#505050;margin-top:8px}
`, body: `<div class="top"><div class="hd"><div><h1>Nos deux formules<br><em>d’entretien à domicile.</em></h1><p>Autonomes en eau et en électricité. Nous venons chez vous, à Angers et ses alentours, sur rendez-vous.</p></div><img class="lg" src="${u('img/logo-dark.png')}"></div>
<div class="cols"><div class="c"><span class="eb">Formule 1 · l’intérieur</span><h2>${CDP.name}</h2><div class="pr"><i>dès</i><b>${CDP.prices.citadine} €</b></div><ul>${D1.map((t) => `<li>${t}</li>`).join('')}</ul><blockquote>«&nbsp;Un vrai professionnel sur tous les points&nbsp;: ponctuel, discret, et surtout un rendu au top. Comme si elle sortait de la&nbsp;concession.&nbsp;»<cite>Yohann L., avis Google</cite></blockquote></div>
<div class="c"><span class="eb">Formule 2 · la plus complète</span><h2>${SDC.name}</h2><div class="pr"><i>dès</i><b>${SDC.prices.citadine} €</b></div><ul>${D2.map((t) => `<li>${t}</li>`).join('')}<li class="o">Lavage extérieur à −${EXTERIOR_PROMO.percent}&nbsp;%<small>En option, uniquement avec cette formule.</small></li></ul></div></div></div>
<div class="bot"><div class="tb"><div class="th"><h2>Le prix selon votre véhicule</h2><span>${CDP.name}</span><span>${SDC.name}</span></div>${T.map(([k, l]) => `<div class="r"><span>${l}</span><b>${CDP.prices[k]} €</b><b>${SDC.prices[k]} €</b></div>`).join('')}<small>Prix TTC « à partir de », selon l’état du véhicule.</small></div>${pied(q, true)}</div>` })

// ---- affiche de chevalet, face avant : la GT3 sous la mousse, lisible de loin ----
// Le fondu noir en haut de la photo est ajouté par impression.py, directement dans les couleurs d'impression.
const affiche = { css: `
.ph{left:-18px;top:-18px;width:910px;height:1040px}
.ph img{width:100%;height:100%}
.tete{left:46px;right:46px;top:36px;display:flex;justify-content:space-between;align-items:center}
.tete .lg{height:158px;margin-left:-10px}
.tete .z{text-align:right;font:600 22px/1.35 'Inter';color:#eeece7}
.tete .z b{display:block;font:800 30px/1.1 'Archivo';letter-spacing:-.025em;color:#fff;margin-bottom:4px}
h1{left:41px;top:200px;font-size:118px;letter-spacing:-.05em;line-height:.9;white-space:nowrap}
.bot{top:1014px}
.l2{gap:22px}
.qrb .qr{width:172px;height:172px;margin-left:-8px}
.k{flex:1}
.k b{display:block;white-space:nowrap;font:800 27px/1 'Archivo';letter-spacing:-.03em}
.k strong{display:block;font:800 53px/1 'Archivo';letter-spacing:-.045em;color:#0a6cff;margin-top:12px;white-space:nowrap}
.k span{display:block;font:600 20px 'Inter';color:#505050;margin-top:10px}
.px{flex-direction:column;gap:12px;border-left:3px solid #010101;padding-left:22px}
.px span{font-size:15.5px}.px b{font-size:47px;margin-top:2px}
`, body: `<div class="ph"><img src="${u('img/gt3.jpg')}"></div>
<div class="tete"><img class="lg" src="${u('img/logo-dark.png')}"><div class="z"><b>Angers et ses alentours</b>Autonomes en eau<br>et en électricité</div></div>
<h1>Entretien auto<br><em>à domicile.</em></h1>
<div class="bot"><div class="l2"><div class="qrb">${qr('affiche', 'evenement')}</div><div class="k"><b>Réservez en quelques clics</b><strong>${TEL}</strong><span>${WEB}</span></div>${prix()}</div></div>` }

const FICHIERS = [
  { id: 'flyer-recto', mm: [148, 210], ...recto },
  { id: 'flyer-verso', mm: [148, 210], ...verso(qr('flyer', 'tarifs')) },
  { id: 'affiche-recto', mm: [594, 841], ...affiche },
  { id: 'affiche-verso', mm: [594, 841], ...verso(qr('affiche', 'evenement')) },
]
const W = 874, H = 1240 // plan de travail, mêmes proportions que les formats A
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true })
const browser = await chromium.launch()
await Promise.all(FICHIERS.map(async (f) => {
  const px = 96 / 25.4, [w, h] = f.mm, k = (w * px) / W
  const html = `<!doctype html><html lang="fr"><meta charset="utf-8"><title>${f.id}</title><style>${base}${f.css}
@page{size:${w + 2 * FOND}mm ${h + 2 * FOND}mm;margin:0}.feuille{width:${w + 2 * FOND + .5}mm;height:${h + 2 * FOND - .1}mm;background:#14161a}
.page{left:${FOND}mm;top:${FOND}mm;width:${W}px;height:${(h * px) / k}px;transform:scale(${k})}</style><div class="feuille"><div class="page">${f.body}</div></div></html>`
  const p = path.join(ROOT, 'out', f.id + '.html'); fs.writeFileSync(p, html)
  const page = await browser.newPage(); await page.goto('file://' + p, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready)
  // contrôle : textes trop près du bord (marge de 5 mm sur le flyer, 20 mm sur l'affiche à cause du cadre) et images cassées
  const pb = await page.evaluate(({ min }) => { const F = document.querySelector('.feuille').getBoundingClientRect(), o = []
    for (const e of document.querySelectorAll('.page *')) { if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue
      const g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(); const m = Math.min(r.left, r.top, F.right - .5 * 96 / 25.4 - r.right, F.bottom - r.bottom) * 25.4 / 96; if (m < min) o.push(e.textContent.slice(0, 30) + ' ' + m.toFixed(1) + ' mm') }
    for (const i of document.images) if (!i.naturalWidth) o.push('image ' + i.src); return o }, { min: (w > 300 ? 20 : 5) + FOND })
  await page.pdf({ path: path.join(ROOT, 'out', f.id + '.pdf'), preferCSSPageSize: true, printBackground: true })
  console.log(f.id, pb.length ? pb : 'ok')
}))
await browser.close()
