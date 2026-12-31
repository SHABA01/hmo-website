// sitemap.xml: every public page (built from the page files) plus each news post. Thank-you and 404 are left out.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { getPosts } from '../lib/news';

const files = import.meta.glob('./**/*.astro');
const skip = ['/thank-you/', '/404/'];

export const GET: APIRoute = async () => {
  const pages = Object.keys(files)
    .filter((f) => !f.includes('['))
    .map((f) => f.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/index$/, '').replace(/([^/])$/, '$1/'))
    .filter((p) => !skip.includes(p));
  const posts = (await getPosts()).map((p) => `/news/${p.slug}/`);
  const urls = [...new Set([...pages, ...posts])].sort();
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${new URL(u, site.url).href}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
