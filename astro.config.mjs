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