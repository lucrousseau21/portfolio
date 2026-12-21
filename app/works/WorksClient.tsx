"use client";

import { useState, useMemo } from "react";
import { Header } from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";
import { Section } from "@/app/_components/modules/Section";
import { Spacing } from "@/app/_components/modules/Spacing";
import { ProjectCard } from "@/app/_components/modules/ProjectCard";
import { WorksFilterBar } from "@/app/_components/modules/WorksFilterBar";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ProjectCategory,
  ProjectSubcategory,
  getProjectSubcategories,
  getProjectsSortedByDate,
} from "@/lib/projects";
import { RotateCcw, SearchX } from "lucide-react";

export function WorksClient() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<ProjectSubcategory | null>(null);
  // Enregistre l'ordre de sélection pour placer le premier paramètre à gauche et le second à droite
  const [firstSelected, setFirstSelected] = useState<"category" | "subcategory" | null>(null);

  const filteredProjects = useMemo(() => {
    return getProjectsSortedByDate().filter((project) => {
      const matchCategory = selectedCategory === null || project.category === selectedCategory;
      const matchSubcategory =
        selectedSubcategory === null ||
        getProjectSubcategories(project).includes(selectedSubcategory);
      return matchCategory && matchSubcategory;
    });
  }, [selectedCategory, selectedSubcategory]);

  const handleSelectCategory = (cat: ProjectCategory) => {
    if (selectedSubcategory === null) {
      setFirstSelected("category");
    }
    setSelectedCategory(cat);
  };

  const handleSelectSubcategory = (sub: ProjectSubcategory) => {
    if (selectedCategory === null) {
      setFirstSelected("subcategory");
    }
    setSelectedSubcategory(sub);
  };

  const handleClearAll = () => {
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setFirstSelected(null);
  };

  const handleDeselectCategory = () => {
    setSelectedCategory(null);
    setFirstSelected(selectedSubcategory !== null ? "subcategory" : null);
  };

  const handleDeselectSubcategory = () => {
    setSelectedSubcategory(null);
    setFirstSelected(selectedCategory !== null ? "category" : null);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <Spacing size="sm" />

      {/* Hero / Grand Titre */}
      <Section className="w-full">
        <div className="flex flex-col gap-2">
          <h1 className="font-fredoka text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Mes projets
          </h1>

          <p className="text-muted-foreground text-sm sm:text-base font-light">
            Découvrez une sélection de mes réalisations académiques, professionnelles et
            personnelles. Filtrez par catégorie et spécialité pour explorer mon travail.
          </p>
        </div>
      </Section>

      <Spacing size="sm" />

      {/* Barre de Filtres style Spotify adaptée à la DA du site */}
      <Section className="w-full">
        <WorksFilterBar
          selectedCategory={selectedCategory}
          selectedSubcategory={selectedSubcategory}
          firstSelected={firstSelected}
          onSelectCategory={handleSelectCategory}
          onSelectSubcategory={handleSelectSubcategory}
          onDeselectCategory={handleDeselectCategory}
          onDeselectSubcategory={handleDeselectSubcategory}
          onClearAll={handleClearAll}
        />
      </Section>

      <Spacing size="sm" />

      {/* Liste des projets déléguée au composant modulaire ProjectCard */}
      <Section className="w-full flex flex-col gap-6">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))
        ) : (
          <Card className="p-8 sm:p-12 text-center rounded-3xl bg-card border border-border flex flex-col items-center justify-center gap-4">
            <div className="size-14 rounded-full bg-accent/20 flex items-center justify-center text-muted-foreground">
              <SearchX className="size-7" />
            </div>

            <div className="flex flex-col gap-1 max-w-md">
              <h3 className="text-lg font-semibold font-fredoka text-foreground">
                Aucun projet trouvé
              </h3>
              <p className="text-sm text-muted-foreground">
                Aucun projet ne correspond actuellement à la combinaison{" "}
                {selectedCategory && (
                  <span className="font-semibold text-foreground">
                    Catégorie : {selectedCategory}
                  </span>
                )}
                {selectedCategory && selectedSubcategory && " et "}
                {selectedSubcategory && (
                  <span className="font-semibold text-foreground">
                    Spécialité : {selectedSubcategory}
                  </span>
                )}
                .
              </p>
            </div>

            <button
              onClick={handleClearAll}
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "rounded-2xl text-xs gap-2 mt-2"
              )}
            >
              <RotateCcw className="size-3.5" />
              <span>Voir tous les projets</span>
            </button>
          </Card>
        )}
      </Section>

      <Spacing size="lg" />

      <Footer />
    </main>
  );
}
