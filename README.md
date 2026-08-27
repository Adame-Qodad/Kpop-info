# BTS — Site fan Bangtan Sonyeondan 💜

Site web statique moderne et immersif consacré au groupe de K-pop **BTS** (방탄소년단). Projet fan non officiel, entièrement en français.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)

## Fonctionnalités

- **Accueil** — Hero spectaculaire, aperçu membres, histoire, K-pop, BT21, discographie, galerie
- **Histoire** — Timeline interactive de 2010 à 2026
- **Membres** — 7 fiches complètes (RM, Jin, SUGA, j-hope, Jimin, V, Jung Kook)
- **K-pop** — Guide complet : générations, agences, fandoms, dictionnaire interactif
- **Discographie** — Albums chronologiques avec filtres + projets solo
- **Galerie** — Grille masonry, filtres, lightbox avec navigation clavier
- **BT21** — Personnages officiels associés à chaque membre
- Animations Framer Motion, design violet premium, responsive, accessibilité

## Installation

```bash
npm install
```

## Développement local

```bash
npm run dev
```

Le site est accessible sur [http://localhost:5173](http://localhost:5173).

## Build de production

```bash
npm run build
```

Le dossier `dist/` est généré et prêt à être déployé.

## Déploiement GitHub Pages

### Option 1 — GitHub Actions (recommandé)

1. Poussez le projet sur GitHub
2. Allez dans **Settings → Pages → Build and deployment**
3. Sélectionnez **GitHub Actions** comme source
4. Le workflow `.github/workflows/deploy.yml` se déclenche automatiquement à chaque push sur `main`

Le site sera disponible à : `https://VOTRE-USERNAME.github.io/NOM-DU-REPO/`

### Option 2 — Déploiement manuel

1. Modifiez `.env.production` avec le bon chemin de base :

```env
VITE_BASE_PATH=/NOM-DU-REPO/
```

2. Buildez et déployez :

```bash
npm run build
# Copiez le contenu de dist/ vers la branche gh-pages
```

### Configuration du chemin de base

| Environnement | Variable | Valeur exemple |
|---|---|---|
| Local | *(aucune)* | `/` |
| GitHub Pages | `VITE_BASE_PATH` | `/PROJECT-BTS/` |

Le routing React Router (`BrowserRouter`) et les chemins d'images sont automatiquement préfixés via `import.meta.env.BASE_URL`.

## Modification du contenu

Les données sont séparées du code dans `src/data/` :

| Fichier | Contenu |
|---|---|
| `members.ts` | Profils des 7 membres |
| `timeline.ts` | Événements historiques |
| `albums.ts` | Discographie + projets solo |
| `bt21.ts` | Personnages BT21 |
| `kpop.ts` | Générations et vocabulaire K-pop |
| `gallery.ts` | Images de la galerie |

## Ajout d'images

1. Placez vos images dans `public/images/` :

```
public/images/
├── bts/          # Photos de groupe
├── members/      # Portraits des membres
├── bt21/         # Personnages BT21
├── albums/       # Pochettes d'albums
└── gallery/      # Galerie
```

2. Référencez-les dans les fichiers data avec un chemin absolu : `/images/members/rm.jpg`

3. Pour régénérer les placeholders SVG :

```bash
npm run generate-images
```

**Sources recommandées** : Wikimedia Commons, sources officielles, images libres de droits.

## Structure du projet

```
src/
├── components/     # Composants réutilisables
├── pages/          # Pages du site
├── layouts/        # Layout principal
├── data/           # Données (membres, albums, etc.)
├── hooks/          # Hooks React
├── utils/          # Utilitaires
├── types/          # Types TypeScript
└── styles/         # CSS global + Tailwind
```

## Technologies

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Router 7](https://reactrouter.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)

## Avertissement

Ce site est un **projet de fan** et n'est pas affilié officiellement à BIGHIT MUSIC, HYBE, BTS ou LINE FRIENDS. Tous les contenus appartiennent à leurs propriétaires respectifs.

## Licence

Projet éducatif / fan — usage non commercial.
