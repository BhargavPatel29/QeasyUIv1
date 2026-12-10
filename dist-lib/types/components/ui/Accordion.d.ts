import React from "react";
import { type LucideIcon } from "lucide-react";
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
    multiple?: boolean;
    defaultOpen?: string[];
    toggleIcon?: "chevron" | "plus";
    iconPosition?: "left" | "right";
    size?: "sm" | "md" | "lg";
    className?: string;
}
declare const Accordion: React.FC<AccordionProps>;
export { Accordion };
export default Accordion;
