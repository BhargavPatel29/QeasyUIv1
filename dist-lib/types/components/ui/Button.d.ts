import React from "react";
import { type LucideIcon } from "lucide-react";
type ButtonColor = "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "dark" | "light";
type ButtonAppearance = "solid" | "gradient" | "soft" | "outline" | "dashed" | "text";
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonColor | "ghost" | "link";
    appearance?: ButtonAppearance;
    icon?: LucideIcon;
    iconPosition?: "left" | "right";
    loading?: boolean;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "icon";
    pill?: boolean;
    fullWidth?: boolean;
}
declare const Button: React.FC<ButtonProps>;
export default Button;
