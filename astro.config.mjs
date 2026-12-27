import { defineConfig } from 'astro/config';
import { tiedot } from './src/tiedot.ts';

export default defineConfig({
  site: tiedot.verkkoOsoite ?? undefined,
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
