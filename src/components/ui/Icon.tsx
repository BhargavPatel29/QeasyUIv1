import React from "react";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { outlineColors, softColors, solidColors, type ColorName } from "@/utils/colors";

export type IconAppearance = "plain" | "soft" | "solid" | "outline";

interface IconProps {
    icon: LucideIcon;
    color?: ColorName | "muted";
    appearance?: IconAppearance;
    shape?: "square" | "circle";
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    strokeWidth?: number;
    badge?: number | boolean; // Red count or dot on the corner
    spin?: boolean;
    title?: string;
    className?: string;
}

const iconSizes = { xs: 12, sm: 16, md: 20, lg: 24, xl: 32 };
const boxSizes = { xs: "w-5 h-5", sm: "w-7 h-7", md: "w-9 h-9", lg: "w-11 h-11", xl: "w-14 h-14" };

const plainColors: Record<ColorName | "muted", string> = {
    primary: "text-primary",
    secondary: "text-ink-muted",
    success: "text-success",
    warning: "text-warning-border",
    danger: "text-danger",
    info: "text-info",
    dark: "text-ink",
    muted: "text-ink-light",
};

// An icon alone, or inside a colored box
const Icon: React.FC<IconProps> = ({
    icon: IconShape,
    color = "primary",
    appearance = "plain",
    shape = "square",
    size = "md",
    strokeWidth = 2,
    badge,
    spin = false,
    title,
    className = "",
}) => {
    const colorName: ColorName = color === "muted" ? "secondary" : color;
    const isPlain = appearance === "plain";
    const boxColor = { plain: plainColors[color], soft: softColors[colorName], solid: solidColors[colorName], outline: outlineColors[colorName] }[appearance];

    return (
        <span
            title={title}
            className={cn(
                "relative inline-flex shrink-0 items-center justify-center",
                boxColor,
                !isPlain && cn(boxSizes[size], "border", shape === "circle" ? "rounded-full" : "rounded"),
                appearance === "soft" && "border-transparent",
                className
            )}
        >
            <IconShape size={iconSizes[size]} strokeWidth={strokeWidth} className={cn(spin && "animate-spin")} />
            {badge !== undefined && badge !== false && (
                <span
                    className={cn(
                        "absolute flex items-center justify-center rounded-full bg-danger font-bold text-white ring-2 ring-white",
                        badge === true ? "-top-0.5 -right-0.5 h-2 w-2" : "-top-1.5 -right-1.5 h-4 min-w-4 px-1 text-[length:var(--font-size-2xs)]"
                    )}
                >
                    {badge === true ? null : badge}
                </span>
            )}
        </span>
    );
};

export { Icon };
export default Icon;
