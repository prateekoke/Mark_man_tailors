import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const headAnalyticsAndSeoPlugin = (): Plugin => ({
  name: 'inject-seo-and-ga4',
  transformIndexHtml(html) {
    let output = html;

    const verificationToken = process.env.VITE_GOOGLE_SITE_VERIFICATION?.trim();
    if (verificationToken) {
      output = output.replace(
        '</head>',
        `    <meta name="google-site-verification" content="${verificationToken.replace(/"/g, '')}" />\n  </head>`
      );
    }

    const gaId = process.env.VITE_GA_MEASUREMENT_ID?.trim().replace(/[^A-Za-z0-9-]/g, '');
    if (gaId && /^G-[A-Za-z0-9]+$/.test(gaId)) {
      output = output.replace(
        '</head>',
        [
          `    <link rel="preconnect" href="https://www.googletagmanager.com" />`,
          `    <script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>`,
          `    <script>`,
          `      window.dataLayer = window.dataLayer || [];`,
          `      function gtag(){dataLayer.push(arguments);}`,
          `      gtag('js', new Date());`,
          `      gtag('config', '${gaId}');`,
          `    </script>`,
          `  </head>`,
        ].join('\n')
      );
    }

    return output;
  },
});

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), headAnalyticsAndSeoPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['lenis'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
