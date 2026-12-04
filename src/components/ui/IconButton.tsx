import React from "react";
import { type LucideIcon } from "lucide-react";
import { outlineColors, solidColors } from "@/utils/colors";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon: LucideIcon;
    variant?: "primary" | "success" | "warning" | "danger" | "info" | "secondary" | "dark";
    appearance?: "soft" | "solid" | "outline" | "text";
    pill?: boolean; // Round button
    size?: "sm" | "md" | "lg";
    loading?: boolean;
}

const IconButton: React.FC<IconButtonProps> = ({
    icon: Icon,
    variant = "secondary",
    appearance = "soft",
    pill = false,
    size = "md",
    loading = false,
    className = "",
    disabled,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center transition-all duration-150 ease-out border shrink-0 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer select-none enabled:active:scale-95 enabled:active:shadow-none disabled:opacity-45 disabled:saturate-50 disabled:shadow-none disabled:cursor-not-allowed";

    const variants = {
        primary: "text-primary bg-primary-soft border-primary-border enabled:hover:bg-primary-border enabled:active:brightness-95",
        dark: "text-ink bg-surface-dark-soft border-line-dark enabled:hover:bg-line-dark enabled:active:brightness-95",
        success: "text-success-text bg-success-soft border-success-border enabled:hover:bg-success-border enabled:active:brightness-95",
        warning: "text-warning-text bg-warning-soft border-warning-soft-border enabled:hover:bg-warning-soft-border enabled:active:brightness-95",
        danger: "text-danger bg-danger-soft border-danger-border enabled:hover:bg-danger-border enabled:active:brightness-95",
        info: "text-primary bg-primary-soft border-primary-border enabled:hover:bg-primary-border enabled:active:brightness-95",
        secondary: "text-ink-muted bg-surface-subtle border-line enabled:hover:bg-line enabled:hover:text-ink enabled:active:brightness-95",
    };

    const appearances = {
        soft: variants[variant],
        solid: `${solidColors[variant]} enabled:hover:brightness-95 enabled:active:brightness-90`,
        outline: `${outlineColors[variant]} enabled:hover:bg-surface-subtle enabled:active:bg-surface-muted`,
        text: `${outlineColors[variant]} border-transparent! shadow-none! enabled:hover:bg-surface-muted enabled:active:bg-surface-tint`,
    };

    const sizes = {
        sm: "h-7 w-7 p-1.5",
        md: "h-[30px] w-[30px] p-1.5",
        lg: "h-11 w-11 p-2",
    };

    const iconSizes = {
        sm: 14,
        md: 16,
        lg: 20,
    };

    return (
        <button
            className={`${baseStyles} ${pill ? "rounded-full" : "rounded"} ${appearances[appearance]} ${sizes[size]} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <div className="border-2 border-current border-t-transparent rounded-full animate-spin h-3.5 w-3.5" />
            ) : (
                <Icon size={iconSizes[size]} strokeWidth={2} />
            )}
        </button>
    );
};

export default IconButton;
