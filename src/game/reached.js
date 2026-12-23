// Play milestones: the page announces each one as an 'arcade:reached' event, which only the arcade listens
// for. The story calls this as an act is completed in play, never when a save is loaded. It never throws.
export function reached(id) {
  try { globalThis.window?.dispatchEvent(new CustomEvent('arcade:reached', { detail: id })); } catch { /* never into the game */ }
}
