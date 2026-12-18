import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://daandrea.utaliana.sk',
  i18n: {
    defaultLocale: 'sk',
    locales: ['sk', 'en', 'it'],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
