import {
  genre,
  gameByRoute,
} from '../games/registry.js';

export const SITE_NAME = 'DevKitra Gaming';
export const SITE_SHORT = 'DevKitra';
export const DEFAULT_ORIGIN = 'https://devkitra.in';

const GAME_META_OVERRIDES = {
  'sky-jump': {
    title: 'Sky Jump Online — Free Endless Jumping Game | DevKitra',
    description: 'Play Sky Jump online free in your browser. Bounce across floating clouds, springs, and moving platforms with instant load and zero downloads.',
  },
  'emberknight': {
    title: 'EMBERKNIGHT — Free Fantasy Action Platformer | DevKitra',
    description: 'Play EMBERKNIGHT free online. Run, double-jump, slash monsters, smash treasure chests, and conquer 5 fantasy biomes and bosses.',
  },
  'tower-stack': {
    title: 'Tower Stack Online — Free Precision Stacking Game | DevKitra',
    description: 'Play Tower Stack online free. Time every drop to stack sliding slabs sky-high with crisp slice physics on desktop and mobile. Instant play.',
  },
  'cyber-flap': {
    title: 'Flappy Flight — Free Online Arcade Reflex Game | DevKitra',
    description: 'Play Flappy Flight free in your browser. Tap to dodge neon pipes with smooth 60 FPS flight physics and local high score tracking. No install.',
  },
  'breakout': {
    title: 'Breakout Online — Free Retro Brick Breaker Game | DevKitra',
    description: 'Play Breakout free online. Smash colorful brick walls with paddle deflection, multiball, and power-ups directly in your browser. Zero downloads.',
  },
  'tetris': {
    title: 'Block Drop (Tetris) — Free Classic Puzzle Game | DevKitra',
    description: 'Play Block Drop (Tetris) free online in your browser. Rotate tetrominoes, hold pieces, and clear 4-line combos on desktop or mobile.',
  },
  'starlight-golf': {
    title: 'Starlight Golf — Free Online 6-Hole Mini-Golf | DevKitra',
    description: 'Play Starlight Golf free online. Aim slingshot putts, bank off bumpers, dodge water hazards, and sink 6 handcrafted holes under par.',
  },
  'runeforge': {
    title: 'RUNEFORGE — Free Crystal Light Beam Puzzle | DevKitra',
    description: 'Play RUNEFORGE free online. Rotate mirrors and splitters to guide golden sunbeams across 8 ancient temple puzzle chambers.',
  },
  'siegeworks': {
    title: 'SIEGEWORKS — Free Physics Castle Demolition Game | DevKitra',
    description: 'Play SIEGEWORKS free online. Aim your catapult sling to fire Boulders, Fireballs & Split-Shots and topple 6 Goblin fortresses.',
  },
};

export const STATIC_PAGES_META = {
  '/': {
    title: 'DevKitra — Free Online Games | Play Instant Browser Games No Download',
    description: 'Play 18 free instant browser games online on DevKitra. Enjoy original arcade, puzzle, racing, sports, and action games with zero downloads and no accounts.',
  },
  '/explore': {
    title: `All Free Online Games | Play in Browser | ${SITE_SHORT}`,
    description: 'Explore the complete library of 18 free online browser games on DevKitra. Play instant arcade, puzzle, racing, sports, and action titles.',
  },
  '/about': {
    title: 'About DevKitra — Free Instant Online Games & Arcade Platform',
    description: 'Discover DevKitra: The free instant browser gaming platform. Play original arcade, puzzle, reflex, and retro games with zero downloads, no accounts, and no paywalls.',
  },
  '/privacy': {
    title: `Privacy Policy | ${SITE_NAME}`,
    description: 'Learn how DevKitra Gaming respects player privacy, data safety, and third-party advertising transparency.',
  },
  '/terms': {
    title: `Terms of Service | ${SITE_NAME}`,
    description: 'Terms of service and usage guidelines for playing free browser games on DevKitra.',
  },
  '/contact': {
    title: `Contact & Feedback | ${SITE_NAME}`,
    description: 'Send feedback, game suggestions, and bug reports to DevKitra Gaming.',
  },
};

function clampDescription(text, maxLen = 158) {
  if (!text || text.length <= maxLen) return text;
  const trimmed = text.slice(0, maxLen - 1);
  const lastSpace = trimmed.lastIndexOf(' ');
  return `${(lastSpace > 80 ? trimmed.slice(0, lastSpace) : trimmed).replace(/[.,;:\s]+$/, '')}.`;
}

