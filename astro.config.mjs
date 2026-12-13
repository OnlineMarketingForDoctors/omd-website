// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://onlinemarketingfordoctors.com',
  // Keep the same URL shape as the WordPress site (trailing slashes) so existing links and SEO carry over.
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
});
