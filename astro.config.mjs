import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://salamabdus.com',
  trailingSlash: 'always',
  prefetch: { defaultStrategy: 'hover', prefetchAll: true },
  build: { inlineStylesheets: 'always' },
  integrations: [react(), sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', bn: 'bn' } } })],
});
