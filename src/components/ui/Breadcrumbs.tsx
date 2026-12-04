import React, { useState } from "react";
import { ChevronRight, Home, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

export interface BreadcrumbItem {
    label: string;
    icon?: LucideIcon;
    onClick?: () => void;
}

export type BreadcrumbAppearance = "plain" | "soft" | "bordered" | "pills" | "arrows";

interface BreadcrumbsProps {
    items: BreadcrumbItem[]; // The last item is the current page
    separator?: "chevron" | "slash" | "dot" | "arrow" | "dash";
    appearance?: BreadcrumbAppearance;
    showHome?: boolean; // Home icon before the first item
    maxItems?: number; // Hide the middle items behind "..." when there are more
    size?: "sm" | "md" | "lg";
    className?: string;
}

const textSizes = { sm: "text-[length:var(--font-size-xs)]", md: "text-[length:var(--font-size-base)]", lg: "text-[length:var(--font-size-lg)]" };

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
    items,
    separator = "chevron",
    appearance = "plain",
    showHome = false,
    maxItems,
    size = "md",
    className = "",
}) => {
    const [expanded, setExpanded] = useState(false);
    const list: (BreadcrumbItem | "...")[] =
        maxItems && !expanded && items.length > maxItems ? [items[0], "...", ...items.slice(items.length - (maxItems - 1))] : items;

    const separatorElement =
        separator === "chevron" ? (
            <ChevronRight size={14} className="shrink-0 text-ink-light" />
        ) : (
            <span className="shrink-0 text-ink-light">{{ slash: "/", dot: "•", arrow: "→", dash: "-" }[separator]}</span>
        );

    const isArrows = appearance === "arrows";

    return (
        <nav aria-label="Breadcrumb" className={className}>
            <ol
                className={cn(
                    "flex flex-wrap items-center",
                    isArrows ? "gap-0" : "gap-1.5",
                    textSizes[size],
                    appearance === "soft" && "w-fit rounded bg-surface-muted px-3 py-1.5",
                    appearance === "bordered" && "w-fit rounded border border-line bg-white px-3 py-1.5"
                )}
            >
                {list.map((item, i) => {
                    const isLast = i === list.length - 1;
                    if (item === "...") {
                        return (
                            <li key="more" className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    title="Show all"
                                    onClick={() => setExpanded(true)}
                                    className="cursor-pointer rounded px-1 text-ink-muted hover:bg-surface-muted"
                                >
                                    ...
                                </button>
                                {separatorElement}
                            </li>
                        );
                    }
                    const Icon = i === 0 && showHome ? Home : item.icon;
                    return (
                        <li key={item.label} className="flex items-center gap-1.5">
                            <button
                                type="button"
                                disabled={isLast}
                                onClick={item.onClick}
                                aria-current={isLast ? "page" : undefined}
                                className={cn(
                                    "flex items-center gap-1 whitespace-nowrap transition-colors",
                                    isLast ? "cursor-default font-semibold text-ink" : "cursor-pointer text-primary hover:underline",
                                    appearance === "pills" && "rounded-full px-2.5 py-0.5 hover:no-underline",
                                    appearance === "pills" && (isLast ? "bg-primary text-white" : "bg-primary-soft hover:bg-primary-soft-hover"),
                                    isArrows &&
                                        "h-7 px-4 hover:no-underline [clip-path:polygon(0_0,calc(100%-10px)_0,100%_50%,calc(100%-10px)_100%,0_100%,10px_50%)] first:[clip-path:polygon(0_0,calc(100%-10px)_0,100%_50%,calc(100%-10px)_100%,0_100%)]",
                                    isArrows && (isLast ? "bg-primary text-white" : "bg-primary-soft hover:bg-primary-soft-hover")
                                )}
                            >
                                {Icon && <Icon size={14} className="shrink-0" />}
                                {!(i === 0 && showHome && !item.label) && item.label}
                            </button>
                            {!isLast && !isArrows && separatorElement}
                            {!isLast && isArrows && <span className="-ml-1.5" />}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

export { Breadcrumbs };
export default Breadcrumbs;
