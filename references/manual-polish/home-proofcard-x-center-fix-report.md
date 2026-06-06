# Home Proof Card X-Center Fix Report

Date: 2026-06-06

## Files Changed

* `app/page.tsx`
* `app/globals.css`
* `references/manual-polish/home-proofcard-x-center-fix-report.md`

## Old X-Positioning

The proof card previously carried both absolute positioning and the reveal animation on the same element:

```css
.home-stat-card--years {
  left: 48.5%;
  bottom: -126px;
  transform: translateX(-50%);
}
```

Because `ScrollReveal` applies its own inline transform for animation, the centering transform could be overridden. This made the card behave visually like its left edge was near the split line.

## New X-Positioning

The positioning is now handled by a stable outer wrapper:

```css
.home-stat-card-anchor--years {
  left: 48.5%;
  bottom: -126px;
  transform: translateX(-50%);
}
```

The animated card sits inside that wrapper, so the split-line centering is preserved.

## Size Reduction Applied

Desktop proof card size changed from:

```css
width: 265px;
min-height: 245px;
padding: 40px 34px 30px;
```

to:

```css
width: 246px;
min-height: 228px;
padding: 37px 32px 28px;
```

This is approximately a 7% reduction while keeping the `20+`, label, arrow, and yellow bottom line intact.

## Vertical Position Confirmation

The desktop vertical placement was not changed in this pass:

```css
bottom: -126px;
```

Mobile still uses the existing lower mobile offset through the wrapper:

```css
bottom: -96px;
```

## Build Status

* `npm run build`: passed.

## Screenshot Paths

* `references/manual-polish/home-proofcard-x-center-fix.png`
* `references/manual-polish/home-proofcard-x-center-fix-mobile.png`

## Remaining Differences

* The card is now centered around the split line with a smaller footprint.
* Exact reference matching may still vary slightly by viewport and hero crop.
* No logo, header, nav, copy, image, other Home section, or non-Home page changes were made.
