import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { answersApi } from './questions/store.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), answersApi()],
  // Saving an answer must not reload the page the client is filling in.
  server: { watch: { ignored: ['**/questions/answers.json*'] } },
})
