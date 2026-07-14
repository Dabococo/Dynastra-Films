// Coordination de l'intro « clap de cinéma » avec le reste du site.
// L'intro joue une fois par session (nouvel onglet = nouvelle session) ;
// le Hero attend la fin du clap avant de lancer sa propre timeline.

const KEY = 'dynastra_intro_seen'
const EVENT = 'dynastra:intro-done'

let decision = null
let done = false

/** L'intro doit-elle jouer ? Décision figée au premier appel pour que
 *  tous les composants (intro, hero…) obtiennent la même réponse. */
export function shouldPlayIntro() {
  if (decision === null) {
    let seen = false
    try {
      seen = sessionStorage.getItem(KEY) === '1'
    } catch {
      seen = false
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    decision = !seen && !reduce
    if (!decision) done = true
  }
  return decision
}

/** À appeler quand le clap est terminé (ou passé). */
export function markIntroDone() {
  if (done) return
  done = true
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    /* stockage indisponible : l'intro rejouera, sans gravité */
  }
  window.dispatchEvent(new Event(EVENT))
}

/** Exécute `cb` quand l'intro est finie (immédiatement si elle ne joue pas).
 *  Retourne une fonction d'annulation. */
export function waitForIntro(cb) {
  shouldPlayIntro()
  if (done) {
    cb()
    return () => {}
  }
  const handler = () => cb()
  window.addEventListener(EVENT, handler, { once: true })
  return () => window.removeEventListener(EVENT, handler)
}
