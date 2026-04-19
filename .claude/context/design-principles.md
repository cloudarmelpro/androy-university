# Design Principles — Université Anjombakilala (Oniversiten'Androy)

> « Milofo hosoa toñontoño » — *Apprendre pour réussir*

## 1. Identité de marque

### Qui nous sommes
- **Université publique** fondée en **2025** à Ambovombe Androy (région Androy, sud-est de Madagascar).
- Signification du nom : *Anjombakilala* = **Temple du Savoir**.
- Tutelle : Ministère de l'Enseignement Supérieur et de la Recherche Scientifique.
- Langue d'enseignement : **français**, avec fierté de l'identité malgache (Androy).
- Public : jeunes étudiants du sud de Madagascar, diaspora, bailleurs institutionnels.
- ~7 000 étudiants ciblés, 7 domaines de formation.

### Tonalité éditoriale
- **Académique mais chaleureuse** — ni froide-administrative, ni startup.
- **Fière de l'Androy** — le paysage, la lumière rase, la terre ocre, l'Antandroy font partie de l'identité. Pas d'exotisme : c'est le *cadre*, pas un décor.
- **Bilingue assumé** — français en principal, malgache (Antandroy) en soutien (devise, noms).
- **Jeune mais sérieuse** — nouvelle université (2025), donc elle doit convaincre les parents et inspirer les étudiants.

## 2. Palette

### Couleurs primaires (non négociables)
- **Or académique** `#C9A84C` — accent unique. CTA, chiffres, eyebrows, liserés fins, logos actifs. *Jamais* en aplat large.
- **Noir profond** `#0D0500` — fond immersif (hero, footer, overlays). Ce n'est pas `#000000` : il a une chaude nuance brune.
- **Blanc pur** `#FFFFFF` — texte sur fond noir, cartes sur fond clair.

### Neutres
- Blanc cassé `oklch(0.98 0 0)` pour les fonds de section claire.
- Gris `oklch(0.55 0 0)` pour les textes secondaires.
- Border `oklch(0.92 0 0)` clair, `oklch(1 0 0 / 10%)` sombre.

### Sémantique
- Succès : vert profond, jamais néon.
- Erreur : `oklch(0.577 0.245 27.325)` (déjà défini dans `globals.css`).
- Attention : ambre chaud cohérent avec l'or.

### Règle d'or (sans jeu de mots)
Le `#C9A84C` est une **rareté**. Plus il y en a, moins il vaut. Sur un écran, il doit rester sous 8 % de surface colorée.

## 3. Typographie

### Familles
- **Corps de texte** : `DM Sans` (déjà chargé via `next/font/google`). Lisibilité irréprochable, modernité sobre.
- **Titres éditoriaux** (optionnel, à introduire plus tard) : un serif de caractère — `Fraunces`, `Cormorant Garamond` ou `Crimson Pro` — pour citations, devise, noms des domaines. À valider avant déploiement.
- **Mono** : `var(--font-geist-mono)` pour code, dates, coordonnées.

### Hiérarchie
- `H1` hero : 48–64 px desktop, 32–40 px mobile, font-weight 700, line-height 1.05–1.15.
- `H2` section : 32–40 px, font-weight 700, line-height 1.2.
- `H3` carte : 20–24 px, font-weight 600.
- **Eyebrow** : 10–12 px, uppercase, `letter-spacing: 0.25em–0.35em`, couleur or, font-weight 600–700.
- Body : 15–16 px, line-height 1.6–1.7.
- Citations / devise malgache : italique, poids light.

### Règles
- **Pas d'Inter, pas de Roboto, pas d'Arial**. DM Sans est notre voix.
- Un seul display font en plus de DM Sans. Jamais trois familles sur un écran.
- Préserver les diacritiques malgaches (ñ, ô, etc.).

## 4. Mise en page & espace

