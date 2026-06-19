import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import netlify from '@astrojs/netlify';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
//
// `output: 'static'` keeps the marketing pages fully pre-rendered (fast + cheap),
// while the Keystatic integration injects its own on-demand routes
// (/keystatic and /api/keystatic) which need a server adapter.
// The Netlify adapter works for both `astro dev` locally and Netlify deploys.
export default defineConfig({
  output: 'static',
  adapter: netlify(),
  integrations: [react(), keystatic()],
  vite: {
    plugins: [tailwindcss()],
  },
});
