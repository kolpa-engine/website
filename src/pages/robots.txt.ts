import domains from '../../domains.json';
export function GET() {
  return new Response('User-agent: *\nAllow: /\n\nSitemap: ' + new URL('/sitemap-index.xml', domains.website).href + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
