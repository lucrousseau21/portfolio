import { Card } from "@/components/ui/card";
import { Section } from "./modules/Section";
import { Badge } from "@/components/ui/badge";
import { Work } from "./modules/Work";
import { Formation } from "./modules/Formation";
import { FORMATIONS, EXPERIENCES } from "@/lib/career";

export const Status = () => {
  return (
    <Section>
      <div className="ps-2 sm:ps-8 pb-4">
        <Badge variant={"outline"}>Career</Badge>
      </div>
      <div className="flex max-md:flex-col items-start gap-4">
        <div className="flex-1 w-full flex flex-col md:flex-row h-full gap-4">
          <Card className="p-4 flex-1 flex flex-col gap-2">
            <p className="ps-2 sm:ps-4 pb-2 text-xl font-semibold first:mt-0">
              Formations
            </p>
            <div className="flex flex-col gap-4">
              {FORMATIONS.map((formation, index) => (
                <Formation key={index} {...formation} />
              ))}
            </div>
          </Card>
          <Card className="p-4 flex-1 flex flex-col gap-2">
            <p className="ps-2 sm:ps-4 pb-2 text-xl font-semibold first:mt-0">
              Expériences
            </p>
            <div className="flex flex-col gap-4">
              {EXPERIENCES.map((work, index) => (
                <Work key={index} {...work} />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Section>
  );
};
