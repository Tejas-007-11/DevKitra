import {
  genre,
  gameByRoute,
  publishedGames,
  gamesInGenre,
} from '../games/registry.js';

export const SITE_NAME = 'DevKitra Gaming';
export const SITE_SHORT = 'DevKitra';
export const DEFAULT_ORIGIN = 'https://devkitra.in';

const BASE_SITE_KEYWORDS = [
  'free online games',
  'instant browser games',
  'html5 games no download',
  'play games online free',
  'unblocked browser games',
  'mobile browser games',
  'no signup web games',
  'devkitra games',
];

const GAME_META_OVERRIDES = {
  'neon-bastion': {
    title: 'NEON BASTION — Free Online Arcade Survival Shooter | DevKitra',
    description: 'Play NEON BASTION free online in your browser. Defend your core against geometric waves with rapid-fire upgrades and 60 FPS arcade action. Zero downloads.',
    keywords: ['neon bastion', 'arcade survival shooter', 'wave defense game online', 'browser shooter game free', 'twin stick neon shooter', 'html5 survival game'],
  },
  'road-hopper': {
    title: 'Road Hopper — Free Crossy Traffic Arcade Game Online | DevKitra',
    description: 'Play Road Hopper free online. Dodge speeding cars, hop across busy highways and rivers in this endless crossy arcade game for mobile and desktop.',
    keywords: ['road hopper', 'crossy road style game', 'traffic crossing game online', 'endless hopping game free', 'arcade road crosser', 'browser casual game'],
  },
  'loopbreak': {
    title: 'LOOPBREAK — Free Energy Grid Logic Puzzle Online | DevKitra',
    description: 'Play LOOPBREAK free online in your browser. Connect matching energy nodes to close power loops, trigger board wipes, and chase high scores. No download.',
    keywords: ['loopbreak', 'connect dots puzzle online', 'energy loop logic game', 'flow connect puzzle free', 'relaxing brain teaser', 'browser puzzle game'],
  },
  'emberknight': {
    title: 'EMBERKNIGHT — Free Fantasy Action Platformer Online | DevKitra',
    description: 'Play EMBERKNIGHT free online. Run, double-jump, slash monsters, smash treasure chests, and conquer 5 fantasy biomes and bosses in your browser.',
    keywords: ['emberknight', 'fantasy action platformer', 'knight sword fighting game', '2d survival platformer online', 'free adventure browser game', 'boss fight platformer'],
  },
  'flipshift': {
    title: 'FLIPSHIFT — Free Gravity Flip Reflex Runner Online | DevKitra',
    description: 'Play FLIPSHIFT free online. Tap to flip gravity mid-run, dodge laser spikes, and survive high-speed neon obstacle courses with zero downloads.',
    keywords: ['flipshift', 'gravity flip runner', 'one tap reflex game', 'endless neon runner online', 'geometry dash style browser game', 'fast reflex arcade'],
  },
  'tetris': {
    title: 'Block Drop (Tetris) — Play Free Classic Puzzle Online | DevKitra',
    description: 'Play Block Drop (Tetris) free online in your browser. Rotate tetrominoes, hold pieces, and clear 4-line combos on phone, tablet, or laptop. Zero installs.',
    keywords: ['tetris online free', 'block drop puzzle', 'play tetris no download', 'classic falling blocks game', 'tetromino puzzle browser', 'retro puzzle game'],
  },
  'sky-jump': {
    title: 'Sky Jump Online — Free Endless Jumping Game | DevKitra',
    description: 'Play Sky Jump online free in your browser. Bounce across floating clouds, springs, and moving platforms with instant load and zero downloads.',
    keywords: ['sky jump online', 'doodle jump style game', 'endless vertical jumper', 'platform climb browser game', 'free mobile jumping game', 'arcade jumper'],
  },
  'snake': {
    title: 'Classic Snake Game — Play Free Retro Arcade Online | DevKitra',
    description: 'Play Classic Snake free online in your browser. Eat glowing orbs, grow your tail across 3 arena modes, and beat your personal best with zero downloads.',
    keywords: ['classic snake game online', 'play snake free', 'retro arcade snake', 'snake browser game no download', 'google snake alternative', 'endless snake'],
  },
  '2048': {
    title: '2048 Game Online — Free Number Merge Puzzle | DevKitra',
    description: 'Play 2048 free online in your browser. Slide and merge matching number tiles to reach 2048 and beyond on mobile, tablet, or desktop. No download.',
    keywords: ['2048 online free', 'play 2048 no download', 'number merge puzzle', 'sliding tile math game', '2048 unblocked', 'brain teaser puzzle'],
  },
  'breakout': {
    title: 'Breakout Online — Free Retro Brick Breaker Game | DevKitra',
    description: 'Play Breakout free online. Smash colorful brick walls with paddle deflection, multiball, and power-ups directly in your browser. Zero downloads.',
    keywords: ['breakout online free', 'brick breaker game', 'atari breakout browser', 'paddle ball arcade game', 'smash bricks online', 'retro arcade classic'],
  },
  'tower-stack': {
    title: 'Tower Stack Online — Free Precision Stacking Game | DevKitra',
    description: 'Play Tower Stack online free. Time every drop to stack sliding slabs sky-high with crisp slice physics on desktop and mobile. Instant play.',
    keywords: ['tower stack online', 'stack blocks timing game', 'one tap tower builder', 'casual stacking game free', 'precision timing browser game'],
  },
  'neon-pong': {
    title: 'Table Tennis (Pong AI) — Free Arcade Sports Game | DevKitra',
    description: 'Play Table Tennis (Pong AI) free online. Rally against smart AI opponents with curve-spin shots and 60 FPS neon paddle physics in your browser.',
    keywords: ['pong game online', 'table tennis ai browser', 'free ping pong game', 'retro paddle tennis', '2d sports arcade game', 'classic pong no download'],
  },
  'cyber-flap': {
    title: 'Flappy Flight — Free Online Arcade Reflex Game | DevKitra',
    description: 'Play Flappy Flight free in your browser. Tap to dodge neon pipes with smooth 60 FPS flight physics and local high score tracking. No install.',
    keywords: ['flappy flight', 'flappy bird style game online', 'tap to fly browser game', 'endless pipe dodger', 'free reflex arcade game', 'one button flyer'],
  },
  'memory-match': {
    title: 'Memory Match — Free Brain Card Matching Game Online | DevKitra',
    description: 'Play Memory Match free online. Flip cards, train your visual recall, and clear pairs in the fewest moves possible on phone, tablet, or laptop.',
    keywords: ['memory match online', 'card matching game free', 'concentration brain game', 'memory training browser', 'flip cards puzzle', 'casual card game'],
  },
  'reaction-test': {
    title: 'Reaction Benchmark — Free Millisecond Speed Test | DevKitra',
    description: 'Test your reaction time in milliseconds free online. Measure your click and tap reflex speed, compare percentiles, and beat your fastest score.',
    keywords: ['reaction time test', 'human benchmark reaction', 'millisecond reflex test', 'click speed test online', 'gamer reflex benchmark', 'reaction timer free'],
  },
  'starlight-golf': {
    title: 'Starlight Golf — Free Online 6-Hole Mini-Golf | DevKitra',
    description: 'Play Starlight Golf free online. Aim slingshot putts, bank off bumpers, dodge water hazards, and sink 6 handcrafted holes under par.',
    keywords: ['starlight golf', 'mini golf game online', '2d physics golf free', 'slingshot putt browser game', '6 hole mini golf', 'casual sports game'],
  },
  'runeforge': {
    title: 'RUNEFORGE — Free Crystal Light Beam Puzzle | DevKitra',
    description: 'Play RUNEFORGE free online. Rotate mirrors and splitters to guide golden sunbeams across 8 ancient temple puzzle chambers.',
    keywords: ['runeforge', 'crystal laser mirror puzzle', 'light beam logic game', 'temple mirror puzzle online', 'reflection puzzle browser', 'brain teaser game'],
  },
  'siegeworks': {
    title: 'SIEGEWORKS — Free Physics Castle Demolition Game | DevKitra',
    description: 'Play SIEGEWORKS free online. Aim your catapult sling to fire Boulders, Fireballs & Split-Shots and topple 6 Goblin fortresses.',
    keywords: ['siegeworks', 'catapult castle demolition', 'trebuchet physics game', 'angry birds style browser game', 'goblin fortress strategy', 'destruction puzzle free'],
  },
};

