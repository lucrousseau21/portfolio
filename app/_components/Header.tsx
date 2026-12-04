import { buttonVariants } from "@/components/ui/button";
import { GithubIcon } from "./icons/GithubIcon";
import { Section } from "./modules/Section";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { LinkedinIcon } from "./icons/LinkedinIcon";

export const Header = () => {
  return (
    <header className="sticky top-0 py-3 sm:py-4 backdrop-blur-xl bg-background/80 z-50">
      <Section className="flex items-center">
        <div className="flex items-baseline gap-3 sm:gap-6">
          <h1 className="font-fredoka font-light tracking-tight text-xl leading-none">
            <Link href="/">
              <b className="font-medium">luc</b>rousseau
            </Link>
          </h1>
          <nav className="flex items-baseline gap-1 sm:gap-2">
            <Link
              href="/works"
              className="px-2.5 py-1 rounded-full text-xs font-medium leading-none text-muted-foreground hover:text-foreground hover:bg-accent/20 transition-colors"
            >
              Projets
            </Link>
          </nav>
        </div>
        <div className="flex-1" />
        <ul className="flex items-center gap-2">
          <Link
            href="https://github.com/lucrousseau21"
            className={cn(buttonVariants({ variant: "outline" }), "size-8 sm:size-6")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon size={16} className="text-foreground" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/luc-rousseau/"
            className={cn(buttonVariants({ variant: "outline" }), "size-8 sm:size-6")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinIcon size={16} className="text-foreground" />
          </Link>
        </ul>
      </Section>
    </header>
  );
};
