import React from "react";
import { type LucideIcon } from "lucide-react";
export interface FloatingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger" | "success" | "warning" | "info" | "dark";
    icon?: LucideIcon | null;
    text?: string | null;
    className?: string;
}
declare const FloatingButton: React.FC<FloatingButtonProps>;
export default FloatingButton;
