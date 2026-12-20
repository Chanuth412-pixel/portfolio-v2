# Rahul Vadisetty · Professional Portfolio

Rahul Vadisetty is a Cloud, AI & Cybersecurity Architect. This static Next.js portfolio uses TypeScript, Tailwind CSS, Motion, and Lucide.

## Development

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check types and create a production export, run the following commands.

```sh
npm run typecheck
npm run build
```

Production uses the `/portfolio-v2` base path. To preview the export, place the contents of `out/` in a `portfolio-v2/` subdirectory of a directory served by a local static server.

## Content and assets

| Path | Purpose |
| --- | --- |
| `src/content/portfolio.ts` | Profile, skills, articles, career timeline, earned credentials, recognition, and LinkedIn contact |
| `src/app/` | Page layout, metadata, and styles |
| `src/components/` | Navigation, hero playback, ID card, skills table, article accordion, timeline, and recognition gallery |
| `public/character/portrait.webp` | Rahul’s ID card portrait |
| `public/character/talking.webm` | Hero video |
| `public/character/talking-optimized.mp4` | Hero video fallback |
| `public/character/talking-poster.webp` | Hero poster for startup and reduced motion |

Edit the content file and rebuild. The article accordion links to the original articles. Skills with a local logo use the matching SVG in `public/skills/`. Other skills display their tile symbol in the inspector.

The hero falls back to muted playback when the browser blocks audio. Playback pauses when the tab is hidden or the hero drops below 35% visibility. Reduced motion uses the poster.

## Deployment

The GitHub Pages workflow builds and publishes `out/` after a push to `main`. Select **GitHub Actions** as the Pages source in the repository settings.

## Credits

The design is based on cokeys90’s MIT-licensed portfolio reference. Technology marks come from Devicon and Simple Icons. Pretendard, Instrument Serif, and JetBrains Mono use the SIL Open Font License. See [license notices](public/licenses).
