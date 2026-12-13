import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración mínima: el sitio es 100 % estático y se publica en Netlify.
export default defineConfig({
  plugins: [react()],
})
