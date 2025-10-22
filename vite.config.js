import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ⚙️ Configuración del proyecto Vite
export default defineConfig({
  plugins: [react()],
  base: '/SGSSTAPP/', // 👈 Este nombre debe coincidir con el nombre de tu repo en GitHub
})
