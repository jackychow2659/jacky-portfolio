// Receives the small reports sent by /public/report.js from visitors' browsers and writes them
// to the project's runtime logs (Vercel dashboard > Logs), one JSON line each:
//   site-report {"t":"page", ...}   what ran on a page view (motion, transitions, browser)
//   site-report {"t":"error", ...}  something failed in the browser (logged as an error)
// Nothing is stored anywhere else. GET answers "ok" so the endpoint can be checked.
export async function POST(request) {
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

export function GET() {
  return new Response('ok', { headers: { 'content-type': 'text/plain' } });
}
