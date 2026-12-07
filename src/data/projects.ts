import { FilterValue, MonographProject, ProfileData } from '../types';

export const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Tout' },
  { value: 'systems', label: 'Systems & AI' },
  { value: 'commerce', label: 'Commerce & Logistics' },
  { value: 'product', label: 'Product & 3D' },
];

export const PROJECTS: MonographProject[] = [
  {
    id: 'ouest-dynamics',
    index: '01',
    title: 'Ouest Dynamics',
    year: '2026',
    category: 'systems',
    categoryLabel: 'Systems & AI',
    role: 'Fondateur & Architecte',
    context: 'Agence Digitale & IA',
    status: 'Actif',
    summary:
      "Structuration d'une agence digitale articulée autour de quatre pôles — branding, développement web, mobile et croissance — propulsée par des pipelines d'automatisation IA internes. Le socle accélère la livraison digitale tout en garantissant une cohérence systématique des interfaces.",
    stack: 'GEMINI API / N8N / REACT / CLOUDFLARE / DESIGN TOKENS W3C',
    techPoints: [
      "Conception d'une architecture de production hybride reliant direction artistique et exécution logicielle.",
      "Déploiement de workflows automatisés (triage, génération de livrables structurés, suivi client) avec politique stricte de confidentialité.",
      "Standardisation des interfaces via un système de design tokens JSON réutilisable sur web et mobile.",
    ],
    links: [
      { label: '[ Dépôt GitHub ]', url: 'https://github.com/Kalel225', external: true },
      { label: '[ Démo Live ]', url: 'https://engineering-odyssey.dev/#ouest-dynamics', external: true },
    ],
  },
  {
    id: 'lign',
    index: '02',
    title: 'LIGN',
    year: '2026',
    category: 'commerce',
    categoryLabel: 'Commerce & Logistics',
    role: 'Lead Fullstack & Product',
    context: 'E-Commerce B2C — Abidjan',
    status: 'En production',
    summary:
      "Plateforme e-commerce B2C conçue pour le marché abidjanais avec un parcours d'achat épuré et un paiement hybride sécurisé (30 % d'acompte / 70 % à la livraison). La remise en main propre est validée par code OTP automatisé, réduisant les annulations au dernier kilomètre.",
    stack: 'NODE.JS / REACT / MONGODB / WEBHOOKS / PAIEMENT MOBILE & OTP',
    techPoints: [
      "Implémentation d'un tunnel de commande hybride réduisant le taux d'annulation à la livraison.",
      "Automatisation de la validation de livraison par webhook et vérification OTP côté livreur et client.",
      "Tableau de bord opérationnel pour le suivi des statuts de commandes et l'édition de reçus.",
    ],
    links: [
      { label: '[ Dépôt GitHub ]', url: 'https://github.com/Kalel225', external: true },
      { label: '[ Démo Live ]', url: 'https://engineering-odyssey.dev/#lign', external: true },
    ],
  },
  {
    id: 'kloset',
    index: '03',
    title: 'Kloset',
    year: '2026',
    category: 'commerce',
    categoryLabel: 'Commerce & Logistics',
    role: 'Co-fondateur & Product Designer',
    context: 'Marketplace Hybride — Grand Abidjan',
    status: 'Lancement',
    summary:
      "Marketplace hybride B2C/C2C dédiée aux articles neufs et de seconde main sur le Grand Abidjan, pensée sans création de compte obligatoire pour les acheteurs. Elle s'appuie sur une logistique porte-à-porte intégrée avec paiement à la livraison (Cash on Delivery).",
    stack: 'PRODUCT ARCHITECTURE / FULLSTACK WEB / LOGISTIQUE COD / UI SYSTEM',
    techPoints: [
      "Suppression de la friction d'inscription pour les acheteurs et vendeurs particuliers dès la mise en ligne.",
      "Modèle opérationnel hybride combinant stock propre au lancement et intégration progressive de vendeurs tiers.",
      "Supervision logistique de bout en bout avec paiement à la livraison (Cash on Delivery) sur le Grand Abidjan.",
    ],
    links: [
      { label: '[ Dépôt GitHub ]', url: 'https://github.com/Kalel225', external: true },
      { label: '[ Démo Live ]', url: 'https://engineering-odyssey.dev/#kloset', external: true },
    ],
  },
  {
    id: 'od-01',
    index: '04',
    title: 'OD-01',
    year: '2026',
    category: 'product',
    categoryLabel: 'Product & 3D',
    role: 'Design & Développement Front-End',
    context: 'Prototype E-Commerce 3D',
    status: 'Prototype',
    summary:
      "Exploration d'une boutique streetwear minimaliste où le catalogue entier s'affiche sous forme de grille orthogonale silencieuse. Chaque pièce s'inspecte en volume grâce à une vue produit interactive en temps réel sans alourdir la navigation.",
    stack: 'THREE.JS / REACT / TAILWIND CSS / DESIGN SYSTEM BRUTALISTE',
    techPoints: [
      "Interface sans navigation superflue mettant directement les pièces au centre de l'écran.",
      "Intégration d'une vue produit interactive permettant d'inspecter les volumes et textures.",
      "Chargement rapide grâce à l'optimisation des maillages et des transitions linéaires.",
    ],
    links: [
      { label: '[ Dépôt GitHub ]', url: 'https://github.com/Kalel225', external: true },
      { label: '[ Démo Live ]', url: 'https://engineering-odyssey.dev/#od-01', external: true },
    ],
  },
];

