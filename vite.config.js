import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const page = name => fileURLToPath(new URL(`./${name}.html`, import.meta.url));

export default defineConfig({
  plugins: [react(), {
    name: 'nonblocking-app-styles',
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        if (!context.bundle) return html;
        // Paint the inline skeleton while the production stylesheet downloads.
        return html.replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g, tag =>
          tag.replace('rel="stylesheet"', 'rel="stylesheet" media="print" data-app-styles onload="this.media=\'all\'" onerror="this.dataset.failed=\'true\'"') + `<noscript>${tag}</noscript>`);
      },
    },
  }],
  server: { host: '127.0.0.1', port: 5173, strictPort: false },
  preview: { host: '127.0.0.1', port: 4173, strictPort: false },
  build: {
    rolldownOptions: {
      input: {
        index: page('index'), services: page('services'),
        work: page('work'), team: page('team'), contact: page('contact'),
      },
    },
  },
});
