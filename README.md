# Mamun's Portfolio

A personal portfolio site built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

## Design

**Terminal-editorial aesthetic** — JetBrains Mono headers paired with DM Sans body, forest-green accent, alternating section backgrounds (canvas → white → sage → white → dark forest) for clear visual rhythm. Each section opens with a numbered terminal-style divider `[ 02 / WORK ]`.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom design tokens
- **Animation**: Framer Motion for scroll-triggered reveals
- **Icons**: Lucide React
- **Fonts**: JetBrains Mono (display + headers + metadata) + DM Sans (body)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Editing Content

### Projects

All project data lives in `lib/projects.js`. To add a new project, append a new object:

```js
{
  slug: "my-new-project",
  title: "My New Project",
  tagline: "Short tagline",
  summary: "Card description (1-2 sentences).",
  description: "Detail-page description (2-3 sentences).",
  year: "2025",
  role: "Full-stack Developer",
  status: "Live",
  featured: false,
  tech: ["Next.js", "Tailwind"],
  links: {
    live: "https://...",
    github: "https://github.com/..."
  },
  highlights: [
    "First key feature",
    "Second key feature"
  ]
}
```

The dynamic `/projects/[slug]` page is auto-generated.

### Bento layout note

The first project (the one with `slug: "careai"`) renders as the big featured card. Next 2 are medium cards. Remaining are small. To change which is featured, edit the split logic in `app/page.js`:

```js
const featured = projects.find((p) => p.slug === "careai") || projects[0];
```

### Skills

Edit the `skills` array in `app/page.js`.

### Contact info

In `app/page.js` (and Navbar), update:
- Email: `molla4mamun@gmail.com`
- GitHub: `mamun007molla`
- LinkedIn: `linkedin.com/in/mamun007molla`

### Color palette

Forest-green tokens defined in:
- `tailwind.config.js` (Tailwind colors — `forest-50` through `forest-900`)
- `app/globals.css` (CSS variables — `--forest`, `--forest-deep`, etc.)

To swap to a different accent, change the `forest` palette in tailwind config + the matching CSS vars.

## Deploy

Easiest deploy on **Vercel** — push to GitHub, import the repo, done.

```bash
npm run build   # verify build before deploying
```

---

Built in Dhaka 🇧🇩