export function resolveRouteMetadata(route, origin = DEFAULT_ORIGIN) {
  const cleanOrigin = (origin || DEFAULT_ORIGIN).replace(/\/+$/, '');
  let page;
  let robots = null;
  let imageUrl = `${cleanOrigin}/favicon.png`;

  if (route.page === 'game' && gameByRoute(route.path)) {
    const g = gameByRoute(route.path);
    const primaryGenre = genre(g.genres[0])?.label || 'Arcade';
    const override = GAME_META_OVERRIDES[g.id];
    page = override || {
      title: `Play ${g.title} Free Online — ${primaryGenre} Game | ${SITE_SHORT}`,
      description: clampDescription(`Play ${g.title} free online in your browser. ${g.description} Instant play with zero downloads.`),
    };
    if (g.thumbnail) imageUrl = new URL(g.thumbnail, `${cleanOrigin}/`).href;
  } else if (route.page === 'genre' && genre(route.slug)) {
    const g = genre(route.slug);
    page = {
      title: `Free ${g.label} Games Online | Play Instant in Browser | ${SITE_SHORT}`,
      description: clampDescription(`Play free ${g.label.toLowerCase()} games online in your browser on DevKitra. ${g.description} Instant play, no install required.`),
    };
  } else if (STATIC_PAGES_META[route.path]) {
    page = STATIC_PAGES_META[route.path];
  } else {
    page = { title: `Page Not Found | ${SITE_NAME}`, description: 'That page does not exist.' };
    robots = 'noindex, nofollow';
  }

  const canonicalUrl = new URL(route.path || '/', `${cleanOrigin}/`).href;
  const schemaGraph = buildSchemaGraph(route, page, canonicalUrl, imageUrl, cleanOrigin);

  return {
    title: page.title,
    description: page.description,
    canonicalUrl,
    imageUrl,
    robots,
    schemaGraph,
  };
}

function buildSchemaGraph(route, page, canonicalUrl, imageUrl, origin) {
  if (route.page === 'game' && gameByRoute(route.path)) {
    const g = gameByRoute(route.path);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['VideoGame', 'WebApplication'],
          '@id': `${canonicalUrl}#game`,
          'name': g.title,
          'description': `${g.description} ${g.objective || ''}`.trim(),
          'url': canonicalUrl,
          'image': imageUrl,
          'inLanguage': 'en',
          'operatingSystem': 'Any',
          'applicationCategory': 'Game',
          'genre': g.genres.map((s) => genre(s)?.label).filter(Boolean),
          'offers': {
            '@type': 'Offer',
            'price': '0',
            'priceCurrency': 'USD',
            'availability': 'https://schema.org/InStock',
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumbs`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${origin}/` },
            { '@type': 'ListItem', 'position': 2, 'name': genre(g.genres[0])?.label || 'Games', 'item': `${origin}/genre/${g.genres[0]}` },
            { '@type': 'ListItem', 'position': 3, 'name': g.title, 'item': canonicalUrl },
          ],
        },
      ],
    };
  }

  if (route.page === 'home') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${origin}/#website`,
          'name': SITE_NAME,
          'url': `${origin}/`,
          'description': STATIC_PAGES_META['/'].description,
          'potentialAction': {
            '@type': 'SearchAction',
            'target': `${origin}/explore?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
          'publisher': {
            '@id': `${origin}/#organization`,
          },
        },
        {
          '@type': 'Organization',
          '@id': `${origin}/#organization`,
          'name': SITE_NAME,
          'url': `${origin}/`,
          'logo': `${origin}/favicon.png`,
          'description': 'DevKitra is an independent web gaming platform offering free, lightweight, instant browser games.',
          'sameAs': [
            'https://github.com/devkitra',
          ],
        },
      ],
    };
  }

  if (route.page === 'genre' && genre(route.slug)) {
    const gen = genre(route.slug);
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${canonicalUrl}#webpage`,
          'name': page.title,
          'description': page.description,
          'url': canonicalUrl,
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumbs`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${origin}/` },
            { '@type': 'ListItem', 'position': 2, 'name': `${gen.label} Games`, 'item': canonicalUrl },
          ],
        },
      ],
    };
  }

  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      'name': page.title,
      'description': page.description,
      'url': canonicalUrl,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumbs`,
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${origin}/` },
        { '@type': 'ListItem', 'position': 2, 'name': page.title.split(' | ')[0], 'item': canonicalUrl },
      ],
    },
  ];

  if (route.page === 'about') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Are games on DevKitra really 100% free?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes! Every game in the DevKitra catalog is completely free to play. There are no subscriptions, no locked paid levels, and no microtransactions.',
          },
        },
        {
          '@type': 'Question',
          'name': 'Do I need to download or install anything?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Never. All games run directly inside your web browser (Chrome, Edge, Safari, Firefox) on both desktop and mobile devices. Just click or tap to play.',
          },
        },
        {
          '@type': 'Question',
          'name': 'Can I play on school Chromebooks, phones, and tablets?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes! DevKitra games are fully responsive and touch-optimized. They run smoothly on iPhones, iPads, Android phones, tablets, and Chromebooks without special permissions.',
          },
        },
        {
          '@type': 'Question',
          'name': 'Are my high scores and settings saved?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes. Your personal high scores, best wave records, and sound preferences are automatically remembered on your device so your progress remains intact.',
          },
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
