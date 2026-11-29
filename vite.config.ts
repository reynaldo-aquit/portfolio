import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const devIndexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reynaldo Dayondon Aquit</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    {
      name: 'github-pages-root-sync',
      transformIndexHtml: {
        order: 'pre',
        handler() {
          return devIndexHtml
        },
      },
      async closeBundle() {
        const fs = await (Function('return import("node:fs")')() as Promise<{
          existsSync: (p: string) => boolean
          copyFileSync: (src: string, dest: string) => void
          rmSync: (p: string, opts: { recursive?: boolean; force?: boolean }) => void
          cpSync: (src: string, dest: string, opts: { recursive?: boolean }) => void
        }>)
        for (const file of ['index.html', 'vite.svg', '.nojekyll']) {
          const srcFile = `dist/${file}`
          if (fs.existsSync(srcFile)) {
            fs.copyFileSync(srcFile, file)
          }
        }
        if (fs.existsSync('dist/assets')) {
          fs.rmSync('assets', { recursive: true, force: true })
          fs.cpSync('dist/assets', 'assets', { recursive: true })
        }
      },
    },
    react(),
    tailwindcss(),
  ],
  base: '/portfolio/',
})
