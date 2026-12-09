import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // Statická zostava (bez servera) používa relatívne cesty – funguje z Netlify Drop aj GitHub Pages.
  base: mode === 'static' ? './' : '/',
  build: mode === 'static' ? { outDir: 'dist-static' } : undefined,
  server: { proxy: { '/api': 'http://localhost:3001' } },
}));
