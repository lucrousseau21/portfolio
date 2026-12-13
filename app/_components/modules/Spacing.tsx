import { cn } from "@/lib/utils";

export type SpacingProps = {
    size ?: "sm" | "md" | "lg";
}

export const Spacing = ({size = "md"}: SpacingProps) => {
    return <div className={cn({
        "h-6 sm:h-8 lg:h-16": size === "sm",
        "h-10 sm:h-14 lg:h-24": size === "md",
        "h-16 sm:h-24 lg:h-32": size === "lg",
    })}/>;
}