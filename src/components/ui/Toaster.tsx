import React from "react";
import { Toaster as HotToaster, type Toast } from "react-hot-toast";
import { AlertTriangle, CheckCircle2, Info, Loader2, XCircle, X, type LucideIcon } from "lucide-react";
import { accentBorderColors, softColors, solidColors, type ColorName } from "@/utils/colors";

export type ToastType = "default" | "success" | "error" | "warning" | "info" | "loading";
export type ToastAppearance = "light" | "soft" | "solid" | "accent" | "dark" | "header";

export interface ToastCardProps {
    toast: Toast;
    type?: ToastType;
    title: React.ReactNode;
    description?: React.ReactNode;
    appearance?: ToastAppearance;
    action?: { label: string; onClick: () => void };
    closable?: boolean;
    onClose?: () => void;
    time?: string; // e.g. "Just now", shown in the header
}

// Toast corners (--radius-toast-alert in index.css)
const TOAST_RADIUS = "var(--radius-toast-alert)";

const typeColors: Record<ToastType, ColorName> = {
    default: "secondary",
    success: "success",
    error: "danger",
    warning: "warning",
    info: "info",
    loading: "primary",
};

const typeIcons: Record<ToastType, LucideIcon | null> = {
    default: null,
    success: CheckCircle2,
    error: XCircle,
    warning: AlertTriangle,
    info: Info,
    loading: Loader2,
};

const iconColors: Record<ColorName, string> = {
    primary: "text-primary",
    secondary: "text-ink-muted",
    success: "text-success",
    warning: "text-warning-border",
    danger: "text-danger",
    info: "text-info",
    dark: "text-ink",
};

// One toast message; shown through showToast in utils/toast
export const ToastCard: React.FC<ToastCardProps> = ({
    toast: t,
    type = "default",
    title,
    description,
    appearance = "light",
    action,
    closable = true,
    onClose,
    time,
}) => {
    const color = typeColors[type];
    const Icon = typeIcons[type];
    const isFilled = appearance === "solid" || appearance === "dark";

    const animationClass = `transition-[opacity,translate,scale] duration-150 ease-out ${
        t.visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-1 scale-95"
    }`;

    // Colored bar with the title on top, message below
    if (appearance === "header") {
        const showClose = closable && type !== "loading";
        return (
            <div
                className={`w-[340px] max-w-[calc(100vw-2rem)] overflow-hidden border border-line bg-white text-[length:var(--font-size-base)] shadow-sm ${animationClass}`}
                style={{ borderRadius: TOAST_RADIUS }}
                role="status"
            >
                <div className={`flex items-center gap-2 border-b px-3 py-1.5 ${solidColors[color]}`}>
                    {Icon && <Icon size={16} className={`shrink-0 ${type === "loading" ? "animate-spin" : ""}`} />}
                    <span className="min-w-0 flex-1 truncate font-semibold">{title}</span>
                    {time && <span className="shrink-0 text-[length:var(--font-size-xs)] opacity-85">{time}</span>}
                    {showClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            title="Close"
                            className="shrink-0 cursor-pointer rounded p-0.5 opacity-70 transition-opacity hover:opacity-100"
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>
                {(description || action) && (
                    <div className="flex flex-col gap-1 px-3 py-2.5 text-ink-muted">
                        {description && <span>{description}</span>}
                        {action && (
                            <button
                                type="button"
                                onClick={action.onClick}
                                className="w-fit cursor-pointer text-[length:var(--font-size-sm)] font-semibold text-primary underline-offset-2 hover:underline"
                            >
                                {action.label}
                            </button>
                        )}
                    </div>
                )}
            </div>
        );
    }

    const boxClass = {
        light: "bg-white text-ink border-line",
        soft: softColors[color],
        solid: solidColors[color],
        // Color line = left border (4px line + px-3 padding keeps the text where it was)
        accent: `bg-white text-ink border-line border-l-4 transition-colors ${accentBorderColors[color]}`,
        dark: "bg-surface-dark text-white border-surface-dark",
    }[appearance as Exclude<ToastAppearance, "header">];

    return (
        <div
            className={`relative flex w-[340px] max-w-[calc(100vw-2rem)] items-start gap-2.5 overflow-hidden border px-3 py-2.5 text-[length:var(--font-size-base)] shadow-sm ${animationClass} ${boxClass}`}
            style={{ borderRadius: TOAST_RADIUS }}
            role="status"
        >
            {Icon && (
                <Icon
                    size={18}
                    className={`mt-px shrink-0 ${isFilled || appearance === "soft" ? "" : iconColors[color]} ${type === "loading" ? "animate-spin" : ""}`}
                />
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-semibold leading-5">{title}</span>
                {description && <span className={`text-[length:var(--font-size-sm)] leading-4 ${isFilled ? "opacity-85" : "text-ink-muted"}`}>{description}</span>}
                {action && (
                    <button
                        type="button"
                        onClick={action.onClick}
                        className={`mt-1 w-fit cursor-pointer text-[length:var(--font-size-sm)] font-semibold underline-offset-2 hover:underline ${isFilled ? "" : "text-primary"}`}
                    >
                        {action.label}
                    </button>
                )}
            </div>
            {closable && type !== "loading" && (
                <button
                    type="button"
                    onClick={onClose}
                    title="Close"
                    className="shrink-0 cursor-pointer rounded p-0.5 opacity-60 transition-opacity hover:opacity-100"
                >
                    <X size={14} />
                </button>
            )}
        </div>
    );
};

// Place once in the app; the toasts appear here
export const Toaster: React.FC = () => <HotToaster position="top-right" gutter={8} />;

export default Toaster;
