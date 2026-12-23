// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site.ts';

// https://astro.build/config
export default defineConfig({
  site: site.url,
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'pl',
        locales: { pl: 'pl-PL', en: 'en' },
      },
      // Strony polityki leżą poza folderami językowymi, więc hreflang dopisujemy ręcznie
      serialize(item) {
        const plPrivacy = new URL('/polityka-prywatnosci/', site.url).href;
        const enPrivacy = new URL('/en/privacy-policy/', site.url).href;
        if (item.url === plPrivacy || item.url === enPrivacy) {
          item.links = [
            { url: plPrivacy, lang: 'pl-PL' },
            { url: enPrivacy, lang: 'en' },
          ];
        }
        return item;
      },
    }),
  ],
});
