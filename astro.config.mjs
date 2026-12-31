import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hmo.example.com',
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets' },
});
