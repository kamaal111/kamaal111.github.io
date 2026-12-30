import createMDX from '@next/mdx';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import remarkFrontmatter from 'remark-frontmatter';
import rehypeHighlight from 'rehype-highlight';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  exportPathMap,
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
};

async function exportPathMap(_defaultPathMap) {
  const extraRoutes = await fs.promises.readFile('.kamaal/routing.json');
  const parsedExtraRoutes = Object.values(JSON.parse(extraRoutes))
    .flat(1)
    .reduce((acc, { routesPath, page, draft }) => {
      const isDraft = process.env.NODE_ENV !== 'development' && draft;
      if (routesPath == null || isDraft) return acc;
      return { ...acc, [routesPath]: { page } };
    }, {});

  const routes = {
    '/': { page: '/' },
    '/projects': { page: '/projects' },
    '/til': { page: '/til' },
    '/cheat-sheet': { page: '/cheat-sheet' },
    '/privacyterms': { page: '/privacyterms' },
    '/contact': { page: '/contact' },
    ...parsedExtraRoutes,
  };

  return routes;
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [remarkFrontmatter],
    rehypePlugins: [rehypeHighlight],
  },
});

export default withMDX(nextConfig);
