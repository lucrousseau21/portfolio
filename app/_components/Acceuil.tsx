import { Section } from "./modules/Section";
import Image from "next/image";
import { Code } from "./modules/Code";

export const Acceuil = () => {
  return (
    <Section className="flex max-lg:flex-col items-center lg:items-start gap-8 sm:gap-12 lg:gap-24 xl:gap-32">
      <div className="flex-[2] flex flex-col gap-2 w-full">
        <h2 className="font-caption text-3xl sm:text-4xl lg:text-5xl text-primary">
          Luc Rousseau
        </h2>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-caption">
          Étudiant Web Développeur
        </h3>
        <p className="text-sm sm:text-base leading-relaxed">
          Futur développeur web. <br />
          En première année de{" "}
          <Code className="inline">
            MBA Développeur Full-Stack à MyDigitalSchool
          </Code>
          , je suis actuellement à la recherche d&apos;une alternance pour
          finaliser ma dernière année du diplôme.
        </p>
      </div>
      <div className="flex-[1] w-full flex justify-center lg:justify-end">
        <Image
          src="images/portrait2.jpg"
          alt="image luc rousseau"
          width={500}
          height={300}
          className="w-full h-auto max-w-[240px] sm:max-w-xs rounded-3xl"
        />
      </div>
    </Section>
  );
};
