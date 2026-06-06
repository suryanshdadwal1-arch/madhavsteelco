# Home Image Switch Report

## Files changed

- `app/page.tsx`
- `app/globals.css`
- `public/assets/home/hero-left-bg.png`
- `public/assets/home/hero-right-bg.png`
- `public/assets/home/proof-card-bg.png`
- `public/assets/home/about-factory.png`
- `public/assets/home/epc-section.png`
- `public/assets/home/factory-video-poster.png`
- `public/assets/home/sector-rail.png`
- `public/assets/home/sector-telecom.png`
- `public/assets/home/sector-solar.png`
- `references/manual-polish/home-image-switch-report.md`

## Assets found

Source folder: `G:\madhav steelco\madhav assests`

- `Gemini_Generated_Image_ywc8yyywc8yyywc8.png` - hero left dark tower image
- `img hero right.png` - hero right bright tower/sky image
- `Gemini_Generated_Image_4l0rr4l0rr4l0rr4.png` - proof-card background image
- `Gemini_Generated_Image_471qbk471qbk471q.png` - factory/about capability visual
- `Gemini_Generated_Image_vxfiz1vxfiz1vxfi.png` - tower/transmission visual used for EPC and power sector
- `Gemini_Generated_Image_wg8qx2wg8qx2wg8q.png` - factory aerial/video poster visual
- `Gemini_Generated_Image_6cl0nf6cl0nf6cl0.png` - rail/metro visual
- `Gemini_Generated_Image_76ccnt76ccnt76cc.png` - telecom/infrastructure visual
- `Gemini_Generated_Image_wvdobewvdobewvdo.png` - solar visual
- `Gemini_Generated_Image_sxjdkcsxjdkcsxjd.png` - factory interior visual, not connected because no clear current Home slot required it
- `Gemini_Generated_Image_sxjdkcsxjdkcsxjd (1).png` - duplicate/variant factory interior visual, not connected
- `madhav logo.png` - existing logo source

## Assets copied

- `hero-left-bg.png`
- `hero-right-bg.png`
- `proof-card-bg.png`
- `about-factory.png`
- `epc-section.png`
- `factory-video-poster.png`
- `sector-rail.png`
- `sector-telecom.png`
- `sector-solar.png`

## Assets connected

- Home hero left image: `hero-left-bg.png`
- Home hero right image: `hero-right-bg.png`
- 20+ proof-card background: `proof-card-bg.png`
- About/factory capability image: `about-factory.png`
- Sectors: power/transmission, rail, telecom, solar connected to local assets
- EPC section image: `epc-section.png`
- Factory/video poster: `factory-video-poster.png`

## Image settings

- Hero left: `object-fit: cover`, `object-position: center center`, dark navy overlay retained for readability
- Hero right: `object-fit: cover`, `object-position: center right`, yellow divider retained
- Proof card: background image applied inside the card only with right-side placement and faded opacity
- Other Home image slots: existing box dimensions retained, `object-fit: cover` retained

## Missing assets / placeholders

- No verified new client logos were connected; existing text logo placeholders remain to avoid fake client logos.
- No exact new Road Safety & Highways asset was identified in the provided source folder; the existing local clean power-line visual remains in that slot.
- No What We Do card image slots exist in the current Home implementation, so no card images were added.

## Build status

- `npm run build` passed.

## Screenshot paths

- `references/manual-polish/home-image-switch-desktop.png`
- `references/manual-polish/home-image-switch-mobile.png`

## Remaining visual differences

- Some Home lower-section visuals are best-match local assets rather than exact final photography.
- Client logos remain controlled placeholders until verified logo assets are provided.
- Road Safety & Highways still needs a specific matching asset if a final image is required.
