# Style Guide — Université Anjombakilala

Design tokens canoniques du projet. Toujours utiliser des **variables CSS** ou **classes Tailwind**. Aucun hex magique ne doit apparaître dans un composant hors palette documentée.

## Stack

- **Next.js 16.2.4** (App Router, React 19.2). Cette version a des breaking changes — consulter `node_modules/next/dist/docs/` avant d'écrire du code lié au framework.
- **Tailwind CSS 4** via `@tailwindcss/postcss` et `@theme inline` dans `src/app/globals.css`. Pas de `tailwind.config.js`.
- **shadcn/ui** `^4.2` avec style `radix-nova` — voir `components.json`.
- **radix-ui**, **lucide-react** pour icônes, **tw-animate-css**, **class-variance-authority**.

## Palette — hex de marque

| Rôle | Hex | Usage |
|---|---|---|
| Or académique | `#C9A84C` | CTA, accents, eyebrows, chiffres clés, liserés |
| Or clair (hover) | `#D9B85C` | Hover sur CTA or |
| Noir profond | `#0D0500` | Fond hero, footer, overlays texte |
| Noir/or 96 % | `#0D0500F5` | Navbar flottante avec backdrop-blur |
| Blanc | `#FFFFFF` | Texte sur noir, cartes |

## Tokens CSS (globals.css — `:root`)

Les tokens `--background`, `--foreground`, `--primary`, etc. sont en **oklch** et pilotent shadcn. Mode clair par défaut, `.dark` pour dark mode.

Pour aligner les tokens shadcn sur la marque Anjombakilala :
- `--primary` doit pointer vers l'or `#C9A84C` (oklch ≈ `oklch(0.73 0.12 85)`).
- `--primary-foreground` vers noir profond `oklch(0.15 0.01 45)`.
- `--background` (mode clair) blanc cassé `oklch(0.98 0 0)`.
- `--background` (`.dark`) noir profond `oklch(0.145 0.01 45)`.

> **À faire** : migrer les hex littéraux (`#C9A84C`, `#0D0500`) utilisés dans `HeroSection`, `Navbar`, etc. vers les tokens CSS pour unifier le mode sombre/clair.

## Typographie

| Élément | Classes Tailwind | Notes |
|---|---|---|
| Hero H1 | `text-4xl sm:text-5xl md:text-6xl font-bold leading-tight` | Peut avoir un mot en `text-[#C9A84C]` |
| Section H2 | `text-3xl md:text-4xl font-bold` | Jamais en or plein |
| Carte H3 | `text-xl md:text-2xl font-semibold` | |
| Eyebrow | `text-xs font-bold tracking-[0.35em] uppercase text-[#C9A84C]` | **Signature visuelle** |
| Body | `text-base leading-relaxed text-white/85` ou `text-neutral-700` | |
| Caption | `text-sm text-white/55` ou `text-muted-foreground` | |
| Devise malgache | `text-xl sm:text-2xl italic font-light` | |

Famille : `DM Sans` (chargée via `next/font/google`, variable `--font-dm-sans`). Alias `font-sans`.

## Espacement

- Base 4 px. Utiliser `gap-1 gap-2 gap-3 gap-4 gap-6 gap-8 gap-12 gap-16 gap-20 gap-24`.
- Section standard : `py-20 md:py-28 lg:py-32`.
- Container : `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` (wide) ou `max-w-5xl` (editorial).

## Rayons

- Cartes : `rounded-lg` (8 px) ou `rounded-2xl` (16 px) pour cartes immersives.
- CTA principaux : `rounded-full`.
- Inputs : `rounded-md` (6 px).

## Composants — patterns canoniques

### CTA primaire (or sur noir)
```tsx
<Link
  href={...}
  className="inline-flex items-center justify-center gap-2 bg-[#C9A84C] hover:bg-[#D9B85C] text-black font-bold px-8 py-3.5 rounded-full transition-colors text-sm"
>
  Label <ChevronRight size={16} />
</Link>
```

### CTA secondaire (contour blanc → or au hover)
```tsx
<Link
  className="inline-flex items-center justify-center gap-2 border border-white/40 hover:border-[#C9A84C] hover:text-[#C9A84C] text-white font-semibold px-8 py-3.5 rounded-full transition-all text-sm"
>
  Label
</Link>
```

### Hero avec image + overlay
```tsx
<section className="relative min-h-screen flex items-center justify-center overflow-hidden">
  <Image src="..." alt="..." fill className="object-cover object-center" priority />
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />
  <div className="relative z-10 ...">{/* content */}</div>
</section>
```

### Navbar sombre flottante
- Fond : `bg-[#0D0500]/96 backdrop-blur-md`.
- Bordure basse : `border-b border-[#C9A84C]/25`.
- Hauteur : `h-16` desktop.
- Fixed, `z-50`.

## Icônes

- Exclusivement `lucide-react`.
- Taille standard : `size={16}` inline, `size={20}` pour boutons, `size={24}` pour nav mobile.
- Stroke width : `1.5` (défaut lucide) — ne pas forcer plus épais.

## Motion

- Durée standard : `transition-colors` (150 ms) ou `transition-all` (200 ms).
- Utiliser `tw-animate-css` pour les entrées — classes `animate-in fade-in slide-in-from-bottom-4 duration-500`.
- Staggered reveal via `animation-delay` sur items successifs (100 ms d'écart).
- **Obligatoire** : entourer toute animation non essentielle d'un `@media (prefers-reduced-motion: no-preference)`.

## Breakpoints

Standard Tailwind v4 :
- `sm` ≥ 640 px
- `md` ≥ 768 px
- `lg` ≥ 1024 px
- `xl` ≥ 1280 px
- `2xl` ≥ 1536 px

Tester systématiquement à 375 / 768 / 1440.

## Assets — conventions

- `public/assets/logos/` — logos officiels PNG. Nommage kebab-case.
- `public/assets/paysage/` — photographies de l'Androy.
- `public/assets/*.docx` — sources textuelles (à supprimer avant mise en prod).
- Toute image > 200 KB doit être compressée. Format WebP préféré si possible.
