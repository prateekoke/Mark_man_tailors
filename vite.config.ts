import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const googleVerificationPlugin = (): Plugin => ({
  name: 'inject-google-site-verification',
  transformIndexHtml(html) {
    const token = process.env.VITE_GOOGLE_SITE_VERIFICATION?.trim();
    if (!token) return html;
    return html.replace(
      '</head>',
      `    <meta name="google-site-verification" content="${token.replace(/"/g, '')}" />\n  </head>`
    );
  },
});

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), googleVerificationPlugin()],
});
