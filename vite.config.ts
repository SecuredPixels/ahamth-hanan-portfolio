import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use repo name as base for GitHub Pages deployment
// Update REPO_NAME if the GitHub repository name differs.
const REPO_NAME = 'ahamth-hanan-portfolio'

export default defineConfig({
  plugins: [react()],
  base: `/${REPO_NAME}/`,
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
