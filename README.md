# Dr. Vikram Khanna — Orthopedic Surgeon

Dark, modern profile site for an orthopedic surgeon. Built with **Next.js 15** + **Tailwind CSS**. Theme adapted from [mohammedfurquansaleem.com](https://mohammedfurquansaleem.com/) — dark navy background, vibrant purple accent, Poppins font, hero with rotating role text + photo.

## Sections (top to bottom)

1. **Hero** — about left + photo right + rotating role typewriter
2. **About** — extended bio + 4 stat tiles
3. **Specialties** — 6-card grid (joint replacement, sports medicine, arthroscopy, trauma, spine, general)
4. **Experience** — career timeline with vertical accent rail
5. **Procedures** — 6 procedure cards with images, tags, duration, hospital stay
6. **Education** — degrees timeline + memberships sidebar
7. **Contact** — clinic info + consultation hours

## Run locally

```bash
bun install
bun run dev      # → http://localhost:3002
```

## Build

```bash
bun run build
bun run start
```

## Theme

| Token | Hex |
|---|---|
| Background | `#1c1c27` |
| Background (deep) | `#13131b` |
| Card surface | `#171721` |
| Soft surface | `#22222e` |
| Accent (primary) | `#854ce6` |
| Accent (light) | `#9b5bff` |
| Text | `#f2f3f4` |
| Text (secondary) | `#b1b2b3` |
| Text (dim) | `#7a7c80` |
| Border / line | `#2a2a37` |

Defined in [`tailwind.config.js`](tailwind.config.js) and [`src/app/globals.css`](src/app/globals.css).

## Customising

All copy lives in plain text inside [`src/components/`](src/components/) — no CMS or database. Replace doctor name, qualifications, fees, and the photo URL in [`Hero.tsx`](src/components/Hero.tsx).
