# Home Video Section Height Fix Report

- Files changed: `app/globals.css`
- Old height/min-height/padding issue found: `.home-video` used `min-height: 462px` while the image used `height: 100%`, allowing the natural image/media behavior to make the section excessively tall.
- New section height settings: desktop `height: clamp(360px, 42vw, 560px)` with `min-height: 0`; mobile `height: clamp(240px, 72vw, 360px)`; image remains `object-fit: cover` with `object-position: center center`.
- Build status: `npm run build` passed
- Issues: none
