import fs from 'node:fs';
import path from 'node:path';

import { parse } from '@astrojs/compiler';
import { expect, test } from 'vitest';

test.each(fs.globSync('src/pages/**/*.astro'))('%s uses the shared layout as its root', async file => {
  const { ast } = await parse(fs.readFileSync(file, 'utf8'));
  const layout = path.relative(path.dirname(file), 'src/Layout.astro').split(path.sep).join('/');
  const roots = ast.children.filter(node => node.type !== 'comment' && !(node.type === 'text' && !node.value.trim()));
  expect(roots).toMatchObject([
    { type: 'frontmatter', value: expect.stringContaining(`import Layout from '${layout}'`) },
    { type: 'component', name: 'Layout' },
  ]);
});
