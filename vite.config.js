import { env } from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const DEFAULT_SITE_URL =
  'https://ais-pre-vrdv5ee4puxcp3zks2gwmb-146990748198.asia-east1.run.app'

const envSiteUrl = env.VITE_SITE_URL || env.URL || ''
const resolvedSiteUrl =
  /^https:\/\/(?!localhost\b)/.test(envSiteUrl)
    ? envSiteUrl.replace(/\/+$/, '')
    : DEFAULT_SITE_URL

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inject-canonical-og-url',
      transformIndexHtml(html) {
        if (resolvedSiteUrl === DEFAULT_SITE_URL) return html
        return html.replaceAll(DEFAULT_SITE_URL, resolvedSiteUrl)
      },
    },
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
})
