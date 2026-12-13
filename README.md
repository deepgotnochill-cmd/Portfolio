# Deep Datta Chaudhury

Use Node.js 22.18+ and npm. Extract the ZIP, then run the following in the folder containing package.json.

```powershell
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:3000 and http://127.0.0.1:3000/studio. Keep the development server private because Studio writes to the source tree. Production returns 404 for Studio and rejects saves.

## Personalize

- Public contact and social links are configured in `src/data/profile.ts`. GitHub counts and latest activity load in the browser and fall back to a profile link.
- Replace `public/resume.pdf` when your résumé changes. The included one-page draft uses the supplied facts.
- Add `public/deep-datta-chaudhury.jpg` for the résumé portrait and Person schema. Rebuild after adding it.
- Place screenshots in `public/uploads/` and reference them as `/uploads/filename.webp` in `src/data/projects.ts`. The CLI and Studio copy images automatically.
- Update `src/data/videos.ts`, `src/data/certificates.ts`, `src/data/extracurriculars.ts` and `src/data/beyondTheCode.ts` for other content. Videos start empty until a real URL and duration are supplied.
- Review your birth date in `src/app/layout.tsx` before publishing. Structured data is public. Review the architecture write-ups and résumé for accuracy.

## Publish entries

Run `npm run add` or use Studio. Choose a type, fill in the fields, use commas between tags and vertical bars between architecture stages. Videos need a YouTube watch or share URL and a duration like 4:30. Images must be JPG, PNG or WebP under 800 KB. Save once, then check the entry on the home page. The 27-item archive is curated separately in `src/data/archive.ts`. Update the music strip in `src/data/music.ts`. The contact form opens a prefilled email draft using the visitor's mail app. Entries append to their typed module. Edit the module directly to revise or remove an entry. Commit the data file and uploaded image together.

## Launch

Set NEXT_PUBLIC_SITE_URL to your HTTPS origin with no path in .env.local and your hosting environment before building. Otherwise generated links point to localhost. Use a Next.js host with Node.js support at the domain root.

```powershell
npx tsc --noEmit
npm run build
npm start
```

Check /robots.txt, /sitemap.xml, /opengraph-image, /archive and each project. Submit the deployed sitemap to Google Search Console. Indexing and search position are not guaranteed.

The connected build uses next/font/google for Instrument Serif and Lenis for scrolling. If Google Fonts is unreachable, set $env:OFFLINE_FONTS="1" in PowerShell before building or running dev. The offline build uses bundled Geist and Geist Mono. If Lenis is missing, the app preserves native scrolling. The reduced-motion preference turns off inertia, parallax and the ticker. Verify the font paths when upgrading Next. Reduced motion skips the intro. Clear the ddc sessionStorage key to replay it.

