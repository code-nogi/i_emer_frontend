import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

// https://vite.dev/config/
// A build al-útvonal alá kerül (cPanel/Passenger base path, pl. /i_emer),
// hogy az asset-ek abszolút útjai a prefixet is tartalmazzák. A dev szerver
// marad a gyökéren. Env-ből felülírható: BASE_PATH=/valami
export default defineConfig(({ command }) => {
  const basePath = (process.env.BASE_PATH || '/i_emer').replace(/\/+$/, '')
  return {
    base: command === 'build' ? `${basePath}/` : '/',
    plugins: [devtools(), react()],
  }
})
