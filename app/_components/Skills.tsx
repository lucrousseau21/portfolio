import { Badge } from "@/components/ui/badge";
import { Section } from "./modules/Section";
import { ReactLogo } from "./icons/ReactLogo";
import { Code } from "./modules/Code";
import { TailwindLogo } from "./icons/TailwindLogo";
import { LaravelLogo } from "./icons/LaravelLogo";
import { SkillCard } from "./modules/SkillCard";
import { Card } from "@/components/ui/card";

export const Skills = () => {
  return (
    <Section className="flex flex-col items-start gap-4">
      <Card className="p-4 rounded-3xl w-full">
        <div className="ps-2 sm:ps-4 pb-4">
          <Badge variant={"outline"}>Skills</Badge>
          <h2 className="pb-2 text-xl font-semibold first:mt-0">
            J&apos;adore travailler sur...
          </h2>
        </div>

        <div className="flex max-md:flex-col gap-4">
          <SkillCard icon={<ReactLogo size={42} />} title="React">
            Mon framework préféré est <Code>React</Code>. J&apos;utilise aussi{" "}
            <Code>Next.js</Code> en backend comme en frontend.
          </SkillCard>

          <SkillCard icon={<LaravelLogo size={42} />} title="Laravel">
            J&apos;ai réalisé plusieurs projets avec ce framework <Code>PHP</Code>{" "}
            lors de ma formation, dont la manipulation d&apos;<Code>API</Code>
          </SkillCard>

          <SkillCard icon={<TailwindLogo size={42} />} title="Tailwind">
            Je peux <i>rapidement</i> créer un <i>magnifique</i> site !
            J&apos;affectionne également <Code>shadcn/ui</Code> pour les
            composants.
          </SkillCard>
        </div>
      </Card>
    </Section>
  );
};
