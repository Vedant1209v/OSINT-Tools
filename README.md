# OSINTHub — Cybersecurity & OSINT Tool Directory

A production-ready, multi-page Next.js 15 application that acts as a curated directory
of OSINT, reconnaissance, malware-analysis, and penetration-testing tools — a
central hub rather than a scanning service.

Every tool listed (VirusTotal, Shodan, Nmap, MITRE ATT&CK, Have I Been Pwned, etc.) is
a real, legitimate, widely-used security tool. This project only links to their official
sites and describes them; it does not host, proxy, or reimplement any of them.

## Tech Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS (custom cyber theme tokens)
- Framer Motion for animation
- lucide-react for icons
- React Hook Form + Zod for the contact form
- cmdk for the `Ctrl/Cmd + K` command palette
- Recharts for the dashboard chart

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open http://localhost:3000
```

To build for production:

```bash
npm run build
npm run start
```

This project deploys to Vercel with zero configuration — push it to a Git repo and
import it in the Vercel dashboard, or run `vercel` from the project root.

## Project Structure

```
app/                    Route segments (App Router)
  page.tsx              Home
  tools/                Tools listing + /tools/[slug] detail page
  categories/            Categories index + /categories/[category]
  blog/                  Blog index + /blog/[slug]
  about/, contact/, dashboard/, admin/
  layout.tsx             Root layout, fonts, SEO metadata
  globals.css             Cyber theme utility classes
  sitemap.ts, robots.ts   SEO routes

components/
  layout/                Navbar, Footer
  home/                   Hero, stats, featured tools, category grid, news, testimonials, FAQ
  tools/                  ToolCard, SearchBar, FilterPanel, tools/detail page clients
  shared/                 Cyber background, command palette, toaster, back-to-top,
                          contact form, dashboard, admin panel
  ui/                     Button, Badge, Section, Skeleton primitives

data/                    Mock data: tools.ts (57 tools), categories.ts (20 categories),
                          blog.ts (6 posts), site.ts (testimonials, FAQ, team, timeline)
hooks/                   use-tool-collections (favorites/bookmarks/recents, localStorage-backed),
                          use-toast
types/                   Shared TypeScript types
lib/                     cn(), date/slug helpers
```

## Notable Features

- **Live search** across tool name, description, category, and tags (`/tools`)
- **Filters** by category, pricing (free/freemium/paid), difficulty, and sort order
- **Command palette** — press `Cmd/Ctrl + K` anywhere to jump to a tool, category, or page
- **Favorites, bookmarks, recently viewed, pinned, search history** — stored in
  `localStorage` so the dashboard feels stateful across a browsing session
- **Toast notifications**, **loading skeletons**, **infinite "load more"** on the tools grid
- **Responsive mega menu**, mobile filter drawer, breadcrumbs on category pages
- **SEO**: per-page metadata, dynamic `sitemap.xml` and `robots.txt`, semantic headings
- **Accessibility**: visible focus states, `aria-label`/`aria-pressed` on icon buttons,
  `prefers-reduced-motion` respected in the animated background and global CSS

## Extending the Directory

- Add a tool: append an entry to the `tools` array in `data/tools.ts` (see the existing
  entries for the required shape — slug, categories, useCases, advantages, limitations,
  alternatives, etc.). Static params for `/tools/[slug]` are generated automatically.
- Add a category: append to `data/categories.ts` with a `lucide-react` icon name.
- Add a blog post: append to `data/blog.ts`.
- The **Admin Panel** (`/admin`) is UI-only in this build — wire it up to a real database
  and auth provider (e.g. Postgres + NextAuth) to make Add/Edit/Delete persist.

## Notes on shadcn/ui

The brief called for shadcn/ui. This build ships hand-written equivalents of the
primitives it needed (Button, Badge, inputs) directly in `components/ui/` so the
project has zero extra CLI setup steps. If you'd like the full shadcn/ui component
set, run:

```bash
npx shadcn@latest init
npx shadcn@latest add button input select dialog dropdown-menu
```

and swap the primitives in `components/ui/` for the generated ones.

## License / Attribution

All third-party tools referenced (names, logos implied by name only, and links) remain
the property of their respective owners. This project is an independent, unaffiliated
directory built for educational and research purposes.
