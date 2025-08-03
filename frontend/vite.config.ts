import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'hospital_app',
      remotes: {
        patient_module: process.env.VITE_PATIENT_MODULE_URL || 'http://localhost:3001/assets/remoteEntry.js',
        consultation_module: process.env.VITE_CONSULTATION_MODULE_URL || 'http://localhost:3002/assets/remoteEntry.js',
        assurance_module: process.env.VITE_ASSURANCE_MODULE_URL || 'http://localhost:3003/assets/remoteEntry.js'
      },
      shared: ['react', 'react-dom', 'react-router-dom']
    })
  ],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: process.env.VITE_BACKEND_URL || 'http://localhost:8080',
        changeOrigin: true
      },
      '/patient-module': {
        target: process.env.VITE_PATIENT_MODULE_URL || 'http://localhost:3001',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/patient-module/, '')
      },
      '/consultation-module': {
        target: process.env.VITE_CONSULTATION_MODULE_URL || 'http://localhost:3002',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/consultation-module/, '')
      },
      '/assurance-module': {
        target: process.env.VITE_ASSURANCE_MODULE_URL || 'http://localhost:3003',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/assurance-module/, '')
      }
    }
  },
  build: {
    outDir: 'dist'
  }
});