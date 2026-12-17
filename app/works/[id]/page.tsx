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
import { ProjectGallery } from "@/app/_components/modules/ProjectGallery";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PROJECTS,
  getProjectById,
  getProjectSubcategories,
  getProjectsSortedByDate,
} from "@/lib/projects";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Database,
  FolderKanban,
  Info,
  Layers,
  Sparkles,
  Terminal,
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
  const sortedProjects = getProjectsSortedByDate();
  const projectIndex = sortedProjects.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    notFound();
  }

  const project = sortedProjects[projectIndex];
  const prevProject = projectIndex > 0 ? sortedProjects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < sortedProjects.length - 1
      ? sortedProjects[projectIndex + 1]
      : null;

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
          {getProjectSubcategories(project).map((sub) => (
            <Badge key={sub} variant="outline" className="text-xs font-mono">
              {sub}
            </Badge>
          ))}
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

        {project.urlNote && (
          <p className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2 bg-accent/15 border border-border/80 rounded-xl px-3.5 py-2.5 max-w-3xl">
            <Info className="size-4 shrink-0 mt-0.5 text-foreground/70" />
            <span>{project.urlNote}</span>
          </p>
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
            {getProjectSubcategories(project).join(" · ")} · {project.date}
          </p>
        </Card>
      </Section>

      <Spacing size="sm" />

      {/* Contenu détaillé : À propos + Architecture interne + Points clés + Captures + Stack */}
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

        {project.architecture && (
          <Card className="p-4 sm:p-8 rounded-3xl bg-card border border-border flex flex-col gap-5 sm:gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-fredoka text-xl sm:text-2xl font-semibold tracking-tight text-foreground flex items-center gap-2">
                <Database className="size-5 text-foreground/80 shrink-0" />
                <span>Architecture interne &amp; choix techniques</span>
              </h2>
              <FormattedParagraph
                text={project.architecture.summary}
                className="text-sm sm:text-base"
              />
            </div>

            {project.architecture.flow && project.architecture.flow.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 p-3 sm:p-4 rounded-2xl bg-background/60 border border-border/80">
                {project.architecture.flow.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-xl bg-accent/35 border border-border px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-mono text-foreground">
                      {step}
                    </span>
                    {idx < project.architecture!.flow!.length - 1 && (
                      <ArrowRight className="size-3.5 text-muted-foreground shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-4">
              {project.architecture.sections.map((section) => (
                <div
                  key={section.title}
                  className="rounded-2xl bg-background/50 border border-border/70 p-3.5 sm:p-5 flex flex-col gap-3"
                >
                  <h3 className="font-fredoka text-base sm:text-lg font-semibold text-foreground">
                    {section.title}
                  </h3>
                  <FormattedParagraph text={section.description} className="text-sm" />
                  {section.codeSnippet && (
                    <div className="rounded-xl border border-border bg-zinc-950 text-zinc-100 overflow-hidden">
                      <div className="flex items-center justify-between gap-2 px-3 sm:px-3.5 py-2 border-b border-zinc-800 bg-zinc-900/90 text-xs">
                        <span className="flex items-center gap-1.5 font-mono text-zinc-300 truncate">
                          <Terminal className="size-3.5 text-zinc-400 shrink-0" />
                          <span className="truncate">{section.codeSnippet.filename}</span>
                        </span>
                        <span className="rounded-md bg-zinc-800 px-2 py-0.5 text-[11px] font-mono text-zinc-300 shrink-0">
                          {section.codeSnippet.language}
                        </span>
                      </div>
                      <pre className="p-3 sm:p-4 overflow-x-auto text-[11px] sm:text-xs leading-relaxed font-mono text-zinc-100">
                        <code>{section.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )}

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

        {project.screenshots && project.screenshots.length > 0 && (
          <ProjectGallery
            screenshots={project.screenshots}
            subtitle={project.screenshotsSubtitle}
          />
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
