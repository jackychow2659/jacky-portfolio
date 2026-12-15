// The "journey": the site builds itself as people scroll (cards rise as wireframes and fill in,
// the last chapter of a case study sheds the tools). On for everyone. ?journey=0 turns it off for
// the visit (handy for comparing), ?journey brings it back.
// Shared so whichever script runs first sets it up.
let cached: boolean | null = null;
export function journey(): boolean {
  if (cached !== null) return cached;
  const q = new URLSearchParams(location.search).get('journey');
  let off = false;
  try {
    if (q === '0') sessionStorage.setItem('journey', '0');
    else if (q !== null) sessionStorage.removeItem('journey');
    off = sessionStorage.getItem('journey') === '0';
  } catch {
    off = q === '0';
  }
  // Reduced motion: no wireframes filling in, the finished site from the start
  const on = !off && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (on) document.documentElement.classList.add('journey');
  cached = on;
  return on;
}
