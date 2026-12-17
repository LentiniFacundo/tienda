import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// La base es configurable:
//   - por CLI:  npx vite build --base=/tienda/   (GitHub Pages en usuario.github.io/tienda/)
//   - por env:  BASE_PATH=/tienda/ npm run build
// Por defecto usa rutas relativas ('./'), que funcionan en casi cualquier hosting estático.
export default defineConfig({
  base: process.env.BASE_PATH || './',
  plugins: [react()],
  server: { fs: { allow: ['..'] } }
})
