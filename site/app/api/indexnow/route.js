import { NextResponse } from 'next/server'
import { SITE } from '@/lib/constants'
import sitemap from '../../sitemap'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

// Appelé chaque mardi par Vercel (vercel.json), une heure et demie après la
// sortie de l'article de la semaine. Deux choses :
// 1. visiter les pages concernées, pour qu'elles se régénèrent tout de suite avec
//    le nouvel article (sinon c'est le premier visiteur, ou le premier robot, qui
//    reçoit l'ancienne version) ;
// 2. prévenir Bing (donc Copilot, et la recherche de ChatGPT qui s'en sert) des
//    pages nouvelles ou modifiées, via IndexNow. Google passe par le sitemap.
//
// La clé n'est pas un secret : IndexNow exige justement qu'elle soit lisible
// sur le site (public/<clé>.txt), pour prouver que le site est bien le nôtre.
const KEY = '158c4f7d26601b7ed869284ca282eefb'
const DAYS = 8

// Une exécution par heure au plus : la route visite nos propres pages, il ne faut
// pas qu'on puisse la faire tourner en boucle.
const MIN_INTERVAL = 3_600_000
let lastRun = 0

function isAllowed(request) {
  // Avec une variable CRON_SECRET dans Vercel, seul Vercel peut appeler la route.
  // Sans elle, on se contente de reconnaître le planificateur : un appel abusif ne
  // ferait que resignaler nos propres pages.
  const secret = process.env.CRON_SECRET
  if (secret) return request.headers.get('authorization') === `Bearer ${secret}`
  return (request.headers.get('user-agent') || '').startsWith('vercel-cron/')
}

export async function GET(request) {
  if (!isAllowed(request)) return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
  if (Date.now() - lastRun < MIN_INTERVAL) return NextResponse.json({ skipped: true })
  lastRun = Date.now()

  const since = Date.now() - DAYS * 86_400_000
  const urlList = sitemap()
    .filter((page) => new Date(page.lastModified).getTime() >= since)
    .map((page) => page.url)
  if (urlList.length === 0) return NextResponse.json({ submitted: 0 })

  // Deux passages : le premier déclenche la régénération, le second vérifie.
  const toRefresh = [...urlList, ...['/', '/conseils', '/sitemap.xml', '/llms.txt'].map((p) => new URL(p, SITE.url).toString())]
  const visit = () => Promise.allSettled(toRefresh.map((u) => fetch(u, { cache: 'no-store' })))
  await visit()
  await new Promise((resolve) => setTimeout(resolve, 3000))
  await visit()

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: new URL(SITE.url).host,
      key: KEY,
      keyLocation: new URL(`/${KEY}.txt`, SITE.url).toString(),
      urlList,
    }),
  })
  return NextResponse.json({ submitted: urlList.length, status: response.status }, { status: response.ok ? 200 : 502 })
}
