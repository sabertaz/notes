/**
 * Flatten prerendered files for GitHub Pages project-site deployments and
 * ship `vercel.json` with the artifact.
 *
 * When `basename` is `/notes/`, React Router writes prerendered pages under
 * `build/client/notes/` while assets stay at `build/client/assets`. GitHub
 * Pages serves the repository root below `/notes/`, so moving the nested
 * files to the client root keeps every URL and asset path valid.
 */

import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import ci from 'ci-info'

const clientDir = path.resolve(process.cwd(), 'build/client')

if (ci.GITHUB_ACTIONS) {
  const baseDir = path.join(clientDir, 'notes')

  if (fs.existsSync(baseDir)) {
    // The SPA fallback is written to the client root; keep it as the Pages
    // 404 page before the prerendered home page replaces `index.html`.
    const fallback = path.join(clientDir, 'index.html')
    if (fs.existsSync(fallback)) {
      fs.copyFileSync(fallback, path.join(clientDir, '404.html'))
    }

    for (const entry of fs.readdirSync(baseDir)) {
      const src = path.join(baseDir, entry)
      const dest = path.join(clientDir, entry)
      fs.rmSync(dest, { recursive: true, force: true })
      fs.cpSync(src, dest, { recursive: true, force: true })
    }
    fs.rmSync(baseDir, { recursive: true, force: true })
  }
}

// Vercel reads `vercel.json` from the deployed branch root, so ship it in the
// GitHub Pages artifact to keep previews disabled on the `gh-pages` branch.
fs.copyFileSync(
  path.resolve(process.cwd(), 'vercel.json'),
  path.join(clientDir, 'vercel.json'),
)
