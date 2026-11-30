// @ts-check
import { defineConfig } from 'astro/config';

// Set `site` to the final URL once there is one (enables absolute hreflang / Open Graph URLs).
export default defineConfig({
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
});
