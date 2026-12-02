// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://shreyasj.com',
  vite: {
    plugins: [tailwindcss()]
  },

  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-bricolage',
      weights: [700],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Hanken Grotesk',
      cssVariable: '--font-hanken',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin'],
    },
    // Lab-only display candidates (/lab/). Files ship to dist, but only /lab/ names them in its CSS.
    {
      provider: fontProviders.fontsource(),
      name: 'Alfa Slab One',
      cssVariable: '--font-alfa-slab-one',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Rye',
      cssVariable: '--font-rye',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Rozha One',
      cssVariable: '--font-rozha-one',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Shrikhand',
      cssVariable: '--font-shrikhand',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],

  // Shiki would inject inline hex colors, breaking the six-token color rule.
  markdown: { syntaxHighlight: false },

  integrations: [mdx(), react(), sitemap({ filter: (page) => !new URL(page).pathname.startsWith('/lab') })]
});