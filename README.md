# Deep Datta Chaudhury / Portfolio

[![Live portfolio](https://img.shields.io/badge/Live%20portfolio-024950?style=for-the-badge&logo=vercel&logoColor=F4FBFC)](https://deepdattachaudhury.vercel.app) · [Work](https://deepdattachaudhury.vercel.app/#work) · [Archive](https://deepdattachaudhury.vercel.app/archive)

A railway through six engineering projects, from GitHub repository analysis to a simulated robotic pendulum. Select a carriage or press **⌘K / Ctrl+K** to open a case study. Each project has a standalone URL for sharing.

## Engineering projects

| Project | System | Deployment |
| --- | --- | --- |
| [Revlyth](https://github.com/deepgotnochill-cmd/Revlyth) | Repository intelligence with revision-pinned evidence | [Analyze a repository](https://deepgotnochill-cmd.github.io/Revlyth/) |
| [BahiAtlas](https://github.com/deepgotnochill-cmd/BahiAtlas) | Personal finance ledger with integer-paise calculations | [Case study](https://deepdattachaudhury.vercel.app/projects/bahi-atlas) |
| [AquaNova](https://github.com/deepgotnochill-cmd/32BASED-Water-Leak-Detection-System) | ESP32 leak localization and 3D telemetry | [Explore the dashboard](https://deepgotnochill-cmd.github.io/32BASED-Water-Leak-Detection-System/) |
| [Hand Frame AR Studio](https://github.com/deepgotnochill-cmd/hand-frame-ar-studio) | Browser-based hand landmark tracking | [Open the studio](https://deepgotnochill-cmd.github.io/hand-frame-ar-studio/) |
| e-Yantra Robotics (eYRC 2026-27) | IIT Bombay control experiments in CoppeliaSim | [Case study](https://deepdattachaudhury.vercel.app/projects/e-yantra) |
| [The Mask Within](https://github.com/deepgotnochill-cmd/the-mask-within) | Unity and C# survival horror | [Case study](https://deepdattachaudhury.vercel.app/projects/the-mask-within) |

## Architecture

Next.js App Router · React · TypeScript · Tailwind CSS · Framer Motion · Lucide · SVG

- `src/data/portfolio.ts` supplies the six featured projects, 25 archive records, search fields and structured metadata. The robotics activity and its case study share one archive record.
- `src/app/ProjectTrain.tsx` supports swipe, keyboard navigation and reduced motion. The server renders the name and degree details immediately.
- `src/app/CaseDrawer.tsx` mounts a sandboxed iframe only on request. Desktop and mobile modes change the viewport. The AR studio can request camera access.
- `src/app/layout.tsx` publishes Person, WebSite and ItemList metadata. Anton, Instrument Serif, Inter and JetBrains Mono pair oceanic teal surfaces with terracotta controls.
- `github-profile-kit/` is a separate profile repository starter. Copy its contents, including `.github/`, to the root of `deepgotnochill-cmd/deepgotnochill-cmd`. Run **Update engineering campus** from Actions once. Scheduled runs refresh the map every six hours using public repository disk usage in KB and default-branch history. The bundled local snapshot covers only repositories available at build time.

## Local setup

Use Node.js 22.18+ and npm.

```sh
git clone https://github.com/deepgotnochill-cmd/Portfolio.git
cd Portfolio
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [localhost:3000](http://127.0.0.1:3000). Keep the development studio local because it edits source files. For offline builds, set `OFFLINE_FONTS=1` to use bundled fonts.

```sh
npx tsc --noEmit && npm run build
npm start
```

## Deployment

Import the repository root into Vercel with the Next.js preset and production branch `main`. Leave offline fonts disabled. Check the archive, camera permission flow, sitemap and case-study links in preview. Performance targets at the 75th percentile are LCP below 1.2 s, CLS at most 0.1 and INP at most 200 ms.
