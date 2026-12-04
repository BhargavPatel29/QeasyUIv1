import React from "react";
import { type LucideIcon } from "lucide-react";
import { type ColorName, fillColors, softColors, solidColors } from "@/utils/colors";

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
    vertical?: boolean; // Icon above the text
    trend?: string; // e.g. "+12%"
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon: Icon, color = "text-primary", bg = "bg-primary-soft", className = "", isLoading = false, variant = "primary", appearance = "default", vertical = false, trend }) => {
    const isColored = appearance === "soft" || appearance === "solid";
    const plainClass = "bg-white border-line hover:border-line-input-hover";
    const boxClass = { default: plainClass, accent: plainClass, soft: softColors[variant], solid: solidColors[variant] }[appearance];

    return (
        <div className={`relative overflow-hidden p-3.5 rounded border ${boxClass} shadow-[0_1px_2px_rgba(31,45,61,0.06)] flex ${vertical ? "flex-col items-start" : "items-center"} gap-3 transition-colors cursor-default group ${className}`}>
            {appearance === "accent" && <span className={`absolute inset-y-0 left-0 w-1 ${fillColors[variant]}`} />}
            {Icon && (
                <div className={`w-10 h-10 rounded ${isColored ? "bg-white/25" : `${bg} ${color}`} flex items-center justify-center shrink-0`}>
                    <Icon size={20} />
                </div>
            )}
            <div className="flex flex-col flex-1">
                <span className={`text-[length:var(--font-size-sm)] font-medium ${isColored ? "" : "text-ink-muted"}`}>{label}</span>
                {isLoading ? <div className="h-6 w-16 bg-surface-tint animate-pulse rounded mt-1"></div> : <span className={`text-[length:var(--font-size-h4)] leading-6 font-bold ${isColored ? "" : "text-ink"}`}>{value}</span>}
                {trend && (
                    <span className={`text-[length:var(--font-size-xs)] font-semibold ${isColored ? "" : trend.startsWith("-") ? "text-danger-text" : "text-success-text"}`}>
                        {trend}
                    </span>
                )}
            </div>
        </div>
    );
};

export default StatCard;

