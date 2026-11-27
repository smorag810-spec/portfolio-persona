import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Dirección donde vivirá la web en GitHub Pages:
  // https://smorag810-spec.github.io/portfolio-persona/
  base: '/portfolio-persona/',
})