# Home Proof Card Lower Alignment Report

Date: 2026-06-06

## Files Changed

* `app/globals.css`
* `references/manual-polish/home-proofcard-lower-align-report.md`

## Old Positioning

```css
.home-stat-card--years {
  left: 48.5%;
  bottom: -88px;
  transform: translateX(-50%);
}
```

## New Positioning

```css
.home-stat-card--years {
  left: 48.5%;
  bottom: -126px;
  transform: translateX(-50%);
}
```

## Horizontal Alignment Method

* The card remains anchored to the hero split coordinate at `left: 48.5%`.
* `transform: translateX(-50%)` keeps the card centered around that split line rather than attached to only the right image panel.
* No nav, logo, image, or content changes were made.

## Vertical Alignment Method

* The card is positioned relative to the Home hero section.
* The bottom offset changed from `-88px` to `-126px`, moving the card downward toward the hero/white-section transition.
* The card still overlaps the bottom of the hero and the beginning of the white section below.

## Build Status

* `npm run build`: passed.

## Screenshot Paths

* `references/manual-polish/home-proofcard-lower-align.png`
* `references/manual-polish/home-proofcard-lower-align-mobile.png`

## Remaining Visual Difference From Reference

* The proof card is now lower and split-centered, but exact pixel match can still vary with viewport width and current hero image crop.
* No full Home rebuild, image polish, typography change, or unrelated layout work was started.
