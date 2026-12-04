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
    display: { tag: "h1", className: "text-[length:var(--font-size-display)] leading-[48px] font-bold tracking-tight" },
    h1: { tag: "h1", className: "text-[length:var(--font-size-h1)] leading-10 font-bold tracking-tight" },
    h2: { tag: "h2", className: "text-[length:var(--font-size-h2)] leading-[34px] font-bold" },
    h3: { tag: "h3", className: "text-[length:var(--font-size-h3)] leading-[30px] font-semibold" },
    h4: { tag: "h4", className: "text-[length:var(--font-size-h4)] leading-[26px] font-semibold" },
    h5: { tag: "h5", className: "text-[length:var(--font-size-lg)] leading-[22px] font-semibold" },
    h6: { tag: "h6", className: "text-[length:var(--font-size-base)] leading-5 font-semibold" },
    subtitle: { tag: "p", className: "text-[length:var(--font-size-lg)] leading-[22px] font-medium" },
    "body-lg": { tag: "p", className: "text-[length:var(--font-size-lg)] leading-6" },
    body: { tag: "p", className: "text-[length:var(--font-size-base)] leading-5" },
    "body-sm": { tag: "p", className: "text-[length:var(--font-size-sm)] leading-[18px]" },
    caption: { tag: "span", className: "text-[length:var(--font-size-xs)] leading-4" },
    overline: { tag: "span", className: "text-[length:var(--font-size-xs)] leading-4 font-semibold uppercase tracking-wider" },
    label: { tag: "label", className: "text-[length:var(--font-size-base)] leading-5 font-semibold" },
    code: { tag: "code", className: "rounded bg-surface-muted px-1 py-0.5 font-mono text-[length:var(--font-size-sm)] text-danger-text" },
    number: { tag: "span", className: "font-numeric text-[length:var(--font-size-base)] leading-5" },
};

const colors: Record<TypographyColor, string> = {
    default: "text-ink",
    muted: "text-ink-muted",
    light: "text-ink-light",
    primary: "text-primary",
    secondary: "text-ink-secondary",
    success: "text-success-text",
    warning: "text-warning-text",
    danger: "text-danger",
    info: "text-info",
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
