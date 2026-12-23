// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

// https://astro.build/config
// https://docs.astro.build/en/tutorial/5-astro-api/4/
export default defineConfig({
  site: 'https://lela.codes',
  integrations: [vue()]
});