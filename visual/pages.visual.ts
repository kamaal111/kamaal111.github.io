import fs from 'node:fs';
import path from 'node:path';

import { expect, test } from '@playwright/test';

for (const file of fs.globSync('**/index.html', { cwd: 'dist' })) {
  const route = path.dirname(file);
  const name = route === '.' ? 'home' : route.replaceAll('/', '-');

  for (const width of [390, 1280]) {
    for (const colorScheme of ['light', 'dark'] as const) {
      const id = `${name}-${width}-${colorScheme}`;
      test(id, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.emulateMedia({ colorScheme });
        await page.route('https://kamaal.io/**', async routeHandler => {
          const pathname = new URL(routeHandler.request().url()).pathname;
          await routeHandler.fulfill({
            path: path.join('dist', pathname.endsWith('/') ? pathname + 'index.html' : pathname),
          });
        });
        await page.goto(new URL(file, 'https://kamaal.io/').href);
        await page.locator('footer, main > p:first-of-type').evaluateAll(elements => {
          for (const element of elements) {
            for (const node of element.childNodes) {
              if (node instanceof Text) {
                node.data = node.data
                  .replace(/© 2020–\d{4}/, '© 2020–2026')
                  .replace(/\d+\+ years of experience/, '7+ years of experience');
              }
            }
          }
        });
        await expect(page).toHaveScreenshot(`${id}.png`, { fullPage: true });
      });
    }
  }
}
