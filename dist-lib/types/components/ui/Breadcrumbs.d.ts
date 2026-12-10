import React from "react";
import { type LucideIcon } from "lucide-react";
export interface BreadcrumbItem {
    label: string;
    icon?: LucideIcon;
    onClick?: () => void;
}
export type BreadcrumbAppearance = "plain" | "soft" | "bordered" | "pills" | "arrows";
interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    separator?: "chevron" | "slash" | "dot" | "arrow" | "dash";
    appearance?: BreadcrumbAppearance;
    showHome?: boolean;
    maxItems?: number;
    size?: "sm" | "md" | "lg";
    className?: string;
}
declare const Breadcrumbs: React.FC<BreadcrumbsProps>;
export { Breadcrumbs };
export default Breadcrumbs;
