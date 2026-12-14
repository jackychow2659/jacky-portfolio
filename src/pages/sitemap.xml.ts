// Sitemap for search engines, with each page's English and Chinese versions linked.
import type { APIRoute } from 'astro';
import { projects } from '../data/site';

const SITE = 'https://www.jackychowdesign.com';
const pages = ['', '/projects', '/about', ...projects.map((p) => `/${p.slug}`)];

export const GET: APIRoute = () => {
  const url = (path: string) => {
    const en = `${SITE}${path || '/'}`;
    const zh = `${SITE}/zh${path}`;
    const alt = `    <xhtml:link rel="alternate" hreflang="en-NZ" href="${en}"/>\n    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${zh}"/>`;
    return [en, zh].map((loc) => `  <url>\n    <loc>${loc}</loc>\n${alt}\n  </url>`).join('\n');
  };
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(url).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
