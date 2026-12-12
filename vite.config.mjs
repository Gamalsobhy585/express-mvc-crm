import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tailwindcss()],
  publicDir: false,
  build: {
    outDir: 'public/build',
    emptyOutDir: true,
    rollupOptions: {
      input: 'src/client/main.js',
      // Fixed names so the views can link to them directly
      output: { entryFileNames: 'app.js', assetFileNames: 'app.[ext]' },
    },
  },
});
