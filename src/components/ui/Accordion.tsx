import React, { useState } from "react";
import { ChevronDown, Minus, Plus, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

export interface AccordionItem {
    id: string;
    title: React.ReactNode;
    content: React.ReactNode;
    icon?: LucideIcon;
    subtitle?: React.ReactNode;
    disabled?: boolean;
}

export type AccordionAppearance = "bordered" | "separated" | "flush" | "soft" | "primary";

interface AccordionProps {
    items: AccordionItem[];
    appearance?: AccordionAppearance;
    multiple?: boolean; // Allow more than one open item
    defaultOpen?: string[]; // Ids open at start
    toggleIcon?: "chevron" | "plus";
    iconPosition?: "left" | "right";
    size?: "sm" | "md" | "lg";
    className?: string;
}

const paddings = { sm: "px-3 py-2 text-[length:var(--font-size-sm)]", md: "px-3.5 py-2.5 text-[length:var(--font-size-base)]", lg: "px-4 py-3.5 text-[length:var(--font-size-md)]" };

const Accordion: React.FC<AccordionProps> = ({
    items,
    appearance = "bordered",
    multiple = false,
    defaultOpen = [],
    toggleIcon = "chevron",
    iconPosition = "right",
    size = "md",
    className = "",
}) => {
    const [openIds, setOpenIds] = useState<string[]>(defaultOpen);

    const toggle = (id: string) => {
        setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : multiple ? [...prev, id] : [id]));
    };

    const isSeparated = appearance === "separated" || appearance === "primary";

    return (
        <div
            className={cn(
                isSeparated ? "flex flex-col gap-2" : "overflow-hidden",
                appearance === "bordered" && "rounded border border-line divide-y divide-line",
                appearance === "soft" && "rounded bg-surface-subtle divide-y divide-line-subtle",
                appearance === "flush" && "divide-y divide-line-subtle border-y border-line-subtle",
                className
            )}
        >
            {items.map((item) => {
                const isOpen = openIds.includes(item.id);
                const Icon = item.icon;
                const ToggleIcon = toggleIcon === "plus" ? (isOpen ? Minus : Plus) : ChevronDown;
                const toggleElement = (
                    <ToggleIcon
                        size={16}
                        className={cn(
                            "shrink-0 transition-transform duration-150",
                            toggleIcon === "chevron" && isOpen && "rotate-180",
                            appearance === "primary" && isOpen ? "text-white" : "text-ink-muted"
                        )}
                    />
                );

                return (
                    <div
                        key={item.id}
                        className={cn(
                            isSeparated && "overflow-hidden rounded border",
                            appearance === "separated" && "border-line shadow-[0_1px_2px_rgba(31,45,61,0.06)]",
                            appearance === "primary" && (isOpen ? "border-primary" : "border-line")
                        )}
                    >
                        <button
                            type="button"
                            disabled={item.disabled}
                            onClick={() => toggle(item.id)}
                            aria-expanded={isOpen}
                            className={cn(
                                "flex w-full cursor-pointer items-center gap-2.5 text-left font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                                paddings[size],
                                appearance === "flush" && "px-0",
                                appearance === "primary" && isOpen
                                    ? "bg-primary text-white"
                                    : cn("text-ink hover:bg-surface-subtle", isOpen && appearance !== "flush" && "bg-surface-subtle"),
                                appearance === "soft" && "hover:bg-surface-muted"
                            )}
                        >
                            {iconPosition === "left" && toggleElement}
                            {Icon && <Icon size={16} className={cn("shrink-0", appearance === "primary" && isOpen ? "text-white" : "text-primary")} />}
                            <span className="flex min-w-0 flex-1 flex-col">
                                <span>{item.title}</span>
                                {item.subtitle && (
                                    <span className={cn("text-[length:var(--font-size-xs)] font-normal", appearance === "primary" && isOpen ? "text-white/80" : "text-ink-muted")}>
                                        {item.subtitle}
                                    </span>
                                )}
                            </span>
                            {iconPosition === "right" && toggleElement}
                        </button>
                        {/* Grid rows animate the height from 0 to the content */}
                        <div
                            className={cn(
                                "grid transition-[grid-template-rows] duration-150 ease-out",
                                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            )}
                        >
                            <div className="overflow-hidden">
                                <div
                                    className={cn(
                                        "text-[length:var(--font-size-base)] leading-5 text-ink-secondary",
                                        paddings[size],
                                        "pt-1",
                                        appearance === "flush" && "px-0",
                                        isOpen && isSeparated && "border-t border-line-subtle pt-2.5"
                                    )}
                                >
                                    {item.content}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export { Accordion };
export default Accordion;
