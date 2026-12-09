import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false, // no exponer el código fuente en producción
    target: 'es2019', // compatibilidad con navegadores/dispositivos antiguos
  },
})
