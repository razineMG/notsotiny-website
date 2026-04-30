import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` makes the build use relative URLs for JS/CSS/assets so the
// same `dist/` folder works whether you deploy to:
//   - https://<user>.github.io/                (user/org root site)
//   - https://<user>.github.io/<repo>/         (project page)
//   - https://notsotiny.example.com/           (custom domain)
//
// If you ever need an absolute base path, set the env var
// `VITE_BASE=/notsotiny/` before `npm run build`.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || './',
});
