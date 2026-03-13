import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Fix for some Node.js globals that might be used by Sui SDK
    global: 'globalThis',
  },
  resolve: {
    alias: {
      // Add any necessary aliases here if needed
    },
  },
})