- **Grille** : max-width `1280 px` (section wide) ou `1120 px` (editorial). Gouttières `px-4 sm:px-6 lg:px-8`.
- **Rythme vertical** : sections `py-20 md:py-28 lg:py-32`. Pas de sections serrées.
- **Base 4/8** : tous les paddings / margins / gaps sont des multiples de 4.
- **Rayons** : `rounded-lg` (8 px) pour cartes, `rounded-full` pour CTA principaux, `rounded-2xl` (16 px) pour modales.
- **Composition** : asymétries discrètes, alignements francs. On évite le dashboard-SaaS centré-partout. Le hero peut être décentré à gauche si la photo le permet.

## 5. Photographie & imagerie

- **Paysages de l'Androy** : couchers de soleil, terre ocre, baobabs, ciel. Toujours traitées avec une dominante chaude.
- **Portraits** : étudiants, président (Dr NOFISOA MAMPITOHY Jonary Tolérant), enseignants. Lumière naturelle, pas de fond bleu corporate.
- **Logos domaines** : servis en PNG avec fond transparent, **jamais** redimensionnés en dessous de 56 px.
- **Overlays** : sur toute image servant de fond texte, `bg-gradient-to-b from-black/70 via-black/55 to-black/80` minimum. Jamais de texte blanc sur image claire non traitée.
- **Formats** : `next/image` obligatoire. Pas de `<img>` sauf SVG local.

## 6. Mouvement

- **Intention avant quantité**. Une révélation orchestrée d'un hero > 12 micro-animations.
- **Courbes** : `ease-out` pour entrées (150–400 ms), `ease-in-out` pour états (200 ms).
- **Scroll-reveal** : autorisé sur titres de section, cartes de domaines. Désactivé par `prefers-reduced-motion`.
- **Hovers** : toujours un feedback visible — translation 1–2 px, changement de teinte or, ou soulignement animé.
- **Jamais** : parallaxe agressive, carrousels auto-play sans pause, scrolljack.

## 7. Accessibilité

- Contraste texte normal ≥ **4.5:1**, large ≥ **3:1**, composants UI ≥ **3:1**.
- Focus visible sur **tout** élément interactif (ring or ou blanc selon fond).
- Cibles tactiles ≥ 44×44 px sur mobile.
- Une seule `<h1>` par page. Structure sémantique : `<header> / <nav> / <main> / <section> / <footer>`.
- `alt` descriptif non redondant. Images purement décoratives : `alt=""`.
- Labels associés à chaque `<input>`. `aria-label` sur les icônes cliquables.
- Respect `prefers-reduced-motion` et `prefers-color-scheme`.

## 8. À éviter formellement

- Dégradés violets sur blanc (cliché "AI slop").
- Emojis dans les titres, dans les CTA, dans le footer.
- Ombres floues lourdes (`shadow-2xl` partout).
- Néons, glassmorphism épais, mode "dashboard crypto".
- Textes centrés sur de longues colonnes (> 60 caractères par ligne centrés = illisible).
- Logos des domaines en niveaux de gris forcés.
- Anglais mélangé au français sans raison éditoriale.

## 9. Différenciateur

Ce qui rend Anjombakilala **mémorable** parmi les sites universitaires malgaches :
1. L'**or sur le noir brun** — rareté dans l'enseignement supérieur local, signal de distinction.
2. Les **paysages de l'Androy** comme fond immersif, jamais décoratifs.
3. La **devise malgache lisible** en hero — on assume la langue.
4. Une **typographie sobre, pas corporate** — DM Sans, possiblement un display serif sur les moments clés.
5. Des **transitions calmes** — à l'opposé du rythme startup.

## 10. Rituel de vérification

Avant de déclarer un écran « terminé » :

- [ ] 1440 / 768 / 375 — captures d'écran des trois breakpoints.
- [ ] Navigation clavier complète, sans piège.
- [ ] Contraste vérifié (outil DevTools).
- [ ] Aucune erreur console.
- [ ] Assets < 500 KB chacun, next/image correctement configuré.
- [ ] Copy relue (français + malgache).
- [ ] L'écran respecte la « règle d'or » (< 8 % de surface `#C9A84C`).
