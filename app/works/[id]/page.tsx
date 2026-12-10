import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";
import { Section } from "@/app/_components/modules/Section";
import { Spacing } from "@/app/_components/modules/Spacing";
import { Code } from "@/app/_components/modules/Code";
import { GithubIcon } from "@/app/_components/icons/GithubIcon";
import {
  FormattedParagraph,
  getCategoryBadgeClass,
} from "@/app/_components/modules/ProjectCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PROJECTS, getProjectById } from "@/lib/projects";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  FolderKanban,
  Layers,
  Sparkles,
  User,
} from "lucide-react";

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return {
      title: "Projet introuvable | Luc Rousseau",
    };
  }

  return {
    title: `${project.title} | Luc Rousseau`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <Spacing size="sm" />

      {/* Bouton retour */}
      <Section className="w-full">
        <Link
          href="/works"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors font-medium group"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Retour aux projets</span>
        </Link>
      </Section>

      <Spacing size="sm" />

      {/* En-tête du projet */}
      <Section className="w-full flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className={cn(
              "text-xs font-medium",
              getCategoryBadgeClass(project.category)
            )}
          >
            {project.category}
          </Badge>
          <Badge variant="outline" className="text-xs font-mono">
            {project.subcategory}
          </Badge>
          {project.isTemplate && (
            <Badge
              variant="secondary"
              className="text-xs flex items-center gap-1 border border-border/70"
            >
              <Sparkles className="size-3 text-amber-500" />
              Template
            </Badge>
          )}
          <span className="text-xs text-muted-foreground font-mono ml-auto flex items-center gap-1.5">
            <Calendar className="size-3.5" />
            {project.date}
          </span>
        </div>

        <h1 className="font-fredoka text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          {project.title}
        </h1>

        <p className="text-muted-foreground text-sm sm:text-base font-light leading-relaxed max-w-3xl">
          {project.shortDescription}
        </p>

        {(project.url || project.githubUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.url && (
              <Link
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "rounded-xl text-xs sm:text-sm gap-1.5"
                )}
              >
                <span>Visiter le site</span>
                <ArrowUpRight className="size-4" />
              </Link>
            )}
            {project.githubUrl && (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "rounded-xl text-xs sm:text-sm gap-1.5"
                )}
              >
                <GithubIcon size={15} className="text-foreground" />
                <span>Code source</span>
              </Link>
            )}
          </div>
        )}
      </Section>

      <Spacing size="sm" />

      {/* Visuel principal */}
      <Section className="w-full">
        <div
          className={cn(
            "relative w-full h-64 sm:h-80 md:h-[420px] rounded-3xl overflow-hidden border border-border bg-accent/10 shadow-sm",
            project.imageContainerClassName
          )}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            className={cn("object-cover", project.imageClassName)}
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>
      </Section>

      <Spacing size="sm" />

      {/* Informations clés */}
      <Section className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 sm:p-5 rounded-2xl bg-card border border-border flex flex-col gap-1.5">
          <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
            <FolderKanban className="size-3.5" />
            Contexte
          </span>
          <p className="text-sm font-medium text-foreground">
            {project.context ?? `Projet ${project.category}`}
          </p>
        </Card>

        <Card className="p-4 sm:p-5 rounded-2xl bg-card border border-border flex flex-col gap-1.5">
          <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
            <User className="size-3.5" />
            Rôle
          </span>
          <p className="text-sm font-medium text-foreground">
            {project.role ?? `Développement ${project.subcategory}`}
          </p>
        </Card>

        <Card className="p-4 sm:p-5 rounded-2xl bg-card border border-border flex flex-col gap-1.5">
          <span className="text-xs text-muted-foreground flex items-center gap-1.5 font-medium">
            <Layers className="size-3.5" />
            Spécialité & Année
          </span>
          <p className="text-sm font-medium text-foreground">
            {project.subcategory} · {project.date}
          </p>
        </Card>
      </Section>

      <Spacing size="sm" />

      {/* Contenu détaillé : À propos + Points clés + Stack */}
      <Section className="w-full flex flex-col gap-6">
        <Card className="p-6 sm:p-8 rounded-3xl bg-card border border-border flex flex-col gap-4">
          <h2 className="font-fredoka text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            À propos du projet
          </h2>
          <div className="flex flex-col gap-3">
            {project.description.map((paragraph, idx) => (
              <FormattedParagraph
                key={idx}
                text={paragraph}
                className="text-sm sm:text-base"
              />
            ))}
          </div>
        </Card>

        {project.highlights && project.highlights.length > 0 && (
          <Card className="p-6 sm:p-8 rounded-3xl bg-card border border-border flex flex-col gap-4">
            <h2 className="font-fredoka text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
              Points clés & réalisations
            </h2>
            <ul className="flex flex-col gap-3">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed"
                >
                  <CheckCircle2 className="size-4 text-foreground/80 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        <Card className="p-6 sm:p-8 rounded-3xl bg-card border border-border flex flex-col gap-4">
          <h2 className="font-fredoka text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Stack technique
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {project.technologies.map((tech) => (
              <Code key={tech} className="text-xs sm:text-sm px-2.5 py-1">
                {tech}
              </Code>
            ))}
          </div>
        </Card>
      </Section>

      <Spacing size="md" />

      {/* Navigation Projet Précédent / Suivant */}
      <Section className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border/50">
          {prevProject ? (
            <Link
              href={`/works/${prevProject.id}`}
              className="group p-4 sm:p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors flex flex-col gap-1"
            >
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                Projet précédent
              </span>
              <span className="text-sm sm:text-base font-fredoka font-semibold text-foreground line-clamp-1">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextProject ? (
            <Link
              href={`/works/${nextProject.id}`}
              className="group p-4 sm:p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors flex flex-col items-end text-right gap-1"
            >
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                Projet suivant
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="text-sm sm:text-base font-fredoka font-semibold text-foreground line-clamp-1">
                {nextProject.title}
              </span>
            </Link>
          ) : null}
        </div>
      </Section>

      <Spacing size="lg" />

      <Footer />
    </main>
  );
}
