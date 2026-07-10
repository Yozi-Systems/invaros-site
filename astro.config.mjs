import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://invaros.yozi.systems',
  output: 'static',
  build: {
    format: 'directory'
  }
});
