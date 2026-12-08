# Shipping raster provenance

Every raster this page serves, where it came from, and what was done to it.
No mark on this page was drawn, redrawn, traced or invented.

Source of all six: supplied by the client in `Rivaem Landing page/` during the
build. The originals in that folder are untouched; everything below is a
derived variant generated with sharp.

| Served file | Client original | Processing |
|---|---|---|
| `rivaem-wordmark-{136,272}.png` | Rivaem wordmark | trim, resize, png |
| `rivaem-{200,400}.avif` | Rivaem disc mark | trim, resize, avif. Also the favicon (`rivaem.avif`) |
| `drippr-{124,249}.avif` | Drippr | trim, resize, avif |
| `dripstr-{320,640}.webp` | Dripstr (updated version) | trim, resize, webp |
| `house-of-rivaem-{440,880}.webp` | House of Rivaem (updated version) | trim, resize, webp |
| `daarck-{360,720}.webp` | DAARCK | trim, resize, webp |
| `desva-{360,720}.webp` | Desva | trim, resize, webp, plus a ground cleanup: pixels with `min(r,g,b) >= 246` remapped to pure white so the near-white `#fefefe`/`#fffbf7` ground stops reading as a grey box on the white card. Letterforms untouched. |

`--color-make: #b2d12e` is sampled from the supplied House of Rivaem mark, so
the Manufacturing lot colour cites the logo it sits beside rather than an
invented green.

Still to supply: `share.jpg` is cut from the hero and should be replaced with a
designed share card. `Rivaem Brands` has no mark.
