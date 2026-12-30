import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import config from '../config.js';

await mkdir('out/.well-known', { recursive: true });
await writeFile('out/.nojekyll', '');
await import('./appleAppSiteAssociation.js');
assert.equal((await readFile('out/CNAME', 'utf8')).trim(), config.domainName);

const routes = JSON.parse(await readFile('.kamaal/routing.json', 'utf8'));
for (const path of ['', '/contact', '/privacyterms', '/projects', '/til', '/cheat-sheet']) {
  await access(`out${path}/index.html`);
}
for (const { routesPath, draft } of Object.values(routes).flat()) {
  if (!routesPath) continue;
  const file = `out${routesPath}/index.html`;
  if (draft) await assert.rejects(access(file), { code: 'ENOENT' });
  else await access(file);
}
