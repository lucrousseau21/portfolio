"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import {
  ProjectCategory,
  ProjectSubcategory,
  CATEGORIES,
  SUBCATEGORIES,
} from "@/lib/projects";

export type WorksFilterBarProps = {
  selectedCategory: ProjectCategory | null;
  selectedSubcategory: ProjectSubcategory | null;
  firstSelected: "category" | "subcategory" | null;
  onSelectCategory: (cat: ProjectCategory) => void;
  onSelectSubcategory: (sub: ProjectSubcategory) => void;
  onDeselectCategory: () => void;
  onDeselectSubcategory: () => void;
  onClearAll: () => void;
};

export function WorksFilterBar({
  selectedCategory,
  selectedSubcategory,
  firstSelected,
  onSelectCategory,
  onSelectSubcategory,
  onDeselectCategory,
  onDeselectSubcategory,
  onClearAll,
}: WorksFilterBarProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const isAllSelected = selectedCategory === null && selectedSubcategory === null;
  const isBothSelected = selectedCategory !== null && selectedSubcategory !== null;

  const firstParam = firstSelected === "category" ? selectedCategory : selectedSubcategory;
  const secondParam = firstSelected === "category" ? selectedSubcategory : selectedCategory;
  const handleDeselectFirst =
    firstSelected === "category" ? onDeselectCategory : onDeselectSubcategory;
  const handleDeselectSecond =
    firstSelected === "category" ? onDeselectSubcategory : onDeselectCategory;

  const updateScrollButtons = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 4);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
    }
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [selectedCategory, selectedSubcategory]);

  const scrollSlider = (direction: "left" | "right") => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction === "left" ? -160 : 160,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full flex items-center group/slider">
      {/* Bouton défilement gauche (desktop) */}
      {canScrollLeft && (
        <button
          onClick={() => scrollSlider("left")}
          aria-label="Défiler vers la gauche"
          className="absolute -left-3 z-10 size-7 rounded-full bg-[#26282b]/95 text-white shadow-md flex items-center justify-center hover:bg-[#34373d] transition-all max-md:hidden border border-border/40"
        >
          <ChevronLeft className="size-4" />
        </button>
      )}

      {/* Slider horizontal de pilules */}
      <div
        ref={sliderRef}
        onScroll={updateScrollButtons}
        className="w-full flex items-center gap-2.5 overflow-x-auto py-2 px-1 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {/* Bouton X rond pour tout réinitialiser */}
          {!isAllSelected && (
            <motion.button
              key="reset-x"
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              onClick={onClearAll}
              aria-label="Effacer les filtres"
              className="size-8 sm:size-9 rounded-full bg-[#26282b] hover:bg-[#34373d] text-white flex items-center justify-center shrink-0 transition-colors border border-border/50 cursor-pointer"
            >
              <X className="size-4" strokeWidth={2.5} />
            </motion.button>
          )}

          {/* État 1 : "Tous" actif par défaut (clair / blanc avec texte noir) */}
          {isAllSelected && (
            <motion.button
              key="pill-tous"
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="h-8 sm:h-9 px-4 rounded-full text-xs sm:text-sm font-semibold bg-white text-black shadow-sm shrink-0 flex items-center justify-center cursor-default"
            >
              Tous
            </motion.button>
          )}

          {/* État 4 : Les deux sont sélectionnés -> Capsule avec bulle de gauche arrondie aussi à sa droite */}
          {isBothSelected && (
            <motion.div
              key="capsule-both-selected"
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center rounded-full bg-[#8e95a0] h-8 sm:h-9 shadow-sm shrink-0"
            >
              {/* Premier paramètre (bulle blanche arrondie à gauche ET à droite) */}
              <button
                onClick={handleDeselectFirst}
                title={`Désélectionner ${firstParam}`}
                className="h-full px-4 rounded-full bg-white hover:bg-neutral-100 text-black font-semibold text-xs sm:text-sm flex items-center transition-colors cursor-pointer shadow-xs"
              >
                {firstParam}
              </button>

              {/* Deuxième paramètre (sur fond plus foncé, arrondi à droite) */}
              <button
                onClick={handleDeselectSecond}
                title={`Désélectionner ${secondParam}`}
                className="h-full pl-3 pr-4 rounded-r-full text-black font-semibold text-xs sm:text-sm flex items-center hover:opacity-75 transition-opacity cursor-pointer"
              >
                {secondParam}
              </button>
            </motion.div>
          )}

          {/* État 2 : Catégorie sélectionnée seule (claire / blanche avec texte noir) */}
          {selectedCategory !== null && selectedSubcategory === null && (
            <motion.button
              key={`selected-cat-${selectedCategory}`}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              onClick={onDeselectCategory}
              className="h-8 sm:h-9 px-4 rounded-full text-xs sm:text-sm font-semibold bg-white hover:bg-neutral-100 text-black shadow-sm shrink-0 flex items-center justify-center transition-colors cursor-pointer"
            >
              {selectedCategory}
            </motion.button>
          )}

          {/* État 3 : Sous-catégorie sélectionnée seule (claire / blanche avec texte noir) */}
          {selectedSubcategory !== null && selectedCategory === null && (
            <motion.button
              key={`selected-sub-${selectedSubcategory}`}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              onClick={onDeselectSubcategory}
              className="h-8 sm:h-9 px-4 rounded-full text-xs sm:text-sm font-semibold bg-white hover:bg-neutral-100 text-black shadow-sm shrink-0 flex items-center justify-center transition-colors cursor-pointer"
            >
              {selectedSubcategory}
            </motion.button>
          )}

          {/* Catégories disponibles / compatibles (pilules sombres) */}
          {(isAllSelected || (selectedSubcategory !== null && selectedCategory === null)) &&
            CATEGORIES.map((cat) => (
              <motion.button
                key={`cat-${cat}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                onClick={() => onSelectCategory(cat)}
                className="h-8 sm:h-9 px-4 rounded-full text-xs sm:text-sm font-medium bg-[#26282b] hover:bg-[#34373d] text-white/90 border border-border/50 transition-colors shrink-0 flex items-center justify-center cursor-pointer"
              >
                {cat}
              </motion.button>
            ))}

          {/* Sous-catégories disponibles / compatibles (pilules sombres) */}
          {(isAllSelected || (selectedCategory !== null && selectedSubcategory === null)) &&
            SUBCATEGORIES.map((sub) => (
              <motion.button
                key={`sub-${sub}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                onClick={() => onSelectSubcategory(sub)}
                className="h-8 sm:h-9 px-4 rounded-full text-xs sm:text-sm font-medium bg-[#26282b] hover:bg-[#34373d] text-white/90 border border-border/50 transition-colors shrink-0 flex items-center justify-center cursor-pointer"
              >
                {sub}
              </motion.button>
            ))}
        </AnimatePresence>
      </div>

      {/* Bouton défilement droite (desktop) */}
      {canScrollRight && (
        <button
          onClick={() => scrollSlider("right")}
          aria-label="Défiler vers la droite"
          className="absolute -right-3 z-10 size-7 rounded-full bg-[#26282b]/95 text-white shadow-md flex items-center justify-center hover:bg-[#34373d] transition-all max-md:hidden border border-border/40"
        >
          <ChevronRight className="size-4" />
        </button>
      )}
    </div>
  );
}