export const PROFILE_DATA: ProfileData = {
  fullName: 'Carl Elie Aka',
  handle: 'Kalel',
  headline: 'Systems, Cloud & Product Architecture',
  location: "Abidjan, Côte d'Ivoire",
  timezone: 'UTC+0',
  email: 'aceproworks@gmail.com',
  phone: '+225 07 10 52 51 02',
  githubUrl: 'https://github.com/Kalel225',
  linkedinUrl: 'https://linkedin.com/in/carl-elie-a',
  portfolioDomain: 'engineering-odyssey.dev',
  introTitle: 'Architecture de systèmes, infrastructures cloud & produits digitaux.',
  approach:
    "Basé à Abidjan, je conçois des architectures logicielles robustes, des plateformes e-commerce adaptées aux réalités opérationnelles locales et des workflows d'automatisation IA. Mon travail relie la rigueur des systèmes et réseaux à une exécution produit épurée.",
  domains: [
    {
      label: 'Systèmes & Cloud',
      detail: 'Linux (Debian), Docker, conteneurisation, déploiement continu et durcissement.',
    },
    {
      label: 'Réseaux & Sécurité',
      detail: 'Routage, switching (Cisco CCNA), MikroTik, déploiement LAN/Wi-Fi, VLAN et VPN.',
    },
    {
      label: 'Développement Full-Stack',
      detail: 'JavaScript (ES6+), React.js, Node.js, PHP, HTML5/CSS3, Sass, MySQL, MongoDB, API REST & Webhooks.',
    },
    {
      label: 'Produit, UI/UX & IA',
      detail: 'Figma, Design Systems, Git/GitHub, intégration Gemini API, n8n et agents métier.',
    },
  ],
  experiences: [
    {
      organization: 'Sancofa Agency',
      location: 'Abidjan',
      role: 'Développeur Web',
      period: '2024 – 2025',
      highlights: [
        "Conception d'applications web full-stack (React.js, Node.js, PHP/MySQL) et intégration d'API REST.",
        'Optimisation des requêtes MySQL/MongoDB, intégration fidèle de maquettes Figma et gestion Git/GitHub.',
      ],
    },
    {
      organization: 'KTN SARL',
      location: 'Abidjan',
      role: 'Développeur Junior & Déploiement Réseau',
      period: '2023 – 2024',
      highlights: [
        "Développement d'interfaces web responsives et modulaires (HTML5, CSS3, Bootstrap 5, JavaScript).",
        'Étude, déploiement et sécurisation du réseau local sans fil (Wi-Fi), maintenance préventive et support interne.',
      ],
    },
  ],
  education: [
    {
      institution: "Université des Pôles d'Excellence (UPES)",
      location: 'Abidjan',
      degree: 'Licence Sciences Informatiques (Ingénierie des Systèmes)',
      period: '2025 – En cours',
    },
    {
      institution: 'Groupe EDHEG',
      location: 'Cocody',
      degree: 'DUT en Informatique Appliquée',
      period: '2022 – 2024',
    },
    {
      institution: 'Collège Saint Brice Provincial',
      location: 'Abobo',
      degree: 'Baccalauréat Scientifique (Série D)',
      period: '2022 – 2023',
    },
  ],
  certifications: [
    {
      title: 'Google AI Professional Certificate',
      issuer: 'Coursera',
      year: '2026',
      detail: "Ingénierie de prompts, création d'agents (Gems), prototypage d'applications IA et synthèse documentaire.",
    },
    {
      title: 'Préparation Cisco CCNA',
      issuer: 'Skillgate Groupe',
      year: '2025',
      detail: 'Routage, commutation, protocoles IPv4/IPv6, VLANs et sécurisation des flux réseau.',
    },
    {
      title: 'Spécialisations en cours',
      issuer: 'Coursera',
      year: '2026',
      detail: 'Google Project Management, Google UX Design, IBM Full-Stack JavaScript Developer.',
    },
  ],
  languages: [
    'Français — Langue maternelle (professionnel fluide)',
    'Anglais — Technique (documentation, spécifications et veille)',
  ],
};
