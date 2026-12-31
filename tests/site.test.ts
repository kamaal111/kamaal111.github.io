import fs from 'node:fs';

import axe from 'axe-core';
import { JSDOM } from 'jsdom';
import { expect, test } from 'vitest';

test.each(['/', '/contact/', '/privacyterms/'])('%s is static and accessible', async route => {
  const { window } = new JSDOM(fs.readFileSync(`dist${route}index.html`, 'utf8'));

  try {
    const { document } = window;
    expect(document.querySelectorAll('main h1')).toHaveLength(1);
    expect(document.querySelector('link[rel=canonical]')?.getAttribute('href')).toBe('https://kamaal.io' + route);
    expect(document.querySelector('script')).toBeNull();
    expect(document.querySelector('a')?.hash).toBe('#main');
    document.querySelector('main')?.focus();
    expect(document.activeElement?.id).toBe('main');
    const { violations } = await axe.run(document.documentElement, { rules: { 'color-contrast': { enabled: false } } });
    expect(violations.map(rule => rule.id)).toEqual([]);
  } finally {
    window.close();
  }
});

test('Pages includes the custom domain and Apple universal links', () => {
  expect(fs.readFileSync('dist/CNAME', 'utf8').trim()).toBe('kamaal.io');
  expect(fs.existsSync('dist/.nojekyll')).toBe(true);
  expect(JSON.parse(fs.readFileSync('dist/.well-known/apple-app-site-association', 'utf8'))).toMatchObject({
    applinks: {
      details: [
        {
          appID: 'DXUKH9VF73.io.kamaal.ColorPicker',
          components: [
            { '/': '/', exclude: true },
            { '/': '/colorselector/*', exclude: false },
          ],
        },
      ],
    },
  });
});

test.each(['archive', 'cheat-sheet', 'content', 'cheat-sheets'])('excludes %s', path => {
  expect(fs.existsSync('dist/' + path)).toBe(false);
});

test('external links open in a new tab', () => {
  const page = JSDOM.fragment(fs.readFileSync('dist/index.html', 'utf8'));
  const links = page.querySelectorAll<HTMLAnchorElement>('a[href^="https://"]');
  expect(links.length).toBeGreaterThan(0);

  for (const link of links) {
    expect(link.target).toBe('_blank');
    expect([...link.relList]).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
  }
});
