import { readFileSync, writeFileSync } from 'node:fs';

const OUTPUT = 'public/sitemap.xml';
const check = process.argv.includes('--check');

const read = (path) => readFileSync(path, 'utf8');
const siteUrl = read('src/constants/metaData.ts').match(
    /SITE_URL = '([^']+)'/
)[1];

const docsRoutes = [
    ...read('src/constants/routes.ts').matchAll(/^\s+\w+: '(docs[^']*)'/gm)
]
    .map(([, route]) => route)
    .filter((route) => route !== 'docs/integrations');

const examples = read('src/data/showcaseExamples.ts');
const slugs = [...examples.matchAll(/slug: '([^']+)'/g)].map(([, s]) => s);
const perPage = Number(examples.match(/EXAMPLES_PER_PAGE = (\d+)/)[1]);
const galleryPages = Array.from(
    { length: Math.ceil(slugs.length / perPage) - 1 },
    (_, i) => `examples/page/${i + 2}`
);

const entries = [
    ['', '1.0'],
    ...docsRoutes.map((route) => [route, route === 'docs' ? '0.9' : '0.8']),
    ['examples', '0.8'],
    ...galleryPages.map((route) => [route, '0.4']),
    ...slugs.map((slug) => [`examples/${slug}`, '0.6']),
    ['playground', '0.5']
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
    .map(
        ([path, priority]) =>
            `  <url>\n    <loc>${siteUrl}${
                path ? `/${path}` : ''
            }</loc>\n    <priority>${priority}</priority>\n  </url>`
    )
    .join('\n')}
</urlset>
`;

if (check) {
    if (read(OUTPUT) !== xml) {
        console.error(
            `${OUTPUT} is out of date. Run npm run sitemap and commit it.`
        );
        process.exit(1);
    }
    console.log(`${OUTPUT} is up to date (${entries.length} URLs).`);
} else {
    writeFileSync(OUTPUT, xml);
    console.log(`Wrote ${entries.length} URLs to ${OUTPUT}.`);
}
