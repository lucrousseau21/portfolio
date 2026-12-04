import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Image from "next/image";

export const ContactCard = (props: {
  image: string;
  mediumImage: string;
  name: string;
  description: string;
  url?: string;
  className?: string;
}) => {
  return (
    <Link
      href={props.url ?? ""}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("w-full", props.className)}
    >
      <Card className="p-3 bg-accent/10 hover:bg-accent/30 transition-colors group flex items-center gap-3 sm:gap-4 rounded-2xl">
        <div className="relative shrink-0">
          <Image
            src={props.image}
            alt={props.name}
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-contain"
          />
          <Image
            src={props.mediumImage}
            alt={props.name}
            width={16}
            height={16}
            className="w-4 h-4 absolute -bottom-1 -right-1 rounded-full object-contain"
          />
        </div>
        <div className="mr-auto min-w-0 flex-1">
          <div>
            <p className="text-sm sm:text-base font-semibold break-all sm:break-normal">
              {props.name}
            </p>
          </div>
          <p className="text-xs text-muted-foreground">{props.description}</p>
        </div>
        <ArrowUpRight
          className="shrink-0 mr-1 sm:mr-4 group-hover:translate-x-1 sm:group-hover:translate-x-2 group-hover:-translate-y-1 sm:group-hover:-translate-y-2 transition-transform"
          size={16}
        />
      </Card>
    </Link>
  );
};
