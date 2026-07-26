import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const siteUrl = 'https://invaros.yozi.systems';
  const now = new Date().toISOString().split('T')[0];

  const pages = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/tbom/', priority: '0.9', changefreq: 'weekly' },
    { loc: '/governance/', priority: '0.9', changefreq: 'weekly' },
    { loc: '/deployment/', priority: '0.9', changefreq: 'weekly' },
    { loc: '/platform/', priority: '0.9', changefreq: 'weekly' },
    { loc: '/architecture/', priority: '0.9', changefreq: 'weekly' },
    { loc: '/evidence/', priority: '0.8', changefreq: 'monthly' },
    { loc: '/concepts/', priority: '0.8', changefreq: 'monthly' },
    { loc: '/services/', priority: '0.8', changefreq: 'monthly' },
    { loc: '/use-cases/', priority: '0.8', changefreq: 'monthly' },
    { loc: '/pricing/', priority: '0.7', changefreq: 'monthly' },
    { loc: '/company/', priority: '0.7', changefreq: 'monthly' },
    { loc: '/contact/', priority: '0.8', changefreq: 'monthly' },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${siteUrl}${p.loc}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
