import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';

// Use '/' for a username.github.io repo, '/repo-name/' for a project repo.
const base = '/portfolio/';
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

export default defineConfig({
  base,
  plugins: [{
    name: 'portfolio-metadata',
    // Build-time only. Nothing here runs on the hosted site.
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const site = JSON.parse(readFileSync(new URL('./src/data/site.json', import.meta.url), 'utf8'));
        const meta = site.meta;
        const image = new URL(meta.image, meta.url).href;
        const tags = [
          `<title>${escapeHtml(meta.title)}</title>`,
          `<meta name="description" content="${escapeHtml(meta.description)}" />`,
          `<meta property="og:type" content="website" />`,
          `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
          `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
          `<meta property="og:url" content="${escapeHtml(meta.url)}" />`,
          `<meta property="og:image" content="${escapeHtml(image)}" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          `<link rel="canonical" href="${escapeHtml(meta.url)}" />`,
          `<link rel="icon" type="image/svg+xml" href="${escapeHtml(base + meta.favicon)}" />`
        ];
        return html.replace('<!-- SITE_METADATA -->', tags.join('\n    '))
          .replace('data-bs-theme="light"', `data-bs-theme="${site.defaultTheme === 'dark' ? 'dark' : 'light'}"`);
      }
    }
  }]
});
