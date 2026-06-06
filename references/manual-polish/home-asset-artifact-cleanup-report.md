# Home Asset Artifact Cleanup Report

- Files changed: `app/page.tsx`, `app/globals.css`
- Proof-card icon method used: inline SVG transmission tower icon; the PNG candidate had opaque white/background pixels, so it was not rendered.
- About illustration method used: hidden; both checked About illustration PNGs had opaque checkerboard-like pixels, so the decorative image was removed from rendering and a code comment was added.
- Build status: `npm run build` passed
- Remaining asset issues: a clean transparent About decorative illustration asset is still needed before that watermark can be restored.
