# Fluent Media Player — Official Website

Official product website for **Fluent Media Player**, a local-first Windows x64 movie library and video player built in Rust (`eframe`/`egui` + `libVLC` + `SQLite`).

Source application repository: [`hoangviet24/Fim-library-rust`](https://github.com/hoangviet24/Fim-library-rust)

## Stack

- **Next.js 16 (App Router)**, **React 19**, **TypeScript (strict mode)**
- **Tailwind CSS v4** + `@tailwindcss/typography`
- **Radix UI** (`@radix-ui/react-dialog`, `@radix-ui/react-slot`) + `class-variance-authority`
- **Lucide React** + **Motion for React** (`motion`)
- **Zod** (GitHub API response validation) + **date-fns**
- **react-markdown** + **remark-gfm** + **rehype-sanitize** (safe release notes rendering)

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run typecheck` | Run TypeScript strict check (`tsc --noEmit`) |
| `npm run lint` | Run ESLint |
| `npm run build` | Build optimized production bundle |
| `npm run start` | Start production server locally |

## Environment Variables

Copy `.env.example` to `.env.local` (or set in Vercel Project Settings):

| Variable | Required | Scope | Purpose |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public | Canonical production URL without trailing slash (used for metadata, Open Graph, `sitemap.xml`, `robots.txt`). Falls back to `VERCEL_PROJECT_PRODUCTION_URL` or `http://localhost:3000`. |
| `GITHUB_TOKEN` | Optional | Server-only | GitHub token (no scopes needed for public repos) to raise the GitHub REST API rate limit from 60/hr to 5,000/hr. Never expose with a `NEXT_PUBLIC_` prefix. |

## GitHub Integration

All release data is fetched server-side from the GitHub REST API in `src/lib/github/`:

- Repository metadata: `https://api.github.com/repos/hoangviet24/Fim-library-rust` (`revalidate: 3600`)
- Latest release: `https://api.github.com/repos/hoangviet24/Fim-library-rust/releases/latest` (`revalidate: 300`)
- All releases (changelog): `https://api.github.com/repos/hoangviet24/Fim-library-rust/releases` (`revalidate: 300`)

Download buttons on `/download` strictly match actual GitHub release assets (`FluentMediaPlayer-Setup-x64.exe` and `FluentMediaPlayer-Portable-x64.zip`) and parse SHA-256 checksums directly from the release body. If an asset is missing or GitHub is unreachable, an unavailable/fallback state is rendered rather than a hardcoded link.

## Deploying to Vercel

1. Push this website repository to GitHub (keep it separate from the desktop Rust repository).
2. In [Vercel](https://vercel.com), click **Add New → Project** and import this repository.
3. Framework Preset is automatically detected as **Next.js**.
   - Build command: `npm run build`
   - Install command: `npm install`
   - Output directory: `.next` (default)
4. Add environment variables in **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL`: your deployed URL (e.g. `https://your-domain.com`)
   - `GITHUB_TOKEN` (optional): server-side token for higher API rate limits
5. Deploy.
6. For a custom domain: **Settings → Domains → Add**, configure the DNS record instructed by Vercel, and update `NEXT_PUBLIC_SITE_URL` to match the final HTTPS domain, then redeploy.

## Deployment Checklist

- [ ] `npm run typecheck` passes with 0 errors
- [ ] `npm run lint` passes with 0 errors/warnings
- [ ] `npm run build` completes cleanly
- [ ] `NEXT_PUBLIC_SITE_URL` matches the live HTTPS domain
- [ ] Optional `GITHUB_TOKEN` configured as a secret (not `NEXT_PUBLIC_`)
- [ ] `/download` shows live version, real file sizes, and working GitHub URLs
- [ ] `/changelog` renders sanitized Markdown release notes cleanly
- [ ] `/sitemap.xml` and `/robots.txt` return the canonical domain
- [ ] Desktop and mobile viewports verified in a browser
