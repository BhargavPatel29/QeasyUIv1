import React from "react";
import { type LucideIcon } from "lucide-react";

type ButtonColor = "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "dark" | "light";
type ButtonAppearance = "solid" | "gradient" | "soft" | "outline" | "dashed" | "text";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonColor | "ghost" | "link";
    appearance?: ButtonAppearance; // Not used by ghost and link
    icon?: LucideIcon;
    iconPosition?: "left" | "right";
    loading?: boolean;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "icon";
    pill?: boolean; // Fully round sides
    fullWidth?: boolean;
}

const colorStyles: Record<ButtonAppearance, Record<ButtonColor, string>> = {
    solid: {
        primary: "bg-primary text-white hover:bg-primary-hover border border-primary-hover",
        secondary: "bg-linear-to-b from-white to-surface-grad-light text-ink-strong border border-line-input hover:border-line-input-hover hover:to-surface-active",
        success: "bg-success text-white hover:bg-success-text border border-success-text",
        warning: "bg-warning text-warning-on-solid hover:bg-warning-hover border border-warning-border",
        danger: "bg-danger text-white hover:bg-danger-hover border border-danger-hover",
        info: "bg-info text-white hover:bg-info-hover border border-info-hover",
        dark: "bg-surface-dark text-white hover:bg-surface-dark-hover border border-surface-dark-hover",
        light: "bg-surface-muted text-ink-strong hover:bg-surface-tint border border-line",
    },
    gradient: {
        primary: "bg-linear-to-r from-primary to-primary-gradient-to text-white hover:opacity-90 border-none",
        secondary: "bg-linear-to-r from-secondary to-secondary-gradient-to text-white hover:opacity-90 border-none",
        success: "bg-linear-to-r from-success to-success-gradient-to text-white hover:opacity-90 border-none",
        warning: "bg-linear-to-r from-warning to-warning-gradient-to text-warning-on-solid hover:opacity-90 border-none",
        danger: "bg-linear-to-r from-danger to-danger-gradient-to text-white hover:opacity-90 border-none",
        info: "bg-linear-to-r from-info to-info-gradient-to text-white hover:opacity-90 border-none",
        dark: "bg-linear-to-r from-surface-dark to-surface-dark-gradient-to text-white hover:opacity-90 border-none",
        light: "bg-linear-to-r from-white to-surface-tint text-ink-strong hover:to-line border border-line",
    },
    soft: {
        primary: "bg-primary-soft text-primary hover:bg-primary-soft-hover border border-transparent",
        secondary: "bg-surface-muted text-ink-muted hover:bg-surface-tint border border-transparent",
        success: "bg-success-soft text-success-text hover:bg-success-soft-hover border border-transparent",
        warning: "bg-warning-soft text-warning-text hover:bg-warning-soft-hover border border-transparent",
        danger: "bg-danger-soft text-danger-text hover:bg-danger-soft-hover border border-transparent",
        info: "bg-info-soft text-info hover:bg-info-soft-hover border border-transparent",
        dark: "bg-surface-dark-soft text-ink hover:bg-surface-dark-soft-hover border border-transparent",
        light: "bg-surface-subtle text-ink-secondary hover:bg-surface-hover border border-transparent",
    },
    outline: {
        primary: "bg-white text-primary hover:bg-primary-soft border border-primary",
        secondary: "bg-white text-ink-muted hover:bg-surface-muted border border-secondary",
        success: "bg-white text-success-text hover:bg-success-soft border border-success",
        warning: "bg-white text-warning-text hover:bg-warning-soft border border-warning",
        danger: "bg-white text-danger-text hover:bg-danger-soft border border-danger",
        info: "bg-white text-info hover:bg-info-soft border border-info",
        dark: "bg-white text-ink hover:bg-surface-dark-soft border border-surface-dark",
        light: "bg-white text-ink-secondary hover:bg-surface-subtle border border-line",
    },
    dashed: {
        primary: "bg-white text-primary hover:bg-primary-soft border border-dashed border-primary",
        secondary: "bg-white text-ink-muted hover:bg-surface-muted border border-dashed border-secondary",
        success: "bg-white text-success-text hover:bg-success-soft border border-dashed border-success",
        warning: "bg-white text-warning-text hover:bg-warning-soft border border-dashed border-warning",
        danger: "bg-white text-danger-text hover:bg-danger-soft border border-dashed border-danger",
        info: "bg-white text-info hover:bg-info-soft border border-dashed border-info",
        dark: "bg-white text-ink hover:bg-surface-dark-soft border border-dashed border-surface-dark",
        light: "bg-white text-ink-secondary hover:bg-surface-subtle border border-dashed border-line",
    },
    text: {
        primary: "bg-transparent text-primary hover:bg-primary-soft border border-transparent",
        secondary: "bg-transparent text-ink-muted hover:bg-surface-muted border border-transparent",
        success: "bg-transparent text-success-text hover:bg-success-soft border border-transparent",
        warning: "bg-transparent text-warning-text hover:bg-warning-soft border border-transparent",
        danger: "bg-transparent text-danger-text hover:bg-danger-soft border border-transparent",
        info: "bg-transparent text-info hover:bg-info-soft border border-transparent",
        dark: "bg-transparent text-ink hover:bg-surface-dark-soft border border-transparent",
        light: "bg-transparent text-ink-secondary hover:bg-surface-subtle border border-transparent",
    },
};

const plainStyles = {
    ghost: "bg-transparent text-ink-muted hover:bg-surface-muted hover:text-ink border-none",
    link: "bg-transparent text-primary hover:underline border-none",
};

const raisedAppearances: ButtonAppearance[] = ["solid", "gradient"];

const Button: React.FC<ButtonProps> = ({
    children,
    variant = "primary",
    appearance = "solid",
    icon: Icon,
    iconPosition = "left",
    className = "",
    loading,
    disabled,
    size = "md",
    pill = false,
    fullWidth = false,
    ...props
}) => {
    const baseStyles =
        "inline-flex items-center justify-center font-semibold transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";

    const isPlain = variant === "ghost" || variant === "link";
    const colorStyle = isPlain ? plainStyles[variant] : colorStyles[appearance][variant];
    const shadowStyle = !isPlain && raisedAppearances.includes(appearance) ? "shadow-[0_1px_1px_rgba(31,45,61,0.08)]" : "";

    const sizes = {
        xs: "h-6 px-2 text-[length:var(--font-size-xs)] gap-1",
        sm: "h-7 px-2.5 text-[length:var(--font-size-sm)] gap-1.5",
        md: "h-[30px] px-3.5 text-[length:var(--font-size-base)] gap-1.5",
        lg: "h-10 px-5 text-[length:var(--font-size-md)] gap-2",
        xl: "h-12 px-6 text-[length:var(--font-size-lg)] gap-2",
        icon: "h-[30px] w-[30px] p-0 text-[length:var(--font-size-base)]",
    };

    return (
        <button
            className={`${baseStyles} ${pill ? "rounded-full" : "rounded"} ${shadowStyle} ${colorStyle} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
                <>
                    {Icon && iconPosition === "left" && <Icon size={16} strokeWidth={2.5} />}
                    {children}
                    {Icon && iconPosition === "right" && <Icon size={16} strokeWidth={2.5} />}
                </>
            )}
        </button>
    );
};

export default Button;
