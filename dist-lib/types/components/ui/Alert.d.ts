import React from "react";
import { type LucideIcon } from "lucide-react";
import { type ColorName } from "../../utils/colors";
export type AlertAppearance = "soft" | "solid" | "outline" | "accent";
export interface AlertProps {
    variant?: ColorName;
    appearance?: AlertAppearance;
    title?: React.ReactNode;
    children?: React.ReactNode;
    icon?: LucideIcon | false;
    closable?: boolean;
    onClose?: () => void;
    actions?: React.ReactNode;
    size?: "sm" | "md";
    banner?: boolean;
    className?: string;
}
export declare function Alert({ variant, appearance, title, children, icon, closable, onClose, actions, size, banner, className, }: AlertProps): React.JSX.Element | null;
export default Alert;
