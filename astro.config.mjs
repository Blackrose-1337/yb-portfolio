// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: https://blackrose-1337.github.io/yb-portfolio/
// Wird das Repo in "Blackrose-1337.github.io" umbenannt, base auf '/' setzen.
export default defineConfig({
  site: 'https://blackrose-1337.github.io',
  base: '/yb-portfolio',
});
