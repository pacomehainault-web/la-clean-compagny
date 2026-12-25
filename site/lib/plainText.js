// Texte sans la mini-syntaxe Markdown du site (liens et gras) : pour les données
// structurées, où `[ancre](/chemin)` apparaîtrait tel quel.
export function plainText(text) {
  return String(text ?? '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
}
