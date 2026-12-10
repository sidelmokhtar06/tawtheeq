import { defineConfig } from 'vite';

// Absolute site URL for share previews (WhatsApp, X, Facebook need it).
// Netlify sets URL at build time; set VITE_SITE_URL yourself elsewhere.
process.env.VITE_SITE_URL ||= process.env.URL || 'http://localhost:4173';

export default defineConfig({});
