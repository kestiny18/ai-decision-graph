import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aidecisiongraph.com',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
});
