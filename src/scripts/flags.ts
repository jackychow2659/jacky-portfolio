// MOCKUP switches: ?name=value turns a mock variant on for the visit (kept in sessionStorage),
// ?name=0 turns it off. Each variant also puts a class on <html>: `${name}-${value}`.
export function flag(name: string): string | null {
  const q = new URLSearchParams(location.search).get(name);
  const key = `flag:${name}`;
  try {
    if (q === '0') sessionStorage.removeItem(key);
    else if (q) sessionStorage.setItem(key, q);
  } catch { /* private mode */ }
  let v: string | null = q && q !== '0' ? q : null;
  try { v = v ?? sessionStorage.getItem(key); } catch { /* ignore */ }
  if (v) document.documentElement.classList.add(`${name}-${v}`);
  return v;
}
