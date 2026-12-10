import React from "react";
import { type LucideIcon } from "lucide-react";
interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon: LucideIcon;
    variant?: "primary" | "success" | "warning" | "danger" | "info" | "secondary" | "dark";
    appearance?: "soft" | "solid" | "outline" | "text";
    pill?: boolean;
    size?: "sm" | "md" | "lg";
    loading?: boolean;
}
declare const IconButton: React.FC<IconButtonProps>;
export default IconButton;
