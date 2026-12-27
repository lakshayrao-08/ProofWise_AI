import os from 'node:os'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Store Vite's dep-optimization cache outside OneDrive to avoid Windows EPERM locks
  cacheDir: path.join(os.tmpdir(), 'proofwise-ai-vite-cache'),
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'lucide-react',
      'recharts',
      '@supabase/supabase-js',
      'three',
      '@react-three/fiber',
    ],
  },
  server: {
    port: 5173,
  },
})
