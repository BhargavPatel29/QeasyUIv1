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
    const baseStyles = "inline-flex items-center justify-center transition-all duration-150 ease-out border shrink-0 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";

    const variants = {
        primary: "text-primary bg-primary-soft border-primary-border hover:bg-primary-border",
        dark: "text-ink bg-surface-dark-soft border-line-dark hover:bg-line-dark",
        success: "text-success-text bg-success-soft border-success-border hover:bg-success-border",
        warning: "text-warning-text bg-warning-soft border-warning-soft-border hover:bg-warning-soft-border",
        danger: "text-danger bg-danger-soft border-danger-border hover:bg-danger-border",
        info: "text-primary bg-primary-soft border-primary-border hover:bg-primary-border",
        secondary: "text-ink-muted bg-surface-subtle border-line hover:bg-line hover:text-ink",
    };

    const appearances = {
        soft: variants[variant],
        solid: `${solidColors[variant]} hover:opacity-90`,
        outline: `${outlineColors[variant]} hover:bg-surface-subtle`,
        text: `${outlineColors[variant]} border-transparent! shadow-none! hover:bg-surface-muted`,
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
