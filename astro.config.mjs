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
    {
      provider: fontProviders.fontsource(),
      name: 'Rozha One',
      cssVariable: '--font-rozha-one',
      // No generated fallbacks: the variable must hold only the hashed family so Bricolage can follow it in the stack.
      fallbacks: [],
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],

  // Shiki would inject inline hex colors, breaking the six-token color rule.
  markdown: { syntaxHighlight: false },

  integrations: [mdx(), react(), sitemap()]
});