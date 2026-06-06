# Home Proof Card Proportion Fix Report

Date: 2026-06-06

## Files Changed

* `app/globals.css`
* `references/manual-polish/home-proofcard-proportion-fix-report.md`

## Old Card Size

```css
.home-stat-card--years {
  width: 246px;
  min-height: 228px;
  padding: 37px 32px 28px;
}
```

## New Card Size

```css
.home-stat-card--years {
  width: 236px;
  min-height: 204px;
  padding: 30px 30px 22px;
}
```

Mobile width changed from:

```css
width: 221px;
```

to:

```css
width: 214px;
```

## Alignment Preservation

* X-axis alignment was not changed.
* Y-axis alignment was not changed.
* The positioning wrapper remains:

```css
.home-stat-card-anchor--years {
  left: 48.5%;
  bottom: -126px;
  transform: translateX(-50%);
}
```

## Proportion Change

* Width reduced by about 4%.
* Min-height reduced by about 10.5%.
* Top and bottom padding were reduced to make the card less tall and more compact.
* Internal layout remains intact: icon, `20+`, label, arrow, and yellow bottom accent line are still visible.

## Build Status

* `npm run build`: passed.

## Screenshot Paths

* `references/manual-polish/home-proofcard-proportion-fix.png`
* `references/manual-polish/home-proofcard-proportion-fix-mobile.png`

## Remaining Visual Differences

* The card is now more compact and closer to a square proportion.
* Exact reference matching may still vary slightly by viewport and hero image crop.
* No Home copy, header/nav, hero image, other Home section, or non-Home page changes were made.
