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
  sortDate: string;
  isTemplate?: boolean;
  role?: string;
  context?: string;
  highlights?: string[];
  screenshots?: ProjectScreenshot[];
  screenshotsSubtitle?: string;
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
    date: "Juin 2024",
    sortDate: "2024-06-01",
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
    date: "Jan. 2024",
    sortDate: "2024-01-15",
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
    date: "Déc. 2024",
    sortDate: "2024-12-18",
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
    date: "Jan. 2026",
    sortDate: "2026-01-15",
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
    screenshotsSubtitle:
      "Captures réalisées sur l'application déployée pour conserver un aperçu permanent même si l'instance gratuite Supabase se met en veille.",
  },
  {
    id: "coros-extended",
    title: "COROS Extended — Dashboard Biométrique & PWA",
    shortDescription:
      "Tableau de bord biométrique et d'entraînement inspiré de Whoop/Bevel, connecté au serveur officiel COROS MCP en OAuth 2.1 + PKCE, installable en PWA et doté d'une archive privée chiffrée sur Neon PostgreSQL.",
    description: [
      "Application web et PWA installable sur iOS et Android dédiée à l'analyse biométrique et sportive pour montres COROS : 3 anneaux quotidiens (Sommeil, Récupération avec VFC/FC repos, Effort 0–21), suivi biologie & stress 24h, charge d'entraînement (CTL/ATL, VO2max, prédictions EvoLab), détail de séances, plans et import de tracés GPX/KML.",
      "Développée avec Next.js 16, React 19, TypeScript, Tailwind CSS v4, Shadcn UI, Recharts et une interface Liquid Glass UI sur mesure (effets de verre, canvas physique et Three.js), elle propose un Mode Démo complet dès l'ouverture et se connecte au serveur officiel COROS MCP en OAuth 2.1 + PKCE avec jetons chiffrés AES-256-GCM dans un cookie HttpOnly.",
      "Pour allier ouverture publique et historique long terme privé, l'application fonctionne en 100 % stateless pour tout visiteur connecté, tout en embarquant un mode « propriétaire » vérifié côté serveur (COROS_OWNER_ID) qui active une archive personnelle chiffrée sur Neon PostgreSQL.",
    ],
    category: "Perso",
    subcategory: "Fullstack",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Liquid Glass UI",
      "Recharts",
      "COROS MCP",
      "OAuth 2.1",
      "PKCE",
      "Neon PostgreSQL",
      "AES-256-GCM",
      "PWA",
    ],
    image: "/images/coros-today.png",
    imageAlt:
      "Aperçu du mode démo de COROS Extended — Tableau de bord biométrique et anneaux Sommeil, Récupération, Effort",
    imageClassName: "object-cover object-top",
    imageContainerClassName: "bg-[#080A0E]",
    url: "https://coros-extended.vercel.app",
    urlNote:
      "Un mode démo réaliste est actif immédiatement sans compte COROS. La connexion OAuth reste 100 % stateless pour les visiteurs externes ; l'archive historique Neon PostgreSQL est strictement réservée au propriétaire.",
    githubUrl: "https://github.com/lucrousseau21/coros-extended",
    date: "Déc. 2026",
    sortDate: "2026-12-13",
    isTemplate: false,
    context: "Projet personnel Fullstack — Biométrie, MCP & Architecture Privée",
    role: "Développeur Fullstack",
    highlights: [
      "Interface sombre Liquid Glass UI (Next.js 16, Tailwind CSS v4, Shadcn UI, Recharts, Three.js) installable en PWA plein écran sur iOS et Android avec Mode Démo immédiat.",
      "Intégration du serveur officiel COROS MCP (34 outils) via OAuth 2.1 + PKCE avec enregistrement dynamique de client et cookies HttpOnly chiffrés en AES-256-GCM.",
      "Mode « propriétaire » vérifié côté serveur (src/lib/coros/owner.ts) comparant l'identifiant COROS de la session à COROS_OWNER_ID : accès 403 aux routes d'archive pour tout autre utilisateur.",
      "Archive historique privée sur Neon PostgreSQL (@neondatabase/serverless) étendant la fenêtre de consultation de 30 jours à 365 jours, avec chiffrement applicatif AES-256-GCM et pseudonymisation HMAC-SHA256.",
      "Synchronisation incrémentale et backfill historique par tranches de 31 jours compatibles avec les timeouts serverless Vercel, évitant les appels MCP redondants sur les dates déjà archivées.",
    ],
    architecture: {
      summary:
        "Le projet combine une expérience PWA ouverte (Mode Démo + connexion COROS MCP stateless pour tous) avec une couche serveur privée pensée pour un unique propriétaire : chiffrement applicatif des données de santé et archivage long terme dans Neon PostgreSQL.",
      flow: [
        "Next.js 16 + Liquid Glass UI (PWA)",
        "OAuth 2.1 + PKCE (Cookie AES-256-GCM)",
        "Serveur officiel COROS MCP",
        "Check COROS_OWNER_ID -> Neon PostgreSQL chiffré",
      ],
      sections: [
        {
          title: "1. Frontend PWA, Liquid Glass UI & Mode Démo immédiat",
          description:
            "L'interface s'appuie sur Next.js 16, React 19, Tailwind CSS v4, Shadcn UI (@base-ui/react), Recharts et un système Liquid Glass UI dédié (surfaces vitrées, contrôles physiques sur canvas et Three.js). Un Service Worker (public/sw.js) et un manifeste (src/app/manifest.ts) permettent l'installation en PWA plein écran. Sans session active, /api/coros/dashboard génère instantanément un jeu de données réaliste (buildDemoDashboard) couvrant toutes les vues : Aujourd'hui, Biologie, Effort, Plans et Explorateur MCP.",
        },
        {
          title: "2. Connexion officielle COROS MCP en OAuth 2.1 + PKCE (stateless)",
          description:
            "Plutôt que de stocker des identifiants COROS, l'application implémente le flux OAuth 2.1 + PKCE avec enregistrement dynamique de client sur les serveurs officiels COROS MCP (Europe mcpeu.coros.com, US, CN, Global), en mode Web 1-clic ou lien externe compatible PWA. Les jetons OAuth sont chiffrés côté serveur en AES-256-GCM (src/lib/coros/session-crypto.ts) dans un cookie HttpOnly découpé en chunks et renouvelés automatiquement. Tout utilisateur externe peut connecter sa montre sans qu'aucune donnée ne soit stockée en base.",
        },
        {
          title: "3. Mode « Propriétaire » : verrouillage serveur sur un seul compte",
          description:
            "Pour garantir que seule l'instance personnelle du propriétaire accède à la base de données, src/lib/coros/owner.ts extrait l'identifiant COROS de la session (depuis le JWT ou via une empreinte de profil issue de queryUserInfo) et le compare côté serveur à la variable d'environnement COROS_OWNER_ID. Si la correspondance échoue, les endpoints /api/coros/archive/* renvoient systématiquement une erreur HTTP 403 et le tableau de bord bascule en mode 100 % stateless.",
          codeSnippet: {
            filename: "src/lib/coros/owner.ts",
            language: "TypeScript",
            code: `export async function resolveOwnerContext(
  session: CorosTokenSession,
  client?: CorosMcpClient,
): Promise<OwnerContext> {
  const ownerConfigured = isOwnerConfigured();
  const missingArchiveConfig = getMissingArchiveConfig();
  const archiveReady = missingArchiveConfig.length === 0;

  // Résolution de l'ID COROS (JWT ou empreinte queryUserInfo)
  const { userId, updatedSession, mutated } = await resolveSessionUserId(
    session,
    client,
  );
  const isOwner =
    ownerConfigured && isOwnerUserId(userId, process.env.COROS_OWNER_ID);

  return {
    userId,
    updatedSession,
    sessionMutated: mutated,
    isOwner,
    ownerConfigured,
    archiveReady,
    missingArchiveConfig,
  };
}`,
          },
        },
        {
          title: "4. Archive privée Neon PostgreSQL chiffrée & pourquoi ce choix",
          description:
            "Pourquoi ajouter Neon alors que COROS MCP fournit déjà les données ? Le serveur MCP limite la fenêtre d'interrogation à quelques jours glissants (7 à 14 jours pour la VFC/sommeil, 30 jours max). Avec Neon PostgreSQL (@neondatabase/serverless), le propriétaire débloque un historique consultable jusqu'à 365 jours (maxDays = archiveActive ? 365 : 30), un backfill par tranches de 31 jours adapté aux timeouts Vercel, et un chargement instantané des dates passées sans rappeler l'API COROS. Réserver cette base au seul propriétaire évite de stocker des données de santé tierces (zéro risque RGPD multi-utilisateurs, quota Neon maîtrisé), tout en protégeant ses propres données au repos : chaque payload JSON est chiffré en AES-256-GCM côté application (COROS_DATA_ENCRYPTION_KEY) et l'identifiant est pseudonymisé par HMAC-SHA256.",
          codeSnippet: {
            filename: "db/neon-schema.sql & src/lib/db/archive-crypto.ts",
            language: "SQL / TypeScript",
            code: `-- Schéma Neon PostgreSQL : payloads chiffrés AES-256-GCM (v1:<base64url>)
CREATE TABLE IF NOT EXISTS coros_daily_records (
  owner_hash TEXT NOT NULL,      -- HMAC-SHA256(key, "coros-owner:" + userId)
  record_date TEXT NOT NULL,
  payload_enc TEXT NOT NULL,     -- Données sommeil, VFC, FC, stress, charge chiffrées
  has_sleep BOOLEAN NOT NULL DEFAULT FALSE,
  has_hrv BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (owner_hash, record_date)
);

CREATE TABLE IF NOT EXISTS coros_activities (
  owner_hash TEXT NOT NULL,
  label_id TEXT NOT NULL,
  activity_date TEXT NOT NULL,
  sport_type INTEGER NOT NULL,
  payload_enc TEXT NOT NULL,
  detail_enc TEXT,
  PRIMARY KEY (owner_hash, label_id)
);

// Chiffrement applicatif avant insertion dans Neon (AES-256-GCM + tag d'authentification)
export function encryptArchivePayload(value: unknown, key: Buffer): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ciphertext = Buffer.concat([
    cipher.update(Buffer.from(JSON.stringify(value), "utf8")),
    cipher.final(),
  ]);
  return \`v1:\${Buffer.concat([iv, cipher.getAuthTag(), ciphertext]).toString("base64url")}\`;
}`,
          },
        },
      ],
    },
    screenshots: [
      {
        src: "/images/coros-today.png",
        alt: "Mode Démo COROS Extended — Vue Aujourd'hui et anneaux biométriques",
        caption:
          "Vue Aujourd'hui (Mode Démo) — Anneaux Sommeil, Récupération et Effort, briefing quotidien et moniteur Santé & Vitals.",
      },
      {
        src: "/images/coros-biologie.png",
        alt: "Mode Démo COROS Extended — Onglet Biologie, Récupération et VFC",
        caption:
          "Biologie & Récupération (Mode Démo) — Suivi 7 jours de la VFC nocturne avec plage normale COROS, FC repos et courbe VFC intra-nuit.",
      },
      {
        src: "/images/coros-effort.png",
        alt: "Mode Démo COROS Extended — Onglet Effort, Charge et Fitness Lab",
        caption:
          "Effort & Fitness Lab (Mode Démo) — Charge d'entraînement (CTL/ATL), VO2max, seuils physiologiques et prédictions EvoLab (5 km au Marathon).",
      },
      {
        src: "/images/coros-activites.png",
        alt: "Mode Démo COROS Extended — Liste des activités multi-sports filtrables",
        caption:
          "Activités (Mode Démo) — Historique multi-sports filtrable (Course, Trail, Piste, Cyclisme, Musculation) avec indice Strain et métriques clés.",
      },
    ],
    screenshotsSubtitle:
      "Captures réalisées exclusivement en Mode Démo (données d'exemple), le compte connecté et l'archive Neon PostgreSQL étant strictement privés.",
  },
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}

export function getProjectsSortedByDate(): Project[] {
  return [...PROJECTS].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}
