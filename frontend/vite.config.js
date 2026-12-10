import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const apiProxyTarget = env.VITE_API_PROXY_TARGET || 'http://127.0.0.1:8000'

  return {
  base: '/',
  plugins: [
    tailwindcss(),
    {
      name: 'ilphotex-pwa-precache',
      generateBundle(_, bundle) {
        const assets = Object.keys(bundle)
          .filter((fileName) => fileName.startsWith('assets/') && /\.(?:css|js)$/.test(fileName))
          .map((fileName) => `/${fileName}`)
        this.emitFile({
          type: 'asset',
          fileName: 'pwa-precache.json',
          source: JSON.stringify(assets),
        })
      },
    },
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) return 'react-vendor'
          if (id.includes('node_modules/react-icons')) return 'ui-vendor'
          if (id.includes('node_modules/react-hook-form')) return 'form-vendor'
        },
      },
    },
    minify: 'oxc',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'react-hook-form'],
  },
  server: {
    port: 5173,
    open: true,
    proxy: {
      '/api': {
        target: apiProxyTarget,
        changeOrigin: true,
        secure: false,
      },
      '/uploads': {
        target: apiProxyTarget,
        changeOrigin: true,
        secure: false,
      },
    },
  },
  }
})
