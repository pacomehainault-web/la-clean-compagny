import { SITE } from '@/lib/constants'

// Robots des IA, nommés un par un. La règle « * » les laisse déjà passer : les
// citer évite qu'un futur réglage les bloque sans qu'on s'en rende compte. Être lu
// par ces robots est la condition pour être cité par ChatGPT, Perplexity,
// Claude, Copilot, Gemini ou Mistral.
const AI_BOTS = [
  // Recherche et réponses en direct (ce sont eux qui permettent d'être cité)
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'Claude-SearchBot',
  'Claude-User',
  'MistralAI-User',
  'DuckAssistBot',
  // Apprentissage des modèles (ce qu'une IA sait sans chercher)
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'meta-externalagent',
  'CCBot',
]

export default function robots() {
  return {
    rules: [
      // L'espace équipe n'est pas cité ici (robots.txt est public) : il est
      // protégé par mot de passe et marqué noindex (balise + en-tête HTTP).
      { userAgent: '*', allow: '/' },
      { userAgent: AI_BOTS, allow: '/' },
    ],
    sitemap: new URL('/sitemap.xml', SITE.url).toString(),
  }
}
