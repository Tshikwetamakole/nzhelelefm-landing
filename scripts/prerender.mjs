import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const outputDirectory = resolve(process.cwd(), 'dist');
const siteOrigin = 'https://nzhelelefm.org.za';
const server = await createServer({
  configFile: resolve(process.cwd(), 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

try {
  const [{ default: App }, { staticPages }, { station }] = await Promise.all([
    server.ssrLoadModule('/src/App.tsx'),
    server.ssrLoadModule('/src/data/routes.ts'),
    server.ssrLoadModule('/src/data/station.ts'),
  ]);
  const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8');
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Production HTML template is missing the React root.');
  }

  function structuredDataFor(page) {
    const pageUrl = `${siteOrigin}${page.path}`;
    const organizationId = `${siteOrigin}/#organization`;
    const websiteId = `${siteOrigin}/#website`;
    const graph = [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: station.name,
        url: `${siteOrigin}/`,
        logo: `${siteOrigin}/images/nzhelele_fm_logo_2x.png`,
        sameAs: [station.facebookPageUrl],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: station.name,
        url: `${siteOrigin}/`,
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'WebPage',
        name: page.title,
        description: page.description,
        url: pageUrl,
        isPartOf: { '@id': websiteId },
        publisher: { '@id': organizationId },
      },
    ];

    if (page.path !== '/') {
      const segments = page.path.split('/').filter(Boolean);
      const breadcrumbs = [{ name: 'Home', path: '/' }];

      segments.forEach((segment, index) => {
        const path = `/${segments.slice(0, index + 1).join('/')}/`;
        const isLast = index === segments.length - 1;
        const name = isLast
          ? page.title.split(' | ')[0]
          : segment === 'presenters'
            ? 'Presenters'
            : segment === 'programmes'
              ? 'Programmes'
              : segment;
        breadcrumbs.push({ name, path });
      });

      const breadcrumbId = `${pageUrl}#breadcrumb`;
      graph[2].breadcrumb = { '@id': breadcrumbId };
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: breadcrumbs.map((breadcrumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: breadcrumb.name,
          item: `${siteOrigin}${breadcrumb.path}`,
        })),
      });
    }

    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
      .replaceAll('<', '\\u003c')
      .replaceAll('>', '\\u003e')
      .replaceAll('&', '\\u0026');
  }

  for (const page of staticPages) {
    const body = renderToString(React.createElement(App, { pathname: page.path }));
    const canonical = `${siteOrigin}${page.path}`;
    const html = template
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/,
        `<meta name="description" content="${escapeHtml(page.description)}" />`,
      )
      .replace(
        /<link\s+rel="canonical"[\s\S]*?\/>/,
        `<link rel="canonical" href="${canonical}" />`,
      )
      .replace(
        /<meta\s+property="og:title"[\s\S]*?\/>/,
        `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
      )
      .replace(
        /<meta\s+property="og:description"[\s\S]*?\/>/,
        `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
      )
      .replace(/<meta\s+property="og:url"[\s\S]*?\/>/, `<meta property="og:url" content="${canonical}" />`)
      .replace(
        /<meta\s+name="twitter:title"[\s\S]*?\/>/,
        `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
      )
      .replace(
        /<meta\s+name="twitter:description"[\s\S]*?\/>/,
        `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
      )
      .replace(
        '</head>',
        `    <script type="application/ld+json">${structuredDataFor(page)}</script>\n  </head>`,
      );

    const destination =
      page.path === '/'
        ? resolve(outputDirectory, 'index.html')
        : resolve(outputDirectory, `.${page.path}`, 'index.html');
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, html);
  }

  const page404 = {
    path: '/404.html',
    title: 'Page Not Found | Nzhelele FM 103.0 Community Radio',
    description: 'This page could not be found on Nzhelele FM 103.0 Community Radio.',
  };
  const notFoundBody = renderToString(React.createElement(App, { pathname: page404.path }));
  const notFoundHtml = template
    .replace('<div id="root"></div>', `<div id="root">${notFoundBody}</div>`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page404.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtml(page404.description)}" />`,
    )
    .replace(/<link\s+rel="canonical"[\s\S]*?\/>/, '')
    .replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>');
  await writeFile(resolve(outputDirectory, '404.html'), notFoundHtml);

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...staticPages.map((page) => `  <url><loc>${siteOrigin}${page.path}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap);
} finally {
  await server.close();
}
