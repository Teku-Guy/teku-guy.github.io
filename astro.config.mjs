// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/postcss';

export default defineConfig({
  site: 'https://teku-guy.github.io',
  base: '/',
  integrations: [
    react(),
  ],
  output: 'static',
  image: {
    // Remote hosts whose images Astro may fetch and optimize at build time
    domains: ['raw.githubusercontent.com'],
  },
  vite: {
    css: {
      postcss: {
        plugins: [tailwindcss()],
      },
    },
    ssr: {
      noExternal: ['lucide-react'],
    },
  },
});