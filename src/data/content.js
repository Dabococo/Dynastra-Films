// Contenu éditorial du site Dynastra Films.
// Les champs marqués [À COMPLÉTER] attendent les informations définitives du client
// (description de l'association, coordonnées, fondateurs, photos).

export const nav = [
  { label: 'Accueil', href: '/' },
  { label: 'Costumes', href: '/costumes' },
  { label: 'Bandes démo', href: '/bandes-demo' },
  { label: 'Fondateurs', href: '/fondateurs' },
  { label: 'Galerie', href: '/galerie' },
]

export const hero = {
  kicker: 'Association de production audiovisuelle',
  title: 'Dynastra',
  titleAccent: 'Films',
  tagline:
    "Fiction historique, location de costumes d'époque et bandes démo tournées avec du matériel de cinéma.",
  ctaPrimary: { label: 'Nos services', href: '/costumes' },
  ctaSecondary: { label: 'Nous contacter', href: '/contact' },
  locations: ['Paris', 'Lille', 'Normandie'],
  backdrop: '/assets/galerie-brume.jpg', // plan d'ambiance derrière les braises
}

export const association = {
  index: '01',
  eyebrow: "L'association",
  title: "Raconter l'Histoire,\nimage après image.",
  paragraphs: [
    "Dynastra Films est une association de production audiovisuelle créée par trois comédiens passionnés de cinéma. Nous produisons des courts-métrages et accompagnons également les créateurs à travers différents services : réalisation de bandes démo pour comédiens, location de costumes et d'accessoires historiques, et mise en relation avec des partenaires pour leurs tournages.",
    "Notre objectif : rendre la création audiovisuelle plus accessible, tout en développant des projets ambitieux et de qualité.",
  ],
  stats: [
    { value: '1901', label: 'Association loi' },
    { value: '3', label: 'Villes' },
    { value: '2', label: 'Services phares' },
  ],
}

export const services = [
  {
    id: 'costumes',
    index: 'Service 01',
    number: '01',
    title: 'Location de costumes',
    subtitle: 'Seconde Guerre mondiale',
    description:
      "Tenues, uniformes et accessoires d'époque — Seconde Guerre mondiale. Pièces sourcées pour la fiction, la reconstitution et la photographie. Catalogue détaillé à venir.",
    cta: 'Voir le catalogue',
    image: '/assets/costume-uniforme.jpg',
  },
  {
    id: 'bandes-demo',
    index: 'Service 02',
    number: '02',
    title: 'Bandes démo comédiens',
    subtitle: 'Matériel & costumes pro',
    description:
      'Se filmer avec du matériel et des costumes professionnels, à prix accessible. Séances sur place à Paris, Lille et en Normandie, encadrées par l’association.',
    cta: 'En savoir plus',
    image: '/assets/materiel-tournage.jpg',
  },
]

export const founders = {
  index: '03',
  eyebrow: 'Les fondateurs',
  title: 'Celles et ceux qui portent le projet',
  intro:
    "[À COMPLÉTER — noms, rôles et courtes biographies des fondateurs. Ajoutez leurs portraits dans /public/assets.]",
  people: [
    { name: 'Fondateur·rice 01', role: 'Direction & production', bio: '[Biographie à venir.]' },
    { name: 'Fondateur·rice 02', role: 'Image & réalisation', bio: '[Biographie à venir.]' },
    { name: 'Fondateur·rice 03', role: 'Costumes & reconstitution', bio: '[Biographie à venir.]' },
  ],
}

export const gallery = {
  index: '02',
  eyebrow: 'En images',
  title: 'Sur le tournage',
  note: 'Photos de l’association à intégrer.',
  // Quand les vraies photos seront fournies, renseignez `src` (chemin /assets/...)
  // et le placeholder disparaît automatiquement.
  items: [
    { caption: 'Dans la brume', src: '/assets/galerie-brume.jpg' },
    { caption: 'Scène de nuit', src: '/assets/galerie-scene-nuit.jpg' },
    { caption: 'En extérieur', src: '/assets/galerie-cheval.jpg' },
    { caption: 'Sur le plateau', src: '/assets/galerie-bureau.jpg' },
    { caption: 'Action', src: '/assets/galerie-clap.jpg' },
    { caption: 'Costumes', src: '/assets/costume-uniforme.jpg' },
  ],
}

export const footer = {
  name: 'Dynastra Films',
  legal: 'Association loi 1901 · Production audiovisuelle',
  cta: { label: "Discuter d'un projet", href: '/contact' },
  email: '[email de contact à préciser]',
}
