import React from "react";
import { type LucideIcon } from "lucide-react";
export type BadgeVariant = "success" | "warning" | "danger" | "info" | "default" | "secondary" | "error" | "primary" | "dark";
export interface BadgeOption {
    label: string;
    value?: string;
    variant?: BadgeVariant;
    icon?: LucideIcon;
    disabled?: boolean;
}
export type DynamicOptions = (string | BadgeOption | any)[] | ((currentValue?: string) => (string | BadgeOption | any)[]);
export interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    className?: string;
    icon?: any;
    options?: DynamicOptions;
    onSelect?: (value: string, option?: any) => void;
    disabled?: boolean;
    dropdownWidth?: string;
    valueKey?: string;
    labelKey?: string;
    variantKey?: string;
    getOptionLabel?: (opt: any) => string;
    getOptionValue?: (opt: any) => string;
    getOptionVariant?: (opt: any) => BadgeVariant;
    getOptionDisabled?: (opt: any) => boolean;
    statusMap?: Record<string, BadgeVariant>;
    appearance?: "soft" | "solid" | "outline";
    size?: "md" | "lg";
    pill?: boolean;
    dot?: boolean;
}
declare const Badge: React.FC<BadgeProps>;
export { Badge };
export default Badge;
