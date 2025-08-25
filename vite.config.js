import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { crx } from '@crxjs/vite-plugin'
import manifest from './manifest.json'

export default defineConfig({
  esbuild: {
    loader: 'jsx',
  },
  // build: {
  //   rollupOptions: {
  //     input: {
  //       popup: './index.html',
  //       contentScript: 'src/Content.jsx',
  //     },
  //   },
  // },
  plugins: [
    react(),
    crx({ manifest }),
    tailwindcss(),
  ],
})
