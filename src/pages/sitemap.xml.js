const updated = '2026-10-15';
const unchanged = '2026-05-27';
const conditions = '2026-11-01';
const jawUpdated = '2026-12-08';
const sepUpdated = '2026-12-11';

const pages = [
  ['', '1.0', sepUpdated],
  ['method/', '0.9', updated],
  ['services/', '0.9', updated],
  ['somatic-experiencing/', '0.9', sepUpdated],
  ['craniosacral-therapy-folsom/', '0.9', sepUpdated],
  ['neuroaffective-touch/', '0.85', updated],
  ['about/', '0.7', sepUpdated],
  ['contact/', '0.8', updated],
  ['faq/', '0.75', sepUpdated],
  ['testimonials/', '0.75', unchanged],
  ['blog/', '0.7', unchanged],
  ['rolfing-for-jaw-pain-tmj-folsom/', '0.9', jawUpdated],
  ['rolfing-for-headaches-migraines-folsom/', '0.9', unchanged],
  ['rolfing-for-neck-pain-folsom/', '0.9', unchanged],
  ['rolfing-for-shoulder-pain-folsom/', '0.9', conditions],
  ['rolfing-for-back-pain-folsom/', '0.9', conditions],
  ['rolfing-for-sciatica-folsom/', '0.9', conditions],
  ['rolfing-for-scoliosis-folsom/', '0.9', conditions],
  ['rolfing-for-knee-pain-folsom/', '0.9', conditions],
  ['rolfing-for-ankle-foot-pain-folsom/', '0.9', conditions],
  ['blog/rolfing-vs-massage-folsom/', '0.8', unchanged],
  ['blog/rolfing-jaw-neck-headache-connection/', '0.85', unchanged],
  ['blog/rolfing-for-back-pain-folsom/', '0.85', unchanged],
  ['blog/rolfing-for-posture-folsom/', '0.8', unchanged],
  ['blog/what-to-expect-first-rolfing-session/', '0.75', unchanged],
  ['blog/rolfing-ten-series-folsom/', '0.8', unchanged],
  ['serving/', '0.75', unchanged],
  ['serving/folsom-rolfing/', '0.85', updated],
  ['serving/el-dorado-hills-rolfing/', '0.75', unchanged],
  ['serving/shingle-springs-rolfing/', '0.75', unchanged],
  ['serving/cameron-park-rolfing/', '0.75', unchanged],
  ['serving/placerville-rolfing/', '0.75', unchanged],
  ['serving/sacramento-rolfing/', '0.5', updated],
];

export async function GET() {
  const base = 'https://ryansrolfing.com/';
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([path, priority, lastmod]) => `  <url>
    <loc>${base}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
