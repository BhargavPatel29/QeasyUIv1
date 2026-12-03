import React from "react";
import { cn } from "@/utils/cn";

export type TypographyVariant =
    | "display"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "subtitle"
    | "body-lg"
    | "body"
    | "body-sm"
    | "caption"
    | "overline"
    | "label"
    | "code"
    | "number";

export type TypographyColor =
    | "default"
    | "muted"
    | "light"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "white";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
    variant?: TypographyVariant;
    color?: TypographyColor;
    weight?: "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold";
    align?: "left" | "center" | "right" | "justify";
    transform?: "uppercase" | "lowercase" | "capitalize";
    italic?: boolean;
    underline?: boolean;
    strike?: boolean;
    truncate?: boolean; // One line with "..."
    lines?: 2 | 3 | 4; // Show at most this many lines
    as?: React.ElementType; // Tag to render, e.g. "span"
}

const variants: Record<TypographyVariant, { tag: React.ElementType; className: string }> = {
    display: { tag: "h1", className: "text-[40px] leading-[48px] font-bold tracking-tight" },
    h1: { tag: "h1", className: "text-[32px] leading-10 font-bold tracking-tight" },
    h2: { tag: "h2", className: "text-[26px] leading-[34px] font-bold" },
    h3: { tag: "h3", className: "text-[22px] leading-[30px] font-semibold" },
    h4: { tag: "h4", className: "text-[18px] leading-[26px] font-semibold" },
    h5: { tag: "h5", className: "text-[15px] leading-[22px] font-semibold" },
    h6: { tag: "h6", className: "text-[13px] leading-5 font-semibold" },
    subtitle: { tag: "p", className: "text-[15px] leading-[22px] font-medium" },
    "body-lg": { tag: "p", className: "text-[15px] leading-6" },
    body: { tag: "p", className: "text-[13px] leading-5" },
    "body-sm": { tag: "p", className: "text-[12px] leading-[18px]" },
    caption: { tag: "span", className: "text-[11px] leading-4" },
    overline: { tag: "span", className: "text-[11px] leading-4 font-semibold uppercase tracking-wider" },
    label: { tag: "label", className: "text-[13px] leading-5 font-semibold" },
    code: { tag: "code", className: "rounded bg-[#eef3f8] px-1 py-0.5 font-mono text-[12px] text-[#b51d27]" },
    number: { tag: "span", className: "font-numeric text-[13px] leading-5" },
};

const colors: Record<TypographyColor, string> = {
    default: "text-[#1f2d3d]",
    muted: "text-[#5c6f82]",
    light: "text-[#8795a3]",
    primary: "text-[#155fb5]",
    secondary: "text-[#516375]",
    success: "text-[#17753a]",
    warning: "text-[#8a5e00]",
    danger: "text-[#c5202b]",
    info: "text-[#0e7490]",
    white: "text-white",
};

const weights = {
    light: "font-light",
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
    extrabold: "font-extrabold",
};

const aligns = { left: "text-left", center: "text-center", right: "text-right", justify: "text-justify" };

const lineClamps = { 2: "line-clamp-2", 3: "line-clamp-3", 4: "line-clamp-4" };

// Text in one of the fixed sizes; muted heading colors come from the variant
const Typography: React.FC<TypographyProps> = ({
    variant = "body",
    color,
    weight,
    align,
    transform,
    italic = false,
    underline = false,
    strike = false,
    truncate = false,
    lines,
    as,
    className,
    children,
    ...props
}) => {
    const { tag, className: variantClass } = variants[variant];
    const Tag = as ?? tag;
    const defaultColor = variant === "caption" || variant === "overline" ? "muted" : "default";

    return (
        <Tag
            className={cn(
                "m-0",
                variantClass,
                variant !== "code" && colors[color ?? defaultColor],
                variant === "code" && color && colors[color],
                weight && weights[weight],
                align && aligns[align],
                transform,
                italic && "italic",
                underline && "underline underline-offset-2",
                strike && "line-through",
                truncate && "truncate",
                lines && lineClamps[lines],
                className
            )}
            {...props}
        >
            {children}
        </Tag>
    );
};

export { Typography };
export default Typography;
