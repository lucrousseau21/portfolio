export type ProjectCategory = "Ecole" | "Pro" | "Perso";
export type ProjectSubcategory = "Front" | "Back" | "Fullstack";

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  description: string[];
  category: ProjectCategory;
  subcategory: ProjectSubcategory;
  technologies: string[];
  image: string;
  imageAlt: string;
  imageClassName?: string;
  imageContainerClassName?: string;
  url?: string;
  githubUrl?: string;
  date: string;
  isTemplate?: boolean;
  role?: string;
  context?: string;
  highlights?: string[];
}

export const CATEGORIES: ProjectCategory[] = ["Ecole", "Pro", "Perso"];
export const SUBCATEGORIES: ProjectSubcategory[] = ["Front", "Back", "Fullstack"];

export const PROJECTS: Project[] = [
  {
    id: "stage-gueules-noires",
    title: "Stage chez Gueules Noires",
    shortDescription: "Communication et développement du site WordPress pour la distillerie Gueules Noires.",
    description: [
      "Lors de ce stage, j'ai pu réaliser la communication et le site WordPress de la distillerie.",
      "Un stage très inspirant qui m'a permis de développer pour un projet réel avec des échanges constants avec le commanditaire.",
      "J'ai pu expérimenter plusieurs casquettes du développement WordPress comme la gestion d'une boutique en ligne avec WooCommerce, la gestion d'un blog mais aussi la mise en page avec un module de bloc, ici Divi."
    ],
    category: "Pro",
    subcategory: "Fullstack",
    technologies: ["WordPress", "WooCommerce", "Divi", "PHP", "CSS"],
    image: "/images/IllustrationStageGN.png",
    imageAlt: "Illustration de mon stage chez Gueules Noires",
    url: "https://www.facebook.com/distillerie.gueules.noires",
    date: "2024",
    isTemplate: false,
    context: "Stage en entreprise — Distillerie Gueules Noires",
    role: "Développeur Web & Communication",
    highlights: [
      "Conception et mise en page complète du site vitrine et e-commerce sous WordPress avec Divi.",
      "Mise en place et configuration de la boutique en ligne via WooCommerce.",
      "Gestion éditoriale du blog et accompagnement sur la communication digitale avec le commanditaire.",
    ],
  },
  {
    id: "initiation-scss-animation",
    title: "Initiation au SCSS et à l’animation dans les sites web",
    shortDescription: "Projet immersif d'exposition fictive avec animations interactives fluides.",
    description: [
      "Ce projet de groupe institutionnel a permis d’apprendre comment fonctionnait l’animation des sites internet à l’aide d’outils comme GSAP ou ScrollTrigger mais nous a aussi initié au SCSS.",
      "Le but était de proposer un site interactif pour une exposition fictive."
    ],
    category: "Ecole",
    subcategory: "Front",
    technologies: ["GSAP", "ScrollTrigger", "SCSS", "JavaScript", "HTML5"],
    image: "/images/IllustrationProjetIntegration.png",
    imageAlt: "Illustration du projet d'initiation SCSS et animations GSAP",
    date: "2023 - 2024",
    isTemplate: false,
    context: "Projet institutionnel en groupe (IUT)",
    role: "Intégrateur & Développeur Front-end",
    highlights: [
      "Découverte et structuration modulaire des feuilles de style avec le préprocesseur SCSS.",
      "Création d'animations synchronisées au défilement grâce à GSAP et ScrollTrigger.",
      "Mise en scène interactive et narrative autour d'une exposition photographique fictive.",
    ],
  },
  {
    id: "la-grande-histoire-du-mac",
    title: "La grande histoire du Mac",
    shortDescription:
      "Site one-page animé retraçant par décennie l'histoire du Mac d'Apple, réalisé en 3 jours.",
    description: [
      "Projet universitaire de trois jours mené en collaboration avec la spécialité Multimédia de la formation, dans le but de concevoir un site one-page animé retraçant l'histoire du Mac d'Apple par décennie.",
      "Développé avec Next.js et Tailwind CSS, le site s'appuie sur GSAP et AOS pour orchestrer des animations fluides au défilement et une mise en scène immersive de chaque époque.",
    ],
    category: "Ecole",
    subcategory: "Front",
    technologies: ["Next.js", "Tailwind CSS", "GSAP", "AOS"],
    image: "/images/IllustrationMacintosh.png",
    imageAlt: "Capture d'écran du site La grande histoire du Mac",
    imageClassName: "object-contain",
    imageContainerClassName: "bg-white",
    url: "https://macintosh-eta.vercel.app/",
    githubUrl: "https://github.com/lucrousseau21/macintosh",
    date: "2024",
    isTemplate: false,
    context: "Projet universitaire en groupe (3 jours — collaboration Multimédia)",
    role: "Développeur Front-end",
    highlights: [
      "Réalisation en équipe de 4 (développement & multimédia) d'une exposition virtuelle one-page sur 3 jours.",
      "Intégration d'une frise chronologique par décennie (1980 à 2010) avec Next.js et Tailwind CSS.",
      "Orchestration d'animations interactives et fluides au scroll avec GSAP (dont un objet 3D synchronisé au défilement) et AOS.",
    ],
  },
  {
    id: "template-api-microservices",
    title: "Architecture API REST & Microservices",
    shortDescription: "Conception d'une API backend résiliente avec authentification JWT, cache Redis et conteneurisation Docker.",
    description: [
      "Conception et déploiement d'une architecture backend haute performance pour la centralisation de flux de données et de services tiers.",
      "Mise en place d'une authentification sécurisée par JWT, contrôle d'accès basé sur les rôles (RBAC), validation de schémas de données et limitation de requêtes (rate limiting).",
      "Optimisation drastique des temps de réponse grâce à un cache mémoire Redis et automatisation du déploiement avec Docker et bases PostgreSQL."
    ],
    category: "Pro",
    subcategory: "Back",
    technologies: ["Laravel", "PostgreSQL", "Docker", "Redis", "Swagger", "PHP"],
    image: "/images/fond1-min.jpg",
    imageAlt: "Architecture backend d'API REST et microservices",
    githubUrl: "https://github.com/lucrousseau21",
    date: "2024 - 2025",
    isTemplate: true,
    context: "Projet professionnel — Architecture Backend",
    role: "Développeur Back-end",
    highlights: [
      "Authentification sécurisée par JWT avec contrôle d'accès basé sur les rôles (RBAC).",
      "Mise en cache des requêtes critiques via Redis et documentation OpenAPI/Swagger.",
      "Conteneurisation complète de l'environnement avec Docker et PostgreSQL.",
    ],
  },
  {
    id: "template-ecommerce-headless",
    title: "Plateforme E-Commerce Headless & Analytics",
    shortDescription: "Solution e-commerce complète avec catalogue réactif, gestion d'état et tunnel de paiement Stripe.",
    description: [
      "Développement d'une application e-commerce ultra-réactive combinant une vitrine moderne et un tableau de bord d'administration en temps réel.",
      "Mise en œuvre d'un panier d'achat interactif avec gestion d'état globale, intégration sécurisée de Stripe Checkout et traitement des webhooks de facturation.",
      "Espace back-office avec visualisation dynamique des indicateurs clés (chiffre d'affaires, commandes récentes, taux de conversion) et gestion des stocks."
    ],
    category: "Perso",
    subcategory: "Fullstack",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "Stripe"],
    image: "/images/IMG_2548-min.jpg",
    imageAlt: "Plateforme E-Commerce Headless et Dashboard",
    githubUrl: "https://github.com/lucrousseau21",
    date: "2025",
    isTemplate: true,
    context: "Projet personnel Fullstack",
    role: "Développeur Fullstack",
    highlights: [
      "Catalogue produit réactif avec panier temps réel et tunnel de paiement Stripe Checkout.",
      "Traitement sécurisé des webhooks et persistance des commandes via Prisma.",
      "Tableau de bord back-office pour le suivi des ventes, stocks et indicateurs clés.",
    ],
  },
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
