// robots.txt: follows site.searchEngines (soft launch = keep crawlers out; real launch = allow and point to the sitemap).
import type { APIRoute } from 'astro';
import { site } from '../data/site';

export const GET: APIRoute = () => {
  const body = site.searchEngines
    ? `User-agent: *\nAllow: /\nDisallow: /forms/\n\nSitemap: ${new URL('/sitemap.xml', site.url).href}\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
