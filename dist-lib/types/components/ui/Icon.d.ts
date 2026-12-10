import React from "react";
import { type LucideIcon } from "lucide-react";
import { type ColorName } from "../../utils/colors";
export type IconAppearance = "plain" | "soft" | "solid" | "outline";
interface IconProps {
    icon: LucideIcon;
    color?: ColorName | "muted";
    appearance?: IconAppearance;
    shape?: "square" | "circle";
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    strokeWidth?: number;
    badge?: number | boolean;
    spin?: boolean;
    title?: string;
    className?: string;
}
declare const Icon: React.FC<IconProps>;
export { Icon };
export default Icon;
