import fs from 'node:fs';
import path from 'node:path';
import {
  genres,
  genreGameCount,
  publishedGames,
  gamesInGenre,
} from '../games/registry.js';
import { resolveRouteMetadata, DEFAULT_ORIGIN } from './metadata.js';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch] || ch);
}

function renderGameNoscript(game) {
  const tips = (game.tips || []).map((t) => `<li>${escapeHtml(t)}</li>`).join('');
  return `
      <div style="padding: 2rem; max-width: 800px; margin: 0 auto; font-family: sans-serif; line-height: 1.6; color: #f8fafc; background: #0f1117;">
        <h1>${escapeHtml(game.title)} — Free Online Browser Game</h1>
        <p>${escapeHtml(game.description)}</p>
        ${game.objective ? `<h2>Objective</h2><p>${escapeHtml(game.objective)}</p>` : ''}
        ${game.controls ? `<h2>Controls</h2><p>${escapeHtml(game.controls)}</p>` : ''}
        ${tips ? `<h2>Tips</h2><ul>${tips}</ul>` : ''}
        <p><a href="/" style="color: #38bdf8;">Back to DevKitra Home</a> · <a href="/explore" style="color: #38bdf8;">All Games</a></p>
      </div>`;
}

function renderGenreNoscript(gen) {
  const list = gamesInGenre(gen.slug)
    .map((g) => `<li><a href="${g.route}" style="color: #38bdf8;">Play ${escapeHtml(g.title)}</a> — ${escapeHtml(g.description)}</li>`)
    .join('');
  return `
      <div style="padding: 2rem; max-width: 800px; margin: 0 auto; font-family: sans-serif; line-height: 1.6; color: #f8fafc; background: #0f1117;">
        <h1>Free ${escapeHtml(gen.label)} Games Online</h1>
        <p>${escapeHtml(gen.description)}</p>
        <ul>${list}</ul>
        <p><a href="/" style="color: #38bdf8;">Back to DevKitra Home</a> · <a href="/explore" style="color: #38bdf8;">All Games</a></p>
      </div>`;
}

function applyMetadataToHtml(templateHtml, route, customNoscript = '') {
  const meta = resolveRouteMetadata(route, DEFAULT_ORIGIN);
  const titleEsc = escapeHtml(meta.title);
  const descEsc = escapeHtml(meta.description);
  const canonicalEsc = escapeHtml(meta.canonicalUrl);
  const imgEsc = escapeHtml(meta.imageUrl);
  const schemaJson = JSON.stringify(meta.schemaGraph).replace(/<\/script/gi, '<\\/script');

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${descEsc}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonicalEsc}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${titleEsc}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${descEsc}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonicalEsc}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${imgEsc}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${titleEsc}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${descEsc}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${imgEsc}" />`);

  const schemaTag = `    <script type="application/ld+json" id="dk-schema">${schemaJson}</script>\n  </head>`;
  html = html.replace('  </head>', schemaTag);

  if (customNoscript) {
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>${customNoscript}\n    </noscript>`);
  }

  return html;
}

export function prerenderStaticRoutes(distDir) {
  const indexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexPath)) return 0;

  const templateHtml = fs.readFileSync(indexPath, 'utf8');
  let count = 0;

  // 1. Enrich root index.html with WebSite + Organization JSON-LD
  const homeHtml = applyMetadataToHtml(templateHtml, { page: 'home', path: '/' });
  fs.writeFileSync(indexPath, homeHtml, 'utf8');
  count++;

  // 2. Core static pages
  const staticPages = [
    { page: 'explore', path: '/explore' },
    { page: 'about', path: '/about' },
    { page: 'privacy', path: '/privacy' },
    { page: 'terms', path: '/terms' },
    { page: 'contact', path: '/contact' },
  ];

  for (const route of staticPages) {
    const outDir = path.join(distDir, route.path.replace(/^\/+/, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), applyMetadataToHtml(templateHtml, route), 'utf8');
    count++;
  }

  // 3. Genre archive pages
  for (const gen of genres) {
    if (genreGameCount(gen.slug) <= 0) continue;
    const route = { page: 'genre', slug: gen.slug, path: `/genre/${gen.slug}` };
    const outDir = path.join(distDir, 'genre', gen.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, 'index.html'),
      applyMetadataToHtml(templateHtml, route, renderGenreNoscript(gen)),
      'utf8',
    );
    count++;
  }

  // 4. Individual game pages
  for (const game of publishedGames()) {
    const slug = game.id;
    const route = { page: 'game', slug, path: game.route };
    const outDir = path.join(distDir, 'game', slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, 'index.html'),
      applyMetadataToHtml(templateHtml, route, renderGameNoscript(game)),
      'utf8',
    );
    count++;
  }

  return count;
}
