import React from "react";
import { type LucideIcon } from "lucide-react";
import { type ColorName } from "../../utils/colors";
interface StatCardProps {
    label: string;
    value: string | number;
    icon?: LucideIcon;
    color?: string;
    bg?: string;
    className?: string;
    isLoading?: boolean;
    variant?: ColorName;
    appearance?: "default" | "soft" | "solid" | "accent";
    trend?: string;
    size?: "sm" | "md" | "lg";
    roundIcon?: boolean;
    pill?: boolean;
}
declare const StatCard: React.FC<StatCardProps>;
export default StatCard;
