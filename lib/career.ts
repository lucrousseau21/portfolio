export interface FormationItem {
  image: string;
  title: string;
  role: string;
  date: string;
  url: string;
  formation?: boolean;
}

export interface WorkItem {
  image: string;
  title: string;
  role: string;
  date: string;
  url: string;
  formation?: boolean;
  alternance?: boolean;
  stage?: boolean;
}

export const FORMATIONS: FormationItem[] = [
  {
    image:
      "https://github.com/user-attachments/assets/76563150-94b1-40c1-bfa1-9b605dead73a",
    title: "MyDigitalSchool Lille",
    role: "MBA Développeur Full-Stack",
    date: "2025 - 2027",
    url: "https://www.mydigitalschool.com/ecole-web-lille",
  },
  {
    image: "images/logo_iut_lens.png",
    title: "IUT de Lens",
    role: "BUT MMI Parcours Web - Métiers du Multimedia et Internet",
    date: "2022 - 2025",
    url: "https://www.iut-lens.univ-artois.fr/formations/but-mmi",
  },
  {
    image: "images/logo_universite_tours.png",
    title: "Université de Tours",
    role: "Licence Informatique",
    date: "2020 - 2022",
    url: "https://www.univ-tours.fr/formations/licence-sciences-technologies-sante-mention-informatique-parcours-sciences-informatiques",
  },
];

export const EXPERIENCES: WorkItem[] = [
  {
    image: "images/logo_efficienceit.jpg",
    title: "Efficience IT",
    role: "",
    date: "2026",
    url: "https://www.itefficience.com",
    alternance: true,
  },
  {
    image: "images/logo_efficienceit.jpg",
    title: "Efficience IT",
    role: "Développeur front-end avec Next.js et Material UI, manipulation d'API construites avec Symfony",
    date: "2025",
    url: "https://www.itefficience.com",
    stage: true,
  },
  {
    image: "images/logo_gueules-noires.jpg",
    title: "Distillerie Gueules Noires",
    role: "Communication et réalisation d'un site WordPress",
    date: "2024",
    url: "https://www.facebook.com/distillerie.gueules.noires",
    stage: true,
  },
  {
    image: "images/logo_cefim.png",
    title: "CEFIM Tours",
    role: "Semaine découverte des différents métiers de l'informatique",
    date: "2018",
    url: "https://www.cefim.eu",
    stage: true,
  },
];
