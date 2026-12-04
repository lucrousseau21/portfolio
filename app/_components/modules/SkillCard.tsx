import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

export type SkillCardProps = {
  icon: ReactNode;
  title: string;
  children: ReactNode;
};

export function SkillCard({ icon, title, children }: SkillCardProps) {
  return (
    <Card className="p-3 bg-accent/10 hover:bg-accent/30 transition-colors group flex gap-4 flex-1 rounded-2xl">
      <div className="flex flex-col gap-2 flex-1">
        <div className="flex gap-4 sm:gap-6 items-center">
          {icon}
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">{title}</h3>
        </div>
        <p className="text-sm text-muted-foreground">{children}</p>
      </div>
    </Card>
  );
}
