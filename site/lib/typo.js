// Typographie française à l'affichage : espaces insécables devant : ; ? ! » € %
// et entre un nombre et son unité, pour qu'un signe ne se retrouve jamais seul en
// début de ligne sur téléphone. Les textes des fichiers de données s'écrivent
// donc avec des espaces normales.
export function fr(text) {
  if (typeof text !== 'string') return text
  return text
    .replace(/ ([:;?!»€%])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/(\d) (km|h|min|m|mois|ans|heures|places)\b/g, '$1\u00a0$2')
}
