// Receives the small reports sent by /public/report.js from visitors' browsers and writes them
// to the project's runtime logs (Vercel dashboard > Logs), one JSON line each:
//   site-report {"t":"page", ...}   what ran on a page view (motion, transitions, browser)
//   site-report {"t":"error", ...}  something failed in the browser (logged as an error)
// Nothing is stored anywhere else.
// Only the site's own pages may send (21 Dec): the browser says which site a request comes from
// (Origin, or Referer when a browser leaves Origin off), and Sec-Fetch-Site says whether it's the
// same site. Anything else is turned away, and so are bodies over 4KB. A script run outside a
// browser can still fake these headers, so the logs are a guide, not proof.
const SITE = /^https:\/\/(www\.)?jackychowdesign\.com(\/|$)/;
const fromSite = (h) => {
  const fetchSite = h.get('sec-fetch-site');
  if (fetchSite && fetchSite !== 'same-origin') return false;
  const origin = h.get('origin');
  return origin ? SITE.test(origin) : SITE.test(h.get('referer') || '');
};
export async function POST(request) {
  if (!fromSite(request.headers)) return new Response(null, { status: 403 });
  if (+(request.headers.get('content-length') || 0) > 4000) return new Response(null, { status: 413 });
  let text = '';
  try { text = (await request.text()).slice(0, 4000); } catch { /* empty body */ }
  let data;
  try { data = JSON.parse(text); } catch { data = { raw: text }; }
  if (!data || typeof data !== 'object') data = { raw: String(data) };
  const line = JSON.stringify({ ...data, ua: request.headers.get('user-agent') || '', country: request.headers.get('x-vercel-ip-country') || '' });
  if (data.t === 'error') console.error('site-report', line);
  else console.log('site-report', line);
  return new Response(null, { status: 204 });
}
