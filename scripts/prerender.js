// Runs after `vite build`. Writes one ready-made HTML page per language into dist.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';

// Compiles the pages the same way as the real build, so Vue can take them over as they are.
process.env.NODE_ENV = 'production';

const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error' });

try {
  const template = await readFile('dist/index.html', 'utf8');
  const { SITE, pages, render } = await vite.ssrLoadModule('/src/entry-server.js');

  for (const { code, path } of pages) {
    const html = await render(code, template);
    if (html.includes('<div id="app"></div>')) throw new Error(`Nothing was rendered for ${code}`);
    const folder = join('dist', path);
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, 'index.html'), html);
    // Unknown addresses get the English app, with a real "not found" status for search engines.
    if (path === '/') await writeFile('dist/404.html', html);
    console.log(`prerendered ${path}`);
  }

  const urls = pages.map(({ path }) => `  <url><loc>${SITE}${path}</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);
} finally {
  await vite.close();
}
