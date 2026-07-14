// Contenu éditorial du site Dynastra Films.
// Les champs marqués [À COMPLÉTER] attendent les informations définitives du client.

export const nav = [
  { label: 'Accueil', href: '/' },
  { label: 'Projets', href: '/projets' },
  { label: 'Location', href: '/location' },
  { label: 'Bandes démo', href: '/bandes-demo' },
  { label: 'Équipe', href: '/equipe' },
  { label: 'Galerie', href: '/galerie' },
]

export const hero = {
  kicker: 'Association de production audiovisuelle',
  title: 'Dynastra',
  titleAccent: 'Films',
  tagline:
    "Fiction historique, location de costumes d'époque et bandes démo tournées avec du matériel de cinéma.",
  ctaPrimary: { label: 'Nos projets', href: '/projets' },
  ctaSecondary: { label: 'Nous contacter', href: '/contact' },
  locations: ['Paris', 'Lille', 'Normandie'],
  backdrop: '/assets/galerie-brume.jpg',
}

export const association = {
  index: '01',
  eyebrow: "L'association",
  title: "Raconter l'Histoire,\nimage après image.",
  paragraphs: [
    "Dynastra Films est une association de production audiovisuelle créée par trois comédiens passionnés de cinéma. Nous produisons des courts-métrages et accompagnons également les créateurs à travers différents services : réalisation de bandes démo pour comédiens, location de costumes, d'accessoires et de véhicules d'époque, et mise en relation avec des partenaires pour leurs tournages.",
    "Notre objectif : rendre la création audiovisuelle plus accessible, tout en développant des projets ambitieux et de qualité.",
  ],
  stats: [
    { value: '1901', label: 'Association loi' },
    { value: '3', label: 'Villes' },
    { value: '3', label: 'Catégories location' },
  ],
}

export const rental = {
  index: '02',
  eyebrow: 'Location',
  title: 'Costumes, accessoires & véhicules d\'époque',
  intro:
    'Notre catalogue de location est organisé en trois catégories pour faciliter vos recherches. Pièces sourcées pour la fiction, la reconstitution et la photographie.',
}

export const rentalCategories = [
  {
    id: 'costumes',
    index: 'Location 01',
    number: '01',
    title: 'Costumes',
    subtitle: 'Seconde Guerre mondiale',
    description:
      "Tenues, uniformes et habits civils d'époque — Seconde Guerre mondiale. Pièces sourcées pour la fiction, la reconstitution et la photographie. Catalogue détaillé à venir.",
    cta: 'Voir les costumes',
    image: '/assets/costume-uniforme.jpg',
  },
  {
    id: 'accessoires',
    index: 'Location 02',
    number: '02',
    title: 'Accessoires',
    subtitle: 'Équipements & objets d\'époque',
    description:
      "Casques, armes factices, équipements militaires, objets du quotidien et accessoires de scène. Complétez vos costumes et vos décors avec des pièces authentiques ou reconstituées.",
    cta: 'Voir les accessoires',
    image: '/assets/galerie-bureau.jpg',
  },
  {
    id: 'vehicules',
    index: 'Location 03',
    number: '03',
    title: 'Véhicules',
    subtitle: 'Partenariats avec collectionneurs',
    description:
      "Véhicules d'époque mis à disposition via nos partenariats avec des collectionneurs privés. Jeeps, camions militaires, automobiles civiles des années 40… Catalogue en cours de constitution.",
    cta: 'Voir les véhicules',
    image: '/assets/galerie-cheval.jpg',
  },
]

export const services = [
  {
    id: 'location',
    index: 'Service 01',
    number: '01',
    title: 'Location',
    subtitle: 'Costumes · Accessoires · Véhicules',
    description:
      "Location de costumes, d'accessoires et de véhicules d'époque pour vos tournages, reconstitutions et shootings photo.",
    cta: 'Découvrir la location',
    image: '/assets/costume-uniforme.jpg',
    href: '/location',
  },
  {
    id: 'bandes-demo',
    index: 'Service 02',
    number: '02',
    title: 'Bandes démo comédiens',
    subtitle: 'Matériel & costumes pro',
    description:
      "Se filmer avec du matériel et des costumes professionnels, à prix accessible. Séances sur place à Paris, Lille et en Normandie, encadrées par l'association.",
    cta: 'En savoir plus',
    image: '/assets/materiel-tournage.jpg',
    href: '/bandes-demo',
  },
]

