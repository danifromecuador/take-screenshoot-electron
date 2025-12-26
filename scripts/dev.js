import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

setTimeout(() => {
  const electron = spawn('electron', ['.'], {
    cwd: path.join(__dirname, '..'),
    stdio: 'inherit'
  })
}, 2000)
