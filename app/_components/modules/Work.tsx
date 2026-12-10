import { Badge } from "@/components/ui/badge";
import { WorkItem } from "@/lib/career";
import Link from "next/link";
import Image from "next/image";

export type WorkProps = WorkItem;

export const Work = (props: WorkProps) => {
  return (
    <Link
      href={props.url}
      className="flex w-full items-center gap-3 sm:gap-4 hover:bg-accent/50 transition-colors p-2 rounded-2xl"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Image
        src={props.image}
        alt={props.title}
        width={40}
        height={40}
        className="w-10 h-10 object-contain rounded-md shrink-0"
      />
      <div className="mr-auto min-w-0 flex-1">
        <div>
          {(props.formation || props.alternance || props.stage) && (
            <div className="flex flex-wrap items-center gap-1.5">
              {props.formation && <Badge variant="outline">Formation</Badge>}
              {props.stage && <Badge variant="outline">Stage</Badge>}
              {props.alternance && <Badge variant="outline">Alternance</Badge>}
            </div>
          )}
          <p className="text-sm sm:text-base font-semibold">{props.title}</p>
        </div>
        <p className="text-xs text-muted-foreground">{props.role}</p>
      </div>
      <div className="text-xs text-end text-muted-foreground shrink-0 whitespace-nowrap flex flex-col">
        {Array.isArray(props.date) ? (
          props.date.map((d, index) => <span key={index}>{d}</span>)
        ) : (
          <span>{props.date}</span>
        )}
      </div>
    </Link>
  );
};
