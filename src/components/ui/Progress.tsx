import React from "react";
import { cn } from "@/utils/cn";
import { fillColors, type ColorName } from "@/utils/colors";

const strokeColors: Record<ColorName, string> = {
    primary: "var(--color-primary)",
    secondary: "var(--color-secondary)",
    success: "var(--color-success)",
    warning: "var(--color-warning)",
    danger: "var(--color-danger)",
    info: "var(--color-info)",
    dark: "var(--color-surface-dark)",
};

interface ProgressProps {
    value?: number; // 0 to max; leave out with indeterminate
    max?: number;
    color?: ColorName;
    size?: "xs" | "sm" | "md" | "lg";
    label?: React.ReactNode; // Text above the bar
    showValue?: "none" | "right" | "inside" | "above";
    striped?: boolean;
    animated?: boolean; // Moving stripes
    indeterminate?: boolean; // Unknown progress: a moving piece
    pill?: boolean;
    segments?: { value: number; color: ColorName; label?: string }[]; // Several parts in one bar
    className?: string;
}

const heights = { xs: "h-1", sm: "h-1.5", md: "h-2.5", lg: "h-4" };

const stripeStyle: React.CSSProperties = {
    backgroundImage:
        "linear-gradient(45deg, rgba(255,255,255,.25) 25%, transparent 25%, transparent 50%, rgba(255,255,255,.25) 50%, rgba(255,255,255,.25) 75%, transparent 75%, transparent)",
    backgroundSize: "16px 16px",
};

// Line bar
const Progress: React.FC<ProgressProps> = ({
    value = 0,
    max = 100,
    color = "primary",
    size = "md",
    label,
    showValue = "none",
    striped = false,
    animated = false,
    indeterminate = false,
    pill = true,
    segments,
    className = "",
}) => {
    const percent = Math.round((Math.min(max, Math.max(0, value)) / max) * 100);
    const rounded = pill ? "rounded-full" : "rounded-[var(--radius-xs)]";
    const valueText = `${percent}%`;

    return (
        <div className={cn("flex w-full flex-col gap-1", className)}>
            {(label || showValue === "above") && (
                <div className="flex items-center justify-between text-[length:var(--font-size-sm)]">
                    <span className="font-medium text-ink">{label}</span>
                    {showValue === "above" && !indeterminate && <span className="font-semibold text-ink-muted tabular-nums">{valueText}</span>}
                </div>
            )}
            <div className="flex items-center gap-2">
                <div
                    role="progressbar"
                    aria-valuenow={indeterminate ? undefined : percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className={cn("relative flex-1 overflow-hidden bg-surface-active", heights[showValue === "inside" ? "lg" : size], rounded)}
                >
                    {segments ? (
                        <div className="flex h-full">
                            {segments.map((segment, i) => (
                                <div
                                    key={i}
                                    title={segment.label}
                                    className={cn("h-full transition-[width] duration-150 ease-out", fillColors[segment.color])}
                                    style={{ width: `${(segment.value / max) * 100}%` }}
                                />
                            ))}
                        </div>
                    ) : (
                        <div
                            className={cn(
                                "flex h-full items-center justify-center transition-[width] duration-150 ease-out",
                                fillColors[color],
                                rounded,
                                animated && "animate-[progress-stripes_1s_linear_infinite]",
                                indeterminate && "absolute w-2/5 animate-[progress-slide_1.2s_ease-in-out_infinite]"
                            )}
                            style={{ ...(indeterminate ? {} : { width: `${percent}%` }), ...(striped || animated ? stripeStyle : {}) }}
                        >
                            {showValue === "inside" && percent >= 10 && (
                                <span className={cn("text-[length:var(--font-size-2xs)] font-bold", color === "warning" ? "text-warning-on-solid" : "text-white")}>{valueText}</span>
                            )}
                        </div>
                    )}
                </div>
                {showValue === "right" && !indeterminate && (
                    <span className="w-9 shrink-0 text-right text-[length:var(--font-size-sm)] font-semibold text-ink-muted tabular-nums">{valueText}</span>
                )}
            </div>
        </div>
    );
};

interface CircleProgressProps {
    value?: number;
    max?: number;
    color?: ColorName;
    size?: number; // Width in px
    thickness?: number;
    showValue?: boolean;
    label?: React.ReactNode; // Small text under the number
    indeterminate?: boolean;
}

// Round progress
const CircleProgress: React.FC<CircleProgressProps> = ({
    value = 0,
    max = 100,
    color = "primary",
    size = 64,
    thickness = 6,
    showValue = true,
    label,
    indeterminate = false,
}) => {
    const percent = Math.round((Math.min(max, Math.max(0, value)) / max) * 100);
    const radius = (size - thickness) / 2;
    const length = 2 * Math.PI * radius;

    return (
        <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} className={cn("-rotate-90", indeterminate && "animate-spin")}>
                <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--color-surface-active)" strokeWidth={thickness} />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={strokeColors[color]}
                    strokeWidth={thickness}
                    strokeLinecap="round"
                    strokeDasharray={length}
                    strokeDashoffset={indeterminate ? length * 0.7 : length * (1 - percent / 100)}
                    className="transition-[stroke-dashoffset] duration-150 ease-out"
                />
            </svg>
            {showValue && !indeterminate && (
                <span className="absolute flex flex-col items-center leading-tight">
                    <span className="font-bold text-ink tabular-nums" style={{ fontSize: Math.max(10, size / 4.5) }}>
                        {percent}%
                    </span>
                    {label && <span className="text-[length:var(--font-size-2xs)] text-ink-muted">{label}</span>}
                </span>
            )}
        </div>
    );
};

export { Progress, CircleProgress };
export default Progress;
