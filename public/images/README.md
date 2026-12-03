# Images

This folder holds the photographs used across the site. They are original
stand-in images made for this build — none are taken from the old website.

To replace any of them with your own photography, keep the exact file name and
drop the new file into this folder. No code changes are needed.

| File | Where it appears | Suggested size |
| --- | --- | --- |
| `hero-light.jpg` | Home hero, full screen | 2000 × 1200 |
| `story-workshop.jpg` | Story sections, tall image | 900 × 1200 |
| `story-family.jpg` | Story sections, square inset | 900 × 900 |
| `single-granite.jpg` | Memorial card + detail hero | 900 × 1200 |
| `companion-marker.jpg` | Memorial card + detail hero | 900 × 1200 |
| `bronze-marker.jpg` | Memorial card + detail hero | 900 × 1200 |
| `upright-monument.jpg` | Memorial card + detail hero | 900 × 1200 |
| `premium-monument.jpg` | Memorial card + detail hero | 900 × 1200 |
| `child-memorial.jpg` | Memorial card + detail hero | 900 × 1200 |
| `cremation-memorial.jpg` | Memorial card + detail hero | 900 × 1200 |
| `memorial-bench.jpg` | Memorial card + detail hero | 900 × 1200 |
| `laser-etching.jpg` | Memorial card + detail hero | 900 × 1200 |
| `gallery-01.jpg` … `gallery-06.jpg` | Gallery grid | 1000 × 1000 |

Notes:

- Keep each file under about 500 KB so pages stay quick.
- Frames crop with `object-fit: cover`, so exact dimensions are not critical.
- A missing file is handled gracefully: the frame shows a stone-textured
  placeholder carrying the file name rather than a broken image icon.
- If you would rather use PNGs, either rename them to `.jpg` or update the
  matching paths in `src/data/memorials.js` and `src/components/GalleryGrid.jsx`.
