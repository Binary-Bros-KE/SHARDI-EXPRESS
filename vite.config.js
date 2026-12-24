import {defineConfig} from 'vite';
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {resolve} from 'node:path';

const root = import.meta.dirname;
// every folder with an index.html is a page
const pages = readdirSync(root, {withFileTypes: true})
  .filter(d => d.isDirectory() && !['node_modules', 'dist', 'src', 'public'].includes(d.name) && existsSync(resolve(root, d.name, 'index.html')))
  .map(d => resolve(root, d.name, 'index.html'));

// <!-- include:header --> pulls in src/partials/header.html
const partials = {
  name: 'partials',
  transformIndexHtml: {
    order: 'pre',
    handler: html => html.replace(/<!-- include:([\w-]+) -->/g, (_, n) => readFileSync(resolve(root, 'src/partials', n + '.html'), 'utf8')),
  },
  handleHotUpdate({file, server}) { if (file.includes('/src/partials/')) server.ws.send({type: 'full-reload'}); },
};

export default defineConfig({
  appType: 'mpa',
  plugins: [partials],
  build: {target: 'es2022', chunkSizeWarningLimit: 800, rollupOptions: {input: [resolve(root, 'index.html'), ...pages]}},
});
