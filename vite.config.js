import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        crops: resolve(__dirname, 'crops.html'),
        fertilizers: resolve(__dirname, 'fertilizers.html'),
        livestock: resolve(__dirname, 'livestock.html'),
        calendar: resolve(__dirname, 'calendar.html'),
        blog: resolve(__dirname, 'blog.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
