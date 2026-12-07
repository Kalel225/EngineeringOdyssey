# Engineering Odyssey — Galerie Monographique Aérée

Portfolio monographique et sélection de réalisations en architecture logicielle, systèmes, cloud et conception produit par **Carl Elie Aka (Kalel)** — Abidjan, Côte d'Ivoire.

---

## 1. Direction Artistique & Design Tokens (`src/index.css`)

- **Palette matte anthracite** :
  - Fond canvas `--bg-canvas` : `#121212`
  - Surface tiroirs `--bg-surface` : `#181818`
  - Surface élevée (accordéon) `--bg-elevated` : `#1E1E1E`
  - Encre principale `#F2F2F0`, secondaire `#A3A39E`, discrète `#6E6E6A`
  - Filets structurels `1px solid rgba(242, 242, 240, 0.11)` / `rgba(242, 242, 240, 0.28)`
- **Géométrie stricte** : `border-radius: 0px`, `box-shadow: none`, zéro dégradé coloré, zéro néon, aucune carte encadrée dans la galerie.
- **Typographie** : `Inter` (300, 400, 500) + `IBM Plex Mono` (400, 500, capitales `letter-spacing: 0.08em`, chiffres tabulaires).

---

## 2. Architecture des Vues & Interactions

1. **En-tête persistant & Barre de filtres (`src/components/SiteHeader.tsx`)** :
   - Bascule instantanée `[ GALERIE ]` / `[ INDEX ]`, accès `[ PROFIL ]` et `[ CONTACT ]`.
   - Filtres par domaine (`TOUT`, `SYSTEMS & AI`, `COMMERCE & LOGISTICS`, `PRODUCT & 3D`) et compteur dynamique `SELECTED WORKS 2024—2026 (0X)`.
2. **Vue 1 — Galerie Monographique Asymétrique (`src/components/GalleryView.tsx`)** :
   - Grille éditoriale 12 colonnes décalée sur desktop (`column-gap: 40px`, `row-gap: 110px`), 1 colonne fluide sous `960px`.
   - Aperçus 16:10 sans cadre (`src/components/ProjectVisual.tsx`) avec estompage doux (`opacity: 0.36`) des autres œuvres au survol et apparition du badge `[ INSPECTER ]`.
3. **Vue 2 — Index Typographique Suisse (`src/components/IndexView.tsx`)** :
   - Liste verticale séparée par des filets `1px` avec décalage horizontal `14px` au survol et scène de prévisualisation 16:10 instantanée à droite.
4. **Tiroirs Latéraux (`MonographDrawer.tsx` & `UtilityDrawers.tsx`)** :
   - **Monographie** : récit concis, grille 3 colonnes (`RÔLE`, `CONTEXTE`, `STATUT`), accordéon technique replié par défaut (`+ VOIR LES CHOIX TECHNIQUES`) révélant stack, 3 points d'architecture et liens GitHub / Démo, et navigation `← Projet précédent` / `Projet suivant →`.
   - **Profil** : parcours complet de Carl Elie Aka (domaines, expériences Sancofa Agency & KTN SARL, formation UPES / EDHEG, certifications Google AI & Cisco CCNA).
   - **Contact** : copie en 1 clic de `aceproworks@gmail.com` (`[ COPIÉ ]` pendant 2s) et liens directs Mail, GitHub (`Kalel225`) et LinkedIn (`carl-elie-a`).

---

## 3. Deep-Linking URL & Accessibilité

- Ancres directes supportées dès le chargement et sur `hashchange` : `#ouest-dynamics`, `#lign`, `#kloset`, `#od-01` (ainsi que `#profil` et `#contact`).
- Mise à jour automatique du hash à l'ouverture (`history.replaceState`) et nettoyage à la fermeture.
- Raccourcis clavier : `Escape` pour fermer tout tiroir, `ArrowLeft` / `ArrowRight` pour naviguer entre monographies.
- Chargement instantané sans écran de préchargement bloquant et sans dépendance WebGL/Three.js.
