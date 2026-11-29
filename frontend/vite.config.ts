import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// One HTML entry per service page in tjanster/<slug>/index.html.
const serviceEntries = Object.fromEntries(
  readdirSync(resolve(import.meta.dirname, 'tjanster')).map((slug) => [
    `tjanster-${slug}`,
    resolve(import.meta.dirname, 'tjanster', slug, 'index.html'),
  ]),
)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        integritetspolicy: resolve(import.meta.dirname, 'integritetspolicy/index.html'),
        ...serviceEntries,
      },
    },
  },
})
