import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@components': path.resolve(import.meta.dirname, './src/components'),
      '@hooks': path.resolve(import.meta.dirname, './src/hooks'),
      '@utils': path.resolve(import.meta.dirname, './src/utils'),
      '@data': path.resolve(import.meta.dirname, './src/data'),
      '@styles': path.resolve(import.meta.dirname, './src/styles'),
      '@assets': path.resolve(import.meta.dirname, './src/assets'),
    },
  },
  build: {
    target: 'esnext',
    minify: 'esbuild',
    cssCodeSplit: true,
    codeSplitting: {
      groups: [
        {
          name: 'three-vendor',
          test: /[\\/]node_modules[\\/].*three/,
        },
        {
          name: 'animation-vendor',
          test: /[\\/]node_modules[\\/].*(gsap|framer-motion|lenis)/,
        },
        {
          name: 'ui-vendor',
          test: /[\\/]node_modules[\\/].*(clsx|tailwind-merge)/,
        },
      ],
    },
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei', 'gsap', 'framer-motion', 'lenis'],
  },
  server: {
    host: true,
    port: 3000,
    open: false,
  },
})
