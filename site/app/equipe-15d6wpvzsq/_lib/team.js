// Les personnes de l'équipe. L'espace n'a qu'un seul compte : chacun choisit son prénom
// une fois sur son appareil (mêmes prénoms que private.team_names() dans la base).

export const TEAM = ['Enzo', 'Pacôme']
const KEY = 'lcc-membre'

export function getMe() {
  try {
    const v = localStorage.getItem(KEY)
    return TEAM.includes(v) ? v : ''
  } catch {
    return ''
  }
}

export function saveMe(name) {
  try {
    localStorage.setItem(KEY, name)
  } catch {}
}

// Me concerne : à mon nom, ou à deux. Appareil sans prénom : tout s'affiche.
export function isMine(item, me) {
  return !me || !item.assignee || item.assignee === me
}
