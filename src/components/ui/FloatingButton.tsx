import React from "react";
import { Plus, type LucideIcon } from "lucide-react";

export interface FloatingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger" | "success" | "warning" | "info" | "dark";
    icon?: LucideIcon | null;
    text?: string | null;
    className?: string;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({
    variant = "primary",
    icon: Icon = Plus,
    text = "",
    className = "",
    disabled,
    ...props
}) => {
    const baseStyles =
        "absolute bottom-6 right-6 z-20 shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-150 ease-out cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-primary hover:bg-primary-hover text-white border border-transparent",
        success: "bg-success-text hover:bg-success-text/90 text-white border border-transparent",
        secondary: "bg-white text-ink-strong border border-line-input hover:bg-surface-subtle hover:text-ink",
        warning: "bg-warning hover:bg-warning-hover text-warning-on-solid border border-transparent",
        info: "bg-info hover:bg-info-hover text-white border border-transparent",
        dark: "bg-surface-dark hover:bg-surface-dark-hover text-white border border-transparent",
        danger: "bg-danger text-white hover:bg-danger-hover border border-transparent",
    };

    // If text is provided and not empty, render as a pill (extended FAB), otherwise render as a perfect circle.
    const isPill = text && text.trim().length > 0;
    const shapeStyles = isPill
        ? "h-12 px-4 rounded gap-2 text-[length:var(--font-size-md)] font-semibold"
        : "w-12 h-12 rounded-full";

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${shapeStyles} ${className}`}
            disabled={disabled}
            {...props}
        >
            {Icon && <Icon size={isPill ? 18 : 22} strokeWidth={2.5} />}
            {isPill && <span className="mr-1">{text}</span>}
        </button>
    );
};

export default FloatingButton;
