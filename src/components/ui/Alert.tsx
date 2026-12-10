import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle, type LucideIcon } from "lucide-react";
import { accentBorderColors, outlineColors, softColors, solidColors, type ColorName } from "@/utils/colors";
import { cn } from "@/utils/cn";

export type AlertAppearance = "soft" | "solid" | "outline" | "accent";

export interface AlertProps {
    variant?: ColorName;
    appearance?: AlertAppearance;
    title?: React.ReactNode;
    children?: React.ReactNode; // Message
    icon?: LucideIcon | false; // false hides the icon
    closable?: boolean;
    onClose?: () => void;
    actions?: React.ReactNode; // Buttons under the message
    size?: "sm" | "md";
    banner?: boolean; // Full width strip, straight corners, no side borders
    className?: string;
}

const defaultIcons: Record<ColorName, LucideIcon> = {
    primary: Info,
    secondary: Info,
    success: CheckCircle2,
    warning: AlertTriangle,
    danger: XCircle,
    info: Info,
    dark: Info,
};

// Alert corners (--radius-toast-alert in index.css)
const ALERT_RADIUS = "var(--radius-toast-alert)";

export function Alert({
    variant = "info",
    appearance = "soft",
    title,
    children,
    icon,
    closable = false,
    onClose,
    actions,
    size = "md",
    banner = false,
    className,
}: AlertProps) {
    const [hidden, setHidden] = useState(false);
    if (hidden) return null;

    const Icon = icon === false ? null : (icon ?? defaultIcons[variant]);

    const colorClass = {
        soft: softColors[variant],
        solid: solidColors[variant],
        outline: outlineColors[variant],
        accent: cn("bg-white text-ink border-line border-l-4 transition-colors", accentBorderColors[variant]),
    }[appearance];

    const handleClose = () => {
        setHidden(true);
        onClose?.();
    };

    return (
        <div
            role="alert"
            className={cn(
                "relative flex items-start gap-2.5 overflow-hidden border text-[length:var(--font-size-base)]",
                size === "sm" ? "px-2.5 py-1.5" : "px-3 py-2.5",
                // 4px line + 12px padding = text starts at the same place as before
                appearance === "accent" && "pl-3",
                // Banner hides the side borders, but the accent keeps its left color line
                banner && (appearance === "accent" ? "border-r-0" : "border-x-0"),
                colorClass,
                className
            )}
            style={banner ? undefined : { borderRadius: ALERT_RADIUS }}
        >
            {Icon && <Icon size={size === "sm" ? 15 : 17} className="mt-px shrink-0" />}

            <div className="flex min-w-0 flex-1 flex-col gap-1">
                {title && <div className="font-semibold">{title}</div>}
                {children && <div className={cn(title && appearance !== "solid" && "opacity-90")}>{children}</div>}
                {actions && <div className="mt-1 flex flex-wrap items-center gap-2">{actions}</div>}
            </div>

            {closable && (
                <button
                    type="button"
                    onClick={handleClose}
                    title="Close"
                    className="shrink-0 cursor-pointer rounded p-0.5 opacity-60 transition-opacity hover:opacity-100"
                >
                    <X size={size === "sm" ? 14 : 16} />
                </button>
            )}
        </div>
    );
}

export default Alert;
