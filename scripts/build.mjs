import { cpSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'out')

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

for (const item of ['index.html', '_next', 'images']) {
  cpSync(join(root, item), join(out, item), { recursive: true })
}

console.log('Static site copied to out/')
