import { defineConfig } from 'vite'

// Allow Cloudflare quick-tunnel hosts (*.trycloudflare.com) to reach the dev
// server when presenting remotely. Without this, Vite returns 403 for any Host
// header it doesn't recognise (DNS-rebinding protection).
export default defineConfig({
  server: {
    allowedHosts: ['.trycloudflare.com'],
  },
})
