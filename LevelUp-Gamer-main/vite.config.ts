// vite.config.ts (COMPLETO Y TERMINADO)

// 1. CAMBIA ESTA LÍNEA
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 2. AHORA 'test' ES UNA PROPIEDAD VÁLIDA
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts', 
  },
})