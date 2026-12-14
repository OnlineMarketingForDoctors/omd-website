// @ts-check
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://onlinemarketingfordoctors.com',
  // Keep the same URL shape as the WordPress site (trailing slashes) so existing links and SEO carry over.
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: {
    // Content images come from Sanity's CDN and are optimised at build time.
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  integrations: [
    sanity({
      projectId: 'lw6lmh7o',
      dataset: 'production',
      apiVersion: '2025-02-19',
      // Build-time reads of published content; the CDN can lag a few seconds after publishing.
      useCdn: false,
      // Sanity Studio, embedded in the site: /studio/
      studioBasePath: '/studio',
    }),
    react(),
  ],
});
