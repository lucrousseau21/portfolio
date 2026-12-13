"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import type { ProjectScreenshot } from "@/lib/projects";
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from "lucide-react";

interface ProjectGalleryProps {
  screenshots: ProjectScreenshot[];
  subtitle?: string;
}

export function ProjectGallery({ screenshots, subtitle }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
        );
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, screenshots.length]);

  const active = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <>
      <Card className="p-6 sm:p-8 rounded-3xl bg-card border border-border flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-fredoka text-xl sm:text-2xl font-semibold tracking-tight text-foreground flex items-center gap-2">
            <Images className="size-5 text-foreground/80 shrink-0" />
            <span>Aperçus de l&apos;application</span>
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {screenshots.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group flex flex-col gap-2.5 text-left rounded-2xl border border-border/80 bg-background/40 p-3 hover:border-primary/30 transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-background/80">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 440px"
                />
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-zinc-900/75 text-white px-2 py-1 text-[11px] font-medium backdrop-blur-sm opacity-85 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="size-3" />
                  <span className="hidden sm:inline">Agrandir</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed px-0.5">
                {shot.caption}
              </p>
            </button>
          ))}
        </div>
      </Card>

      {active && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center gap-4"
          >
            <div className="w-full flex items-center justify-between text-white/80 text-xs sm:text-sm">
              <span className="font-mono">
                {activeIndex + 1} / {screenshots.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Fermer l'aperçu"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 transition-colors"
              >
                <X className="size-4" />
                <span>Fermer</span>
              </button>
            </div>

            <div className="relative flex items-center justify-center w-full">
              {screenshots.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + screenshots.length) % screenshots.length
                    )
                  }
                  aria-label="Capture précédente"
                  className="absolute left-2 sm:left-3 z-10 rounded-full bg-zinc-900/80 hover:bg-zinc-900 text-white p-2 border border-white/15 transition-colors"
                >
                  <ChevronLeft className="size-5" />
                </button>
              )}

              <Image
                src={active.src}
                alt={active.alt}
                width={1440}
                height={900}
                className="max-h-[78vh] w-auto max-w-full rounded-2xl border border-white/15 object-contain bg-zinc-950 shadow-2xl"
              />

              {screenshots.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % screenshots.length)
                  }
                  aria-label="Capture suivante"
                  className="absolute right-2 sm:right-3 z-10 rounded-full bg-zinc-900/80 hover:bg-zinc-900 text-white p-2 border border-white/15 transition-colors"
                >
                  <ChevronRight className="size-5" />
                </button>
              )}
            </div>

            <p className="text-center text-xs sm:text-sm text-zinc-200 max-w-3xl leading-relaxed">
              {active.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
