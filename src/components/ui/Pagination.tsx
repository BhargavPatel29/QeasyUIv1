import React from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { solidColors, type ColorName } from "@/utils/colors";

export type PaginationAppearance = "joined" | "separated" | "soft" | "simple" | "minimal";

interface PaginationProps {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
    appearance?: PaginationAppearance;
    size?: "sm" | "md" | "lg";
    color?: ColorName;
    pill?: boolean;
    showFirstLast?: boolean; // « and » buttons
    showLabels?: boolean; // "Prev" and "Next" text next to the arrows
    siblings?: number; // Page numbers shown on each side of the current one
    className?: string;
}

const sizes = { sm: "h-6 min-w-6 text-[length:var(--font-size-xs)]", md: "h-[30px] min-w-[30px] text-[length:var(--font-size-sm)]", lg: "h-10 min-w-10 text-[length:var(--font-size-md)]" };
const iconSizes = { sm: 12, md: 14, lg: 16 };

// Page numbers with "..." where pages are skipped
const getPages = (page: number, total: number, siblings: number): (number | "...")[] => {
    const pages: (number | "...")[] = [];
    const start = Math.max(2, page - siblings);
    const end = Math.min(total - 1, page + siblings);
    pages.push(1);
    if (start > 2) pages.push("...");
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < total - 1) pages.push("...");
    if (total > 1) pages.push(total);
    return pages;
};

const Pagination: React.FC<PaginationProps> = ({
    page,
    totalPages,
    onChange,
    appearance = "joined",
    size = "md",
    color = "primary",
    pill = false,
    showFirstLast = false,
    showLabels = false,
    siblings = 1,
    className = "",
}) => {
    const isJoined = appearance === "joined";
    const go = (target: number) => onChange(Math.min(totalPages, Math.max(1, target)));

    const buttonClass = (active = false) =>
        cn(
            "flex cursor-pointer items-center justify-center gap-1 px-2 font-medium tabular-nums transition-colors disabled:cursor-not-allowed disabled:opacity-40",
            sizes[size],
            isJoined ? "-ml-px border first:ml-0" : pill ? "rounded-full" : "rounded",
            isJoined && (pill ? "first:rounded-l-full last:rounded-r-full" : "first:rounded-l last:rounded-r"),
            appearance === "separated" && "border",
            active
                ? cn(solidColors[color], "relative z-10 font-semibold")
                : cn(
                      "text-ink",
                      appearance === "soft" ? "bg-surface-muted hover:bg-surface-tint" : "bg-white hover:bg-surface-subtle",
                      (isJoined || appearance === "separated") && "border-line",
                      appearance === "minimal" && "bg-transparent"
                  )
        );

    const arrow = (label: string, target: number, disabled: boolean, content: React.ReactNode) => (
        <button type="button" title={label} disabled={disabled} onClick={() => go(target)} className={buttonClass()}>
            {content}
        </button>
    );

    const icon = iconSizes[size];
    const prev = arrow("Previous", page - 1, page <= 1, <><ChevronLeft size={icon} />{showLabels && "Prev"}</>);
    const next = arrow("Next", page + 1, page >= totalPages, <>{showLabels && "Next"}<ChevronRight size={icon} /></>);
    const first = showFirstLast && arrow("First", 1, page <= 1, <ChevronsLeft size={icon} />);
    const last = showFirstLast && arrow("Last", totalPages, page >= totalPages, <ChevronsRight size={icon} />);

    if (appearance === "simple") {
        return (
            <div className={cn("flex items-center gap-2", className)}>
                {first}
                {prev}
                <span className="px-1 text-[length:var(--font-size-sm)] text-ink-muted">
                    Page <b className="text-ink">{page}</b> of <b className="text-ink">{totalPages}</b>
                </span>
                {next}
                {last}
            </div>
        );
    }

    return (
        <nav className={cn("flex items-center", !isJoined && "gap-1", className)} aria-label="Pages">
            {first}
            {prev}
            {getPages(page, totalPages, siblings).map((item, i) =>
                item === "..." ? (
                    <span key={`dots-${i}`} className={cn(buttonClass(), "cursor-default hover:bg-transparent")}>
                        ...
                    </span>
                ) : (
                    <button key={item} type="button" onClick={() => go(item)} className={buttonClass(item === page)}>
                        {item}
                    </button>
                )
            )}
            {next}
            {last}
        </nav>
    );
};

export { Pagination };
export default Pagination;
