import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** The browser may only load the app's own files, so an injected script or tracker is blocked. */
const CONTENT_SECURITY_POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

/** Build only: the dev server relies on inline scripts, which this policy forbids. */
const contentSecurityPolicy: Plugin = {
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_SECURITY_POLICY },
      injectTo: 'head-prepend',
    },
  ],
}

// https://vite.dev/config/
export default defineConfig({
  // Relative links, so the build works in a subfolder such as github.io/LiftUp/.
  base: './',
  plugins: [react(), contentSecurityPolicy],
})
