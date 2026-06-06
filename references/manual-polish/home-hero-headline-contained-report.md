# Home Hero Headline Containment Report

Date: 2026-06-06

## Files Changed

* `app/globals.css`
* `references/manual-polish/home-hero-headline-contained-report.md`

## Old Headline Size / Max Width

Earlier Home hero title sizing was affected by the global typography override:

```css
font-size: var(--text-hero-title);
```

with:

```css
--text-hero-title: clamp(34px, 3vw, 50px);
```

The Home hero copy block previously used:

```css
max-width: 650px;
```

This allowed the headline to push toward the hero split/right image area on desktop.

## New Headline Size / Max Width

Home-only containment rules were added:

```css
.home-hero__copy {
  max-width: min(560px, calc(48.5vw - 96px));
}

.home-hero__copy h1 {
  max-width: 100%;
  font-size: clamp(29px, 2.2vw, 34px);
  line-height: 1.06;
}
```

Responsive safeguards:

```css
@media (max-width: 980px) {
  .home-hero__copy {
    max-width: 620px;
  }
}

@media (max-width: 560px) {
  .home-hero__copy {
    max-width: 100%;
  }

  .home-hero__copy h1 {
    font-size: 30px;
  }
}
```

## Headline Containment Confirmation

* The headline remains inside the left hero panel.
* The word `TOWER` no longer crosses toward the yellow divider/right image area.
* The yellow divider remains unobstructed.
* Hero text remains left aligned.
* Hero body and CTA buttons remain aligned below the headline.
* The approved headline copy was not changed.

## Proof Card Confirmation

* Proof card position was not changed.
* Proof card size was not changed.
* Proof card wrapper and proportions remain from the previous approved manual polish step.

## Build Status

* `npm run build`: passed.

## Screenshot Paths

* `references/manual-polish/home-hero-headline-contained.png`
* `references/manual-polish/home-hero-headline-contained-mobile.png`

## Remaining Notes

* Desktop headline is slightly smaller than before to keep it safely inside the left image panel.
* No hero image, header/nav, logo, copy, About, CSR, ESG, People, or unrelated Home section changes were made.
