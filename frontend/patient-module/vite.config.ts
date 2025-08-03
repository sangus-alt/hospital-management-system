import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'patient_module',
      filename: 'remoteEntry.js',
      exposes: {
        './PatientApp': './src/PatientApp.tsx'
      },
      shared: ['react', 'react-dom', 'react-router-dom']
    })
  ],
  server: {
    port: 3001
  },
  build: {
    outDir: 'dist'
  }
});