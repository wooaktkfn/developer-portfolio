import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';

const local = process.env.PORTFOLIO_REVIEW === '1';
const reviewUrl = new URL('http://127.0.0.1:4321');
const reviewBoundary = {
  name: 'portfolio-review-loopback',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const { host, origin } = req.headers;
      if (host !== reviewUrl.host || (origin && origin !== reviewUrl.origin) || req.headers['sec-fetch-site'] === 'cross-site') {
        res.writeHead(403).end();
        return;
      }
      next();
    });
  },
};

export default defineConfig({
  site: local ? reviewUrl.origin : 'https://wooaktkfn.github.io',
  base: local ? '/' : (process.env.PORTFOLIO_BASE ?? '/'),
  output: 'static',
  trailingSlash: 'always',
  server: { host: '127.0.0.1', port: 4321 },
  integrations: [sitemap({ filter: (url) => !url.endsWith('/404/') })],
  vite: local ? {
    plugins: [reviewBoundary],
    server: { cors: false, strictPort: true, fs: { allow: [fileURLToPath(new URL('.', import.meta.url))] } },
  } : {},
  devToolbar: { enabled: false },
});
