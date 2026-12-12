import React from "react";
import { type LucideIcon } from "lucide-react";
import { type ColorName, accentBorderColors, softColors, solidColors } from "@/utils/colors";

interface StatCardProps {
    label: string;
    value: string | number;
    icon?: LucideIcon;
    color?: string;
    bg?: string;
    className?: string;
    isLoading?: boolean;
    variant?: ColorName; // Used by soft, solid and accent
    appearance?: "default" | "soft" | "solid" | "accent";
    trend?: string; // e.g. "+12%"
    size?: "sm" | "md" | "lg";
    roundIcon?: boolean;
    pill?: boolean;
}

const sizeConfigs = {
    sm: {
        card: "p-1.5 gap-1.5",
        accentPad: "pl-1.5", // + 4px color line = 10px, same as before
        label: "text-[length:var(--font-size-xs)] leading-4",
        value: "text-[length:var(--font-size-lg)] leading-5",
        skeleton: "h-[18px] mt-0.5",
        trend: "text-[length:var(--font-size-2xs)] leading-3.5",
        iconBox: "w-9 h-9",
        iconBoxTrend: "w-[50px] h-[50px]",
        iconSize: 17,
        iconSizeTrend: 21,
    },
    md: {
        card: "p-2 gap-2",
        accentPad: "pl-2", // + 4px color line = 12px, same as before
        label: "text-[length:var(--font-size-sm)] leading-[18px]",
        value: "text-[length:var(--font-size-h4)] leading-6",
        skeleton: "h-[22px] mt-0.5",
        trend: "text-[length:var(--font-size-xs)] leading-4",
        iconBox: "w-[42px] h-[42px]",
        iconBoxTrend: "w-[58px] h-[58px]",
        iconSize: 20,
        iconSizeTrend: 24,
    },
    lg: {
        card: "p-3 gap-3",
        accentPad: "pl-3", // + 4px color line = 16px, same as before
        label: "text-[length:var(--font-size-base)] leading-5",
        value: "text-[length:var(--font-size-h3)] leading-7",
        skeleton: "h-[26px] mt-0.5",
        trend: "text-[length:var(--font-size-sm)] leading-4",
        iconBox: "w-12 h-12",
        iconBoxTrend: "w-16 h-16",
        iconSize: 22,
        iconSizeTrend: 26,
    },
};

const StatCard: React.FC<StatCardProps> = ({
    label,
    value,
    icon: Icon,
    color = "text-primary",
    bg = "bg-primary-soft",
    className = "",
    isLoading = false,
    variant = "primary",
    appearance = "default",
    trend,
    size = "md",
    roundIcon = false,
    pill = false,
}) => {
    const isColored = appearance === "soft" || appearance === "solid";
    const plainClass = "bg-white border-line hover:border-line-input-hover";
    // Accent: color line = left border, and on hover the whole border takes that color
    const accentClass = `bg-white border-line border-l-4 ${accentBorderColors[variant]}`;
    const boxClass = { default: plainClass, accent: accentClass, soft: softColors[variant], solid: solidColors[variant] }[appearance];

    const s = sizeConfigs[size];
    const hasTrend = Boolean(trend);
    const iconBoxSize = hasTrend ? s.iconBoxTrend : s.iconBox;
    const iconSize = hasTrend ? s.iconSizeTrend : s.iconSize;

    return (
        <div className={`relative overflow-hidden ${s.card} ${appearance === "accent" ? s.accentPad : ""} ${pill ? "rounded-full" : "rounded-[var(--radius-detail-modal)]"} border ${boxClass} shadow-xs flex items-center transition-colors cursor-default group ${className}`}>
            {Icon && (
                <div className={`${iconBoxSize} ${roundIcon || pill ? "rounded-full" : "rounded"} ${isColored ? "bg-white/25" : `${bg} ${color}`} flex items-center justify-center shrink-0`}>
                    <Icon size={iconSize} />
                </div>
            )}
            <div className="flex flex-col flex-1 min-w-0">
                <span className={`${s.label} font-medium truncate ${isColored ? "" : "text-ink-muted"}`}>{label}</span>
                {isLoading ? <div className={`${s.skeleton} w-16 bg-surface-tint animate-pulse rounded`}></div> : <span className={`${s.value} font-bold truncate ${isColored ? "" : "text-ink"}`}>{value}</span>}
                {trend && (
                    <span className={`${s.trend} font-semibold ${isColored ? "" : trend.startsWith("-") ? "text-danger-text" : "text-success-text"}`}>
                        {trend}
                    </span>
                )}
            </div>
        </div>
    );
};

export default StatCard;

