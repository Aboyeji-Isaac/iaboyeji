# Aboyeji Isaac portfolio

Vite, React and TypeScript, with GSAP for the intro and count-up animations.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then writes dist/
npm run preview  # serves dist/ locally
```

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Import the repo on Vercel. It detects Vite on its own: build command `npm run build`, output folder `dist`.

## Where things live

| To change | Edit |
| --- | --- |
| Name, links, email, WhatsApp, tagline | `src/data.ts` (`profile`, `links`) |
| "Building with" list | `src/data.ts` (`skills`) |
| Selected work cards | `src/data.ts` (`projects`) |
| Numbers strip | `src/data.ts` (`stats`) |
| Colors, fonts, spacing | `src/styles.css` (tokens at the top, in `:root`) |
| Photos | `public/img/hero.webp` and `public/img/about.webp` |
| Conclave spinner | `src/components/ConclaveMark.tsx` |

## Notes

- To add another project, add an object to `projects`. Give it a `gradient` of `g1` to `g4` and two letters for `initials`.
- Set `conclave: true` on any project or skill to show the spinning Conclave mark next to it.
- The public repo count, forks and stars in `stats` are typed in by hand. Update them when they change.
- Animations skip themselves when the visitor has reduced motion turned on, and every element is visible without them.
- The photos were cut out from images that had a baked-in checkerboard background. Swap in clean transparent PNG or WebP files for crisper edges.