export const STATIC_PAGES_META = {
  '/': {
    title: 'DevKitra — Free Online Games | Play Instant Browser Games No Download',
    description: 'Play 18 free instant browser games online on DevKitra. Enjoy original arcade, puzzle, racing, sports, and action games with zero downloads and no accounts.',
    keywords: [...BASE_SITE_KEYWORDS, 'arcade games online', 'puzzle games online', 'retro browser games', 'casual web games'],
  },
  '/explore': {
    title: `All 18 Free Online Games | Play in Browser | ${SITE_SHORT}`,
    description: 'Explore the complete library of 18 free online browser games on DevKitra. Play instant arcade, puzzle, sports, classic, and reflex titles.',
    keywords: [...BASE_SITE_KEYWORDS, 'all browser games', 'game catalogue', 'free html5 game library'],
  },
  '/about': {
    title: 'About DevKitra — Free Instant Online Games & Arcade Platform',
    description: 'Discover DevKitra: The free instant browser gaming platform. Play 18 original arcade, puzzle, reflex, and retro games with zero downloads and no paywalls.',
    keywords: [...BASE_SITE_KEYWORDS, 'about devkitra', 'safe kids browser games', 'html5 canvas games'],
  },
  '/privacy': {
    title: `Privacy Policy | ${SITE_NAME}`,
    description: 'Learn how DevKitra Gaming respects player privacy, local storage score saving, data safety, and third-party advertising transparency.',
    keywords: ['devkitra privacy policy', 'local storage gaming privacy'],
  },
  '/terms': {
    title: `Terms of Service | ${SITE_NAME}`,
    description: 'Terms of service and usage guidelines for playing free browser games on DevKitra.',
    keywords: ['devkitra terms of service', 'free browser game license'],
  },
  '/contact': {
    title: `Contact & Feedback | ${SITE_NAME}`,
    description: 'Send feedback, game suggestions, and bug reports to DevKitra Gaming.',
    keywords: ['contact devkitra', 'game bug report', 'submit html5 game'],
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
  let imageUrl = `${cleanOrigin}/og-devkitra.png`;

  let keywords = [];

  if (route.page === 'game' && gameByRoute(route.path)) {
    const g = gameByRoute(route.path);
    const primaryGenre = genre(g.genres[0])?.label || 'Arcade';
    const override = GAME_META_OVERRIDES[g.id];
    page = override || {
      title: `Play ${g.title} Free Online — ${primaryGenre} Game | ${SITE_SHORT}`,
      description: clampDescription(`Play ${g.title} free online in your browser. ${g.description} Instant play with zero downloads.`),
    };
    keywords = [
      ...(override?.keywords || []),
      ...g.tags,
      ...g.genres.map((s) => `${genre(s)?.label || s} game online`.toLowerCase()),
      `${g.title.toLowerCase()} free online`,
      'no download browser game',
    ];
    imageUrl = `${cleanOrigin}/games/${g.id}/og.png`;
  } else if (route.page === 'genre' && genre(route.slug)) {
    const g = genre(route.slug);
    page = {
      title: `Free ${g.label} Games Online | Play Instant in Browser | ${SITE_SHORT}`,
      description: clampDescription(`Play free ${g.label.toLowerCase()} games online in your browser on DevKitra. ${g.description} Instant play, no install required.`),
    };
    keywords = [
      `free ${g.label.toLowerCase()} games online`,
      `${g.label.toLowerCase()} browser games`,
      ...BASE_SITE_KEYWORDS,
    ];
  } else if (STATIC_PAGES_META[route.path]) {
    page = STATIC_PAGES_META[route.path];
    keywords = page.keywords || BASE_SITE_KEYWORDS;
  } else {
    page = { title: `Page Not Found | ${SITE_NAME}`, description: 'That page does not exist.' };
    robots = 'noindex, nofollow';
  }

  const uniqueKeywords = [...new Set(keywords)].join(', ');
  const canonicalUrl = new URL(route.path || '/', `${cleanOrigin}/`).href;
  const schemaGraph = buildSchemaGraph(route, page, canonicalUrl, imageUrl, cleanOrigin, uniqueKeywords);

  return {
    title: page.title,
    description: page.description,
    keywords: uniqueKeywords,
    canonicalUrl,
    imageUrl,
    robots,
    schemaGraph,
  };
}

function buildSchemaGraph(route, page, canonicalUrl, imageUrl, origin, keywordsStr = '') {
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
          'keywords': keywordsStr,
          'inLanguage': 'en',
          'operatingSystem': 'Any',
          'applicationCategory': 'Game',
          'playMode': 'SinglePlayer',
          'gamePlatform': ['Web browser', 'Mobile', 'Tablet', 'Desktop'],
          'datePublished': g.added || '2026-10-01',
          'genre': g.genres.map((s) => genre(s)?.label).filter(Boolean),
          'publisher': { '@id': `${origin}/#organization` },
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

  if (route.page === 'home' || route.page === 'explore') {
    const games = publishedGames();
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
        {
          '@type': 'ItemList',
          '@id': `${canonicalUrl}#gamelist`,
          'name': 'DevKitra Free Online Browser Games',
          'numberOfItems': games.length,
          'itemListElement': games.map((g, idx) => ({
            '@type': 'ListItem',
            'position': idx + 1,
            'name': g.title,
            'url': `${origin}${g.route}`,
            'image': `${origin}/games/${g.id}/og.png`,
          })),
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
