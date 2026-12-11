export type ProjectCategory = "Ecole" | "Pro" | "Perso";
export type ProjectSubcategory = "Front" | "Back" | "Fullstack";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCodeSnippet {
  filename: string;
  language: string;
  code: string;
}

export interface ProjectArchitectureSection {
  title: string;
  description: string;
  codeSnippet?: ProjectCodeSnippet;
}

export interface ProjectArchitecture {
  summary: string;
  flow?: string[];
  sections: ProjectArchitectureSection[];
}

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
  urlNote?: string;
  githubUrl?: string;
  date: string;
  isTemplate?: boolean;
  role?: string;
  context?: string;
  highlights?: string[];
  screenshots?: ProjectScreenshot[];
  architecture?: ProjectArchitecture;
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
    id: "football-app-supabase",
    title: "Football App — Architecture Backend Supabase",
    shortDescription:
      "Conception d'un backend Supabase (PostgreSQL, Edge Functions Deno, Auth & RLS) pour ingérer, mettre en cache et servir les données de Ligue 1 sans saturer les quotas de l'API externe.",
    description: [
      "Projet réalisé autour d'une problématique backend concrète : exploiter l'API externe football-data.org (soumise à une limite stricte de requêtes) pour proposer les équipes, effectifs et matchs de Ligue 1 sans jamais déclencher d'appel API lors de la navigation des utilisateurs.",
      "L'architecture interne repose sur Supabase : une Edge Function écrite en TypeScript sous Deno (import-equipe.ts) appelle l'API une seule fois côté serveur grâce à des secrets protégés, normalise le JSON imbriqué et alimente la base PostgreSQL via des opérations de bulk upsert idempotentes sur les tables equipe, coache et joueurs.",
      "L'application Next.js lit ensuite uniquement la base Supabase côté serveur avec @supabase/ssr, un middleware de rafraîchissement de session, Supabase Auth et des politiques Row Level Security (RLS) isolant les équipes favorites de chaque utilisateur.",
    ],
    category: "Ecole",
    subcategory: "Back",
    technologies: [
      "Supabase",
      "PostgreSQL",
      "Edge Functions",
      "Deno",
      "Row Level Security",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
    ],
    image: "/images/footballapp-teams.png",
    imageAlt:
      "Aperçu de Football App — Liste des 18 équipes de Ligue 1 alimentée depuis Supabase",
    imageClassName: "object-cover object-top",
    imageContainerClassName: "bg-white",
    url: "https://footballappluc.vercel.app",
    urlNote:
      "Le lien de démo s'appuie sur l'offre gratuite Supabase et peut se mettre en veille après une période d'inactivité. Des captures d'écran de l'application sont disponibles ci-dessous.",
    githubUrl: "https://github.com/lucrousseau21/footballapp",
    date: "2025 - 2026",
    isTemplate: false,
    context: "Projet école — Architecture Backend & Supabase (MyDigitalSchool)",
    role: "Développeur Back-end & Supabase",
    highlights: [
      "Ingestion unique des données Ligue 1 (18 équipes, entraîneurs, effectifs et 306 matchs) via Supabase Edge Functions (Deno) pour contourner les limites de requêtes de l'API football-data.org.",
      "Normalisation d'un payload JSON imbriqué et insertion idempotente par lots (bulk upsert avec onConflict: 'id') dans l'ordre des clés étrangères PostgreSQL.",
      "Modélisation d'un schéma relationnel de 6 tables (equipe, joueurs, coache, matchs, favorite_teams, profiles) avec index et contraintes d'intégrité.",
      "Sécurisation des favoris au niveau base de données via Row Level Security (RLS) avec auth.uid() = user_id, contrainte UNIQUE(user_id, team_id) et suppression en cascade.",
      "Découplage complet entre le front Next.js (@supabase/ssr, middleware de session, Server Actions) et l'API externe, avec jointure en mémoire par Map pour éviter les requêtes N+1.",
    ],
    architecture: {
      summary:
        "L'objectif principal du projet était la couche interne : transformer une API tierce limitée en un socle de données persistant, relationnel et sécurisé dans Supabase, afin que toutes les pages de l'application interrogent uniquement PostgreSQL.",
      flow: [
        "API football-data.org (v4)",
        "Supabase Edge Function (Deno)",
        "PostgreSQL (Bulk Upsert & FK)",
        "Next.js SSR (@supabase/ssr + RLS)",
      ],
      sections: [
        {
          title: "1. Ingestion unique par Edge Function Deno (cache anti-rate-limit)",
          description:
            "Pour éviter d'épuiser le quota de football-data.org à chaque visite, l'API externe n'est jamais appelée par le client ni par les pages Next.js. La Edge Function import-equipe.ts tourne côté Supabase sous Deno, lit les secrets serveur (EXTERNAL_API_KEY et SUPABASE_SERVICE_ROLE_KEY), récupère l'intégralité des 18 clubs de Ligue 1 en un seul appel, découpe le JSON imbriqué en trois lots et exécute des bulk upserts idempotents (onConflict: 'id') en respectant l'ordre des clés étrangères (equipe -> coache -> joueurs).",
          codeSnippet: {
            filename: "supabase/functions/import-equipe.ts",
            language: "TypeScript (Deno)",
            code: `const COMPETITION_CODE = 'FL1';
const API_URL = \`https://api.football-data.org/v4/competitions/\${COMPETITION_CODE}/teams\`;

const apiResponse = await fetch(API_URL, {
  method: 'GET',
  headers: { 'X-Auth-Token': externalApiKey, 'Content-Type': 'application/json' }
});
const { teams: teamsList } = await apiResponse.json();

// Découpage du payload imbriqué vers les 3 tables relationnelles
for (const team of teamsList) {
  equipesToUpsert.push({
    id: team.id, name: team.name, shortName: team.shortName, tla: team.tla,
    crest: team.crest, venue: team.venue, clubcolors: team.clubColors,
    lastupdated: new Date().toISOString()
  });
  if (team.coach?.id) {
    coachesToUpsert.push({
      id: team.coach.id, equipe_id: team.id,
      name: team.coach.name, nationality: team.coach.nationality, dateOfBirth: team.coach.dateOfBirth
    });
  }
  team.squad?.forEach((player: any) => {
    joueursToUpsert.push({
      id: player.id, equipe_id: team.id, name: player.name,
      position: player.position, dateOfBirth: player.dateOfBirth, nationality: player.nationality
    });
  });
}

// Upserts idempotents par lots dans l'ordre des clés étrangères
await supabase.from('equipe').upsert(equipesToUpsert, { onConflict: 'id' });
await supabase.from('coache').upsert(coachesToUpsert, { onConflict: 'id' });
await supabase.from('joueurs').upsert(joueursToUpsert, { onConflict: 'id' });`,
          },
        },
        {
          title: "2. Modélisation relationnelle PostgreSQL (6 tables)",
          description:
            "Le schéma PostgreSQL sépare les entités pour requêter efficacement chaque vue : equipe sert de pivot central (avec horodatage lastupdated), reliée aux tables joueurs et coache par equipe_id, ainsi qu'à matchs via deux clés étrangères (home_team_id et away_team_id) pour les 306 rencontres de la saison. Les tables favorite_teams et profiles se rattachent directement à auth.users.",
          codeSnippet: {
            filename: "schema.sql",
            language: "PostgreSQL",
            code: `CREATE TABLE public.equipe (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text, shortName text, venue text, tla text, crest text,
  address text, website text, founded integer, clubcolors text,
  lastupdated timestamp without time zone
);

CREATE TABLE public.joueurs (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  equipe_id bigint REFERENCES public.equipe(id),
  name text, position text, dateOfBirth date, nationality text
);

CREATE TABLE public.coache (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  equipe_id bigint REFERENCES public.equipe(id),
  name text, nationality text, dateOfBirth date
);

CREATE TABLE public.matchs (
  id integer PRIMARY KEY,
  competition_code text, season integer, utc_date timestamp with time zone,
  status text, matchday integer, stage text,
  home_team_id integer REFERENCES public.equipe(id),
  away_team_id integer REFERENCES public.equipe(id),
  home_score integer, away_score integer, winner text,
  last_updated timestamp with time zone
);

CREATE TABLE public.favorite_teams (
  id bigint PRIMARY KEY DEFAULT nextval('favorite_teams_id_seq'::regclass),
  user_id uuid NOT NULL REFERENCES auth.users(id),
  team_id integer NOT NULL REFERENCES public.equipe(id),
  created_at timestamp with time zone NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  email text, display_name text, avatar_url text,
  updated_at timestamp with time zone
);`,
          },
        },
        {
          title: "3. Authentification SSR et isolation par Row Level Security (RLS)",
          description:
            "La table favorite_teams porte une contrainte d'unicité UNIQUE(user_id, team_id), des suppressions en cascade et deux index dédiés. Les politiques Row Level Security (RLS) imposent auth.uid() = user_id pour toute lecture, insertion ou suppression. Côté Next.js, le middleware (src/middleware.ts avec @supabase/ssr) rafraîchit la session utilisateur et les Server Actions valident supabase.auth.getUser() côté serveur.",
          codeSnippet: {
            filename: "supabase/migrations/create_favorite_teams.sql",
            language: "SQL (RLS)",
            code: `CREATE TABLE IF NOT EXISTS favorite_teams (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  team_id INTEGER NOT NULL REFERENCES equipe(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id, team_id)
);

CREATE INDEX IF NOT EXISTS idx_favorite_teams_user_id ON favorite_teams(user_id);
CREATE INDEX IF NOT EXISTS idx_favorite_teams_team_id ON favorite_teams(team_id);

ALTER TABLE favorite_teams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own favorite teams"
  ON favorite_teams FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own favorite teams"
  ON favorite_teams FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own favorite teams"
  ON favorite_teams FOR DELETE USING (auth.uid() = user_id);`,
          },
        },
        {
          title: "4. Lecture serveur optimisée sans requêtes N+1",
          description:
            "Dans les Server Components Next.js (src/app/page.tsx et src/app/matchs/page.tsx), les matchs sont lus directement depuis PostgreSQL, les identifiants des équipes concernées sont dédupliqués dans un Set, puis résolus en une seule requête groupée .in('id', Array.from(teamIds)) indexée en mémoire via une Map. L'accueil détecte automatiquement la journée la plus proche de la date courante et filtre les matchs selon les favoris de l'utilisateur connecté.",
        },
      ],
    },
    screenshots: [
      {
        src: "/images/footballapp-teams.png",
        alt: "Page Équipes — Grille des 18 clubs de Ligue 1",
        caption:
          "Page Équipes (/teams) — Lecture directe de la table equipe (18 clubs de Ligue 1, blasons, stades, année de fondation et bouton favoris).",
      },
      {
        src: "/images/footballapp-matchs.png",
        alt: "Page Matchs — 306 matchs filtrables par journée",
        caption:
          "Page Matchs (/matchs) — Affichage des 306 rencontres stockées dans matchs avec scores enrichis depuis equipe et filtre par journée.",
      },
      {
        src: "/images/footballapp-team-detail.png",
        alt: "Fiche d'équipe Paris Saint-Germain FC avec entraîneur",
        caption:
          "Fiche équipe (/teams/[id]) — Détails du club (equipe) et de son entraîneur (coache) reliés par clé étrangère.",
      },
      {
        src: "/images/footballapp-squad.png",
        alt: "Effectif complet d'une équipe filtrable par poste",
        caption:
          "Effectif (/teams/[id]) — Liste des joueurs issue de la table joueurs avec filtrage interactif par poste.",
      },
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
