# AI CONTEXT & MODEL HANDOFF DOCUMENT — ENGINEERING ODYSSEY

> **OBJECTIF DE CE DOCUMENT** : Ce fichier transmet le contexte technique, éditorial, visuel et fonctionnel complet du projet **Engineering Odyssey** à toute Intelligence Artificielle reprenant le développement.

---

## 1. Identité & Direction Artistique

- **Nom de l'application** : `Engineering Odyssey` (dans `metadata.json` et `index.html` — ne jamais renommer).
- **Auteur / Propriétaire** : **Carl Elie Aka (Kalel)** — Systems, Cloud & Product Architecture (Abidjan, Côte d'Ivoire — `aceproworks@gmail.com`, `github.com/Kalel225`, `linkedin.com/in/carl-elie-a`).
- **Thème actif** : **« Galerie Monographique Aérée »** (migration complète depuis l'ancien thème 3D Système Solaire, intégralement supprimé ainsi que `three` et `@types/three`).
- **Design Tokens stricts** :
  - `#121212` (`--bg-canvas`), `#181818` (`--bg-surface`), `#1E1E1E` (`--bg-elevated`)
  - `#F2F2F0` (`--ink-primary`), `#A3A39E` (`--ink-secondary`), `#6E6E6A` (`--ink-muted`)
  - Bordures `1px solid rgba(242, 242, 240, 0.11)` / `rgba(242, 242, 240, 0.28)`
  - `border-radius: 0px`, `box-shadow: none`, easing `cubic-bezier(0.22, 1, 0.36, 1)`
  - Polices : `Inter` (300, 400, 500) et `IBM Plex Mono` (400, 500)

---

## 2. Architecture des Fichiers

```text
/
├── index.html                           # Entrée HTML (Inter + IBM Plex Mono, fond #121212)
├── metadata.json                        # Métadonnées AI Studio ("Engineering Odyssey")
├── package.json                         # Dépendances légères (React 19 + Vite + Tailwind v4, sans Three.js)
├── README.md                            # Documentation principale
├── SECURITY_AND_QUALITY_AUDIT.md        # Rapport d'audit sécurité & QA
├── AI_CONTEXT_HANDOFF.md                # Contexte de transfert IA
├── docs/AI_MODEL_HANDOFF_CONTEXT.md     # Miroir du contexte IA
└── src/
    ├── index.css                        # Tokens CSS, grille asymétrique 12 cols, transitions éditoriales
    ├── types.ts                         # Types MonographProject, ProfileData, FilterValue, ViewMode
    ├── App.tsx                          # Orchestration Galerie/Index, filtres, tiroirs, deep-linking URL, clavier
    ├── data/projects.ts                 # 4 monographies phares (ouest-dynamics, lign, kloset, od-01) + CV Carl Elie Aka
    ├── utils/security.ts                # sanitizeExternalUrl, sanitizeTextInput, isValidEmail
    └── components/
        ├── SiteHeader.tsx               # En-tête fixe + barre de filtres & compteur dynamique
        ├── GalleryView.tsx              # Grille asymétrique 12 cols + estompage 0.36 au survol
        ├── IndexView.tsx                # Index typographique suisse 2 colonnes + aperçu live
        ├── MonographDrawer.tsx          # Tiroir droit 680px + accordéon technique replié par défaut
        ├── UtilityDrawers.tsx           # Tiroirs [ PROFIL ] & [ CONTACT ] (copie email 1 clic)
        └── ProjectVisual.tsx            # Aperçus SVG éditoriaux 16:10 pour les 4 projets
```

---

## 3. Invariants à Préserver

1. **Aucune dépendance WebGL / Three.js / loader bloquant** : chargement instantané.
2. **Angles droits stricts (`border-radius: 0px`) et zéro ombre portée (`box-shadow: none`)** dans toute l'interface.
3. **Deep-linking URL obligatoire** : `#ouest-dynamics`, `#lign`, `#kloset`, `#od-01` ouvrent directement la monographie correspondante au montage et sur `hashchange`.
4. **Volet technique replié par défaut** dans `MonographDrawer.tsx` à chaque ouverture de projet.
5. **Sanitisation des liens externes** via `sanitizeExternalUrl()` (`src/utils/security.ts`).
