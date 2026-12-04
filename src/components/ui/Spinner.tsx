import React from "react";
import { Loader2, RefreshCw } from "lucide-react";
import { cn } from "@/utils/cn";
import { fillColors, type ColorName } from "@/utils/colors";

export type SpinnerVariant = "ring" | "half" | "dots" | "pulse" | "bars" | "grow" | "icon" | "refresh";

interface SpinnerProps {
    variant?: SpinnerVariant;
    color?: ColorName | "white";
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    label?: React.ReactNode; // Text next to the spinner
    labelPosition?: "right" | "bottom";
    className?: string;
}

const pixelSizes = { xs: 12, sm: 16, md: 24, lg: 32, xl: 48 };

const textColors: Record<ColorName | "white", string> = {
    primary: "text-primary",
    secondary: "text-ink-muted",
    success: "text-success",
    warning: "text-warning-border",
    danger: "text-danger",
    info: "text-info",
    dark: "text-ink",
    white: "text-white",
};

const Spinner: React.FC<SpinnerProps> = ({
    variant = "ring",
    color = "primary",
    size = "md",
    label,
    labelPosition = "right",
    className = "",
}) => {
    const px = pixelSizes[size];
    const fill = color === "white" ? "bg-white" : fillColors[color];
    const box = { width: px, height: px };
    const dot = Math.max(3, Math.round(px / 4));

    const spinner = {
        ring: <span className="animate-spin rounded-full border-current border-t-transparent" style={{ ...box, borderWidth: Math.max(2, px / 10) }} />,
        half: (
            <span
                className="animate-spin rounded-full"
                style={{
                    ...box,
                    border: `${Math.max(2, px / 10)}px solid color-mix(in srgb, currentColor 20%, transparent)`,
                    borderTopColor: "currentColor",
                }}
            />
        ),
        dots: (
            <span className="flex items-center" style={{ gap: dot / 2, height: px }}>
                {[0, 150, 300].map((delay) => (
                    <span key={delay} className={cn("animate-bounce rounded-full", fill)} style={{ width: dot, height: dot, animationDelay: `${delay}ms` }} />
                ))}
            </span>
        ),
        pulse: <span className={cn("animate-pulse rounded-full", fill)} style={box} />,
        bars: (
            <span className="flex items-end" style={{ gap: Math.max(1, px / 12), height: px }}>
                {[0, 150, 300, 450].map((delay) => (
                    <span
                        key={delay}
                        className={cn("animate-[spinner-bar_0.9s_ease-in-out_infinite] rounded-sm", fill)}
                        style={{ width: Math.max(2, px / 6), height: "100%", animationDelay: `${delay}ms` }}
                    />
                ))}
            </span>
        ),
        grow: <span className={cn("animate-ping rounded-full opacity-75", fill)} style={box} />,
        icon: <Loader2 size={px} className="animate-spin" />,
        refresh: <RefreshCw size={px} className="animate-spin" />,
    }[variant];

    return (
        <span
            role="status"
            className={cn(
                "inline-flex items-center gap-2",
                labelPosition === "bottom" && "flex-col",
                textColors[color],
                className
            )}
        >
            <span className="inline-flex items-center justify-center" style={{ minWidth: px, minHeight: px }}>
                {spinner}
            </span>
            {label && <span className="text-[length:var(--font-size-base)] font-medium text-ink-muted">{label}</span>}
        </span>
    );
};

export { Spinner };
export default Spinner;
