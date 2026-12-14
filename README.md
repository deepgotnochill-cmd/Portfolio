# Deep Datta Chaudhury / Portfolio

[Live portfolio](https://deepdattachaudhury.vercel.app/) · [Work](https://deepdattachaudhury.vercel.app/#work) · [Archive](https://deepdattachaudhury.vercel.app/archive)

A personal engineering portfolio covering repository intelligence, computer vision and embedded systems. Start with a working demo, read the design decisions behind it, or search the archive by tool, issuer or year.

## Architecture

| Path | Responsibility |
| --- | --- |
| `src/data/portfolio.ts` | Typed project records, credentials, activities, music and profile links. The archive derives its search index from these records. |
| `src/app/` | Next.js App Router pages, shared navigation, command palette and metadata. |
| `src/app/projects/[slug]/` | Statically generated case studies. Source and live actions appear when the project supplies a URL. |
| `src/app/archive/` | Search, category filters, showcase and compact index views. |
| `scripts/` | Local entry creation through the CLI and development studio. |

TypeScript and React power the site. Tailwind CSS and route styles define the layout. Framer Motion handles scroll interactions, and Lenis provides optional smooth scrolling.

## Type and motion

Anton sets the two-line name and section titles. Instrument Serif carries italic accents, Inter handles body copy, and JetBrains Mono labels the index. Next.js self-hosts the Google fonts at build time.

The canvas uses `#061316`, with `#003135` panels and `#024950` elevated surfaces. Ice `#F4FBFC` and mist `#AFDDE5` carry text. Terracotta `#964734` marks active controls and cyan `#0FA4AF` tracks progress.

The name ships in the initial HTML. A 550 ms horizontal entrance runs without a blocking loader. Reduced motion disables the entrance and ticker. The cursor follower requires a fine pointer and hover.

## Performance targets

Aim for LCP under 1.2 s, CLS at or below 0.1 and INP at or below 200 ms at the 75th percentile. These are targets. Check production field data separately for mobile and desktop. Test the home and archive routes at 360, 375, 768 and 1440 px, including keyboard navigation and reduced motion.

## Local development

Use Node.js 22.18+ and npm.

```sh
git clone https://github.com/deepgotnochill-cmd/Portfolio.git
cd Portfolio
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [localhost:3000](http://127.0.0.1:3000). Use `npm run add` or the [local studio](http://127.0.0.1:3000/studio) to add entries. Keep the development server private because the editor writes to the source tree. Commit uploaded images alongside the data changes.

```sh
npx tsc --noEmit && npm run build
npm start
```

For offline font builds, set `OFFLINE_FONTS=1` in your shell. This selects bundled Geist fonts. Leave it unset on Vercel.

## Vercel

Import `deepgotnochill-cmd/Portfolio` with the Next.js preset, repository root and `main` as the production branch. Use `npm run build` and the default output directory. The canonical origin defaults to `https://deepdattachaudhury.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` only when changing the public origin.

Review a preview deployment before merging. After production deploys, check the [archive](https://deepdattachaudhury.vercel.app/archive), [sitemap](https://deepdattachaudhury.vercel.app/sitemap.xml), [robots file](https://deepdattachaudhury.vercel.app/robots.txt) and [share image](https://deepdattachaudhury.vercel.app/opengraph-image). Confirm that `/studio` returns 404 in production.
