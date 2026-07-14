# Dynastra Films — Site officiel

Landing page immersive pour l'association de production audiovisuelle **Dynastra Films**.
Construite avec **React + Vite**, **React Three Fiber / three.js** (fond 3D) et **GSAP** (révélations au scroll).

## Lancer le projet

```bash
npm install
npm run dev      # développement — http://localhost:5173
npm run build    # build de production dans /dist
npm run preview  # prévisualiser le build
```

## Ce qui est en place

- **Hero immersif** : médaillon 3D (obturateur d'objectif) en rotation lente + champ
  de particules « braises » réactif à la souris, ambiance noir & rouge cinématique.
- **Sections** : Association · Services (location de costumes / bandes démo) ·
  Galerie · Fondateurs · Contact, avec révélations au scroll (fade + translateY,
  `power2.out`, 0,8 s).
- **Responsive** complet + menu mobile plein écran.
- **Accessibilité** : respect de `prefers-reduced-motion`.

## Contenu à fournir (marqué `[À COMPLÉTER]`)

Tout le texte éditable est centralisé dans **`src/data/content.js`**.

1. **Logo haute définition** — le fichier `public/assets/emblem.png` provient de la
   maquette mais est **tronqué** (limite technique d'import de 256 Kio ; l'emblème du
   Spartiate est intact en haut, la base manque). Merci de fournir le **logo Spartiate
   original en HD** (PNG fond transparent de préférence) pour le remplacer partout.
2. **Plan-titre « Dynastra Films »** — à fournir pour servir d'image de partage
   (réseaux sociaux / aperçu de lien, balise `og:image`).
3. **Description de l'association** — paragraphes de la section « Association ».
4. **Fondateurs** — noms, rôles, biographies et portraits.
5. **Coordonnées de contact** — e-mail / formulaire (`footer.email`).

### Photos — ✅ intégrées

Les 7 photos de tournage fournies sont optimisées et branchées (services + galerie).
Originaux conservés dans `public/assets/orig/`. Pour en ajouter/remplacer : déposez
l'image dans `public/assets/` et renseignez le chemin dans `content.js`
(`gallery.items[].src`, `services[].image`, `hero.backdrop`).

## Structure

```
src/
  three/        Scene R3F : ParticleField (shader souris) + Centerpiece (médaillon)
  components/   Nav, Hero, Association, Services, Gallery, Founders, Footer, Reveal
  data/         content.js  ← tout le texte du site
  App.jsx       Composition de la page
```

## Note de conception

La maquette Claude Design proposait deux directions (« carton de cinéma » 1A et
« plein cadre immersif » 1B). Le cahier des charges (modèle 3D central, shader de
particules, ambiance Awwwards) correspondant à la direction immersive, c'est elle
qui a été retenue, en conservant la charte commune (noir `#050404`, rouge `#cf1f2a`,
Cormorant Garamond / Archivo / Space Mono, grain filmique, cadre letterbox).