export const projects = {
  index: '03',
  eyebrow: 'Nos projets',
  title: 'Productions & créations',
  intro:
    "Découvrez les projets portés par l'association — courts-métrages, fictions historiques et créations collectives.",
  items: [
    {
      id: 'projet-01',
      title: '[Nom du premier projet — À COMPLÉTER]',
      year: '2025',
      type: 'Court-métrage',
      description:
        "[Description du projet : synopsis, contexte, équipe… À compléter par le client.]",
      images: ['/assets/galerie-scene-nuit.jpg', '/assets/galerie-clap.jpg'],
      status: 'En production',
    },
  ],
}

export const founders = {
  index: '04',
  eyebrow: 'Le bureau',
  title: 'Président·e, trésorier·ère & secrétaire',
  intro:
    "L'association est portée par son bureau fondateur. Chaque membre apporte son expertise pour faire vivre les projets Dynastra Films.",
  people: [
    {
      name: '[Prénom Nom — À COMPLÉTER]',
      role: 'Président·e',
      bio: '[Biographie du·de la président·e — À COMPLÉTER.]',
      portrait: null,
    },
    {
      name: '[Prénom Nom — À COMPLÉTER]',
      role: 'Trésorier·ère',
      bio: '[Biographie du·de la trésorier·ère — À COMPLÉTER.]',
      portrait: null,
    },
    {
      name: '[Prénom Nom — À COMPLÉTER]',
      role: 'Secrétaire',
      bio: '[Biographie du·de la secrétaire — À COMPLÉTER.]',
      portrait: null,
    },
  ],
}

export const members = {
  index: '05',
  eyebrow: 'Les adhérents',
  title: 'Membres de l\'association',
  intro:
    "Tous les adhérents qui font vivre Dynastra Films au quotidien — comédiens, techniciens, passionnés d'histoire.",
  people: [
    {
      name: '[Adhérent·e 01 — À COMPLÉTER]',
      role: 'Comédien·ne',
      portrait: null,
    },
    {
      name: '[Adhérent·e 02 — À COMPLÉTER]',
      role: 'Technicien·ne image',
      portrait: null,
    },
    {
      name: '[Adhérent·e 03 — À COMPLÉTER]',
      role: 'Costumier·ère',
      portrait: null,
    },
  ],
}

export const adhesion = {
  index: '06',
  eyebrow: 'Adhésion',
  title: 'Rejoindre Dynastra Films',
  intro:
    "Dynastra Films mise sur une adhésion sélective pour garantir la qualité et l'engagement de chaque membre. Un processus d'intégration sera mis en place prochainement.",
  comingSoon: true,
  comingSoonText:
    "Le formulaire de demande d'adhésion et le parcours de sélection seront disponibles prochainement. En attendant, contactez-nous pour exprimer votre intérêt.",
  features: [
    'Processus de candidature en ligne',
    'Évaluation des compétences et de la motivation',
    'Intégration progressive au sein de l\'association',
  ],
}

export const legal = {
  title: 'Mentions légales',
  sections: [
    {
      heading: 'Éditeur du site',
      content: [
        { label: 'Raison sociale', value: 'Dynastra Films' },
        { label: 'Forme juridique', value: 'Association loi 1901' },
        { label: 'Numéro RNA', value: '[À COMPLÉTER]' },
        { label: 'Numéro SIREN', value: '[À COMPLÉTER]' },
        { label: 'Siège social', value: '[Adresse du siège social — À COMPLÉTER]' },
        { label: 'Date de parution', value: '[Date de parution — À COMPLÉTER]' },
        { label: 'Directeur·rice de publication', value: '[Nom du·de la président·e — À COMPLÉTER]' },
        { label: 'Contact', value: '[email de contact à préciser]' },
      ],
    },
    {
      heading: 'Hébergement',
      content: [
        { label: 'Hébergeur', value: '[Nom de l\'hébergeur — À COMPLÉTER]' },
        { label: 'Adresse', value: '[Adresse de l\'hébergeur — À COMPLÉTER]' },
      ],
    },
    {
      heading: 'Propriété intellectuelle',
      content: [
        {
          label: null,
          value:
            "L'ensemble des contenus présents sur ce site (textes, images, vidéos, logos) est la propriété de Dynastra Films ou de ses partenaires. Toute reproduction, même partielle, est interdite sans autorisation préalable.",
        },
      ],
    },
    {
      heading: 'Données personnelles',
      content: [
        {
          label: null,
          value:
            "Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles. Pour exercer ces droits, contactez l'association à l'adresse indiquée ci-dessus.",
        },
      ],
    },
  ],
}

export const gallery = {
  index: '07',
  eyebrow: 'En images',
  title: 'Sur le tournage',
  note: "Photos de l'association à intégrer.",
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
