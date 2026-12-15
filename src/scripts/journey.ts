// MOCKUP: the "journey" ideas, on with ?journey (kept for the visit), off with ?journey=0.
// Shared so whichever script runs first sets it up.
let cached: boolean | null = null;
export function journey(): boolean {
  if (cached !== null) return cached;
  const q = new URLSearchParams(location.search).get('journey');
  try {
    if (q === '0') sessionStorage.removeItem('journey');
    else if (q !== null) sessionStorage.setItem('journey', '1');
  } catch { /* private mode */ }
  let on = q !== null && q !== '0';
  try { on = on || sessionStorage.getItem('journey') === '1'; } catch { /* ignore */ }
  if (on) document.documentElement.classList.add('journey');
  cached = on;
  return on;
}
