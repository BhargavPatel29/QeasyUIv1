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

const paddings = { sm: "px-3 py-2 text-[12px]", md: "px-3.5 py-2.5 text-[13px]", lg: "px-4 py-3.5 text-[14px]" };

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
                appearance === "bordered" && "rounded border border-[#c3cfda] divide-y divide-[#c3cfda]",
                appearance === "soft" && "rounded bg-[#f6f9fb] divide-y divide-[#d8e1e9]",
                appearance === "flush" && "divide-y divide-[#d8e1e9] border-y border-[#d8e1e9]",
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
                            appearance === "primary" && isOpen ? "text-white" : "text-[#5c6f82]"
                        )}
                    />
                );

                return (
                    <div
                        key={item.id}
                        className={cn(
                            isSeparated && "overflow-hidden rounded border",
                            appearance === "separated" && "border-[#c3cfda] shadow-[0_1px_2px_rgba(31,45,61,0.06)]",
                            appearance === "primary" && (isOpen ? "border-[#155fb5]" : "border-[#c3cfda]")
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
                                    ? "bg-[#155fb5] text-white"
                                    : cn("text-[#1f2d3d] hover:bg-[#f6f9fb]", isOpen && appearance !== "flush" && "bg-[#f6f9fb]"),
                                appearance === "soft" && "hover:bg-[#eef3f8]"
                            )}
                        >
                            {iconPosition === "left" && toggleElement}
                            {Icon && <Icon size={16} className={cn("shrink-0", appearance === "primary" && isOpen ? "text-white" : "text-[#155fb5]")} />}
                            <span className="flex min-w-0 flex-1 flex-col">
                                <span>{item.title}</span>
                                {item.subtitle && (
                                    <span className={cn("text-[11px] font-normal", appearance === "primary" && isOpen ? "text-white/80" : "text-[#5c6f82]")}>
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
                                        "text-[13px] leading-5 text-[#516375]",
                                        paddings[size],
                                        "pt-1",
                                        appearance === "flush" && "px-0",
                                        isOpen && isSeparated && "border-t border-[#d8e1e9] pt-2.5"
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
