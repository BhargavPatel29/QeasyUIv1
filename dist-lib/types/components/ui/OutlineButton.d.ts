import React from "react";
import { type LucideIcon } from "lucide-react";
import { type ColorName } from "../../utils/colors";
interface OutlineButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon?: LucideIcon;
    iconSize?: number;
    variant?: ColorName;
    dashed?: boolean;
    pill?: boolean;
    size?: "sm" | "md" | "lg";
}
declare const OutlineButton: React.FC<OutlineButtonProps>;
export default OutlineButton;
