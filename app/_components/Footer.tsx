import { Section } from "./modules/Section";

export default function Footer() {
  return (
    <footer className="bg-card">
      <Section className="py-6 sm:py-8">
        <p className="text-muted-foreground text-xs sm:text-sm max-sm:text-center">@Copyright 2024 Luc Rousseau - All rights reserved</p>
      </Section>
    </footer>
  );
}
