# Audit de Sécurité, Performance & Qualité — Engineering Odyssey

Ce document consigne les contrôles de sécurité, de performance et d'accessibilité vérifiés suite à la migration vers le thème **Galerie Monographique Aérée**.

---

## 1. Sécurité Client-Side

- **Validation stricte des liens (`src/utils/security.ts`)** : tous les liens sortants des monographies et du tiroir Contact passent par `sanitizeExternalUrl()`, restreignant les protocoles à `https:`, `http:`, `mailto:` et ancres `#slug` sûres.
- **Zéro injection HTML brute** : tous les aperçus visuels (`ProjectVisual.tsx`) et tiroirs sont rendus via JSX React natif sans `dangerouslySetInnerHTML`.
- **Attributs de navigation sécurisés** : tous les liens externes `target="_blank"` incluent `rel="noopener noreferrer"`.

## 2. Performance & Nettoyage

- **Suppression complète de la couche 3D/WebGL** : suppression des 10 fichiers de l'ancien thème Système Solaire (`ThreeSpaceCanvas.tsx`, composants `Cockpit*`, `audioSynth.ts`, `spaceData.ts`) et retrait de `three` / `@types/three` de `package.json`.
- **Chargement instantané** : aucun écran de préchargement bloquant ; rendu initial purement HTML/CSS/SVG léger.

## 3. Accessibilité & Recette QA

- **Navigation clavier** : fermeture de tout tiroir par `Escape`, navigation entre monographies par `ArrowLeft` / `ArrowRight`, focus visible (`:focus-visible`) et support `prefers-reduced-motion`.
- **Deep-linking CV** : résolution au montage et sur `hashchange` pour `#ouest-dynamics`, `#lign`, `#kloset`, `#od-01`.
- **Responsive sans débordement horizontal** : grille asymétrique 12 colonnes sur desktop (`1440px`), adaptation fluide sur tablette (`768px`) et 1 colonne sur mobile (`375px`).
