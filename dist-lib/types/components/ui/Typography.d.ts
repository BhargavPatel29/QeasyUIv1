import React from "react";
export type TypographyVariant = "display" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "subtitle" | "body-lg" | "body" | "body-sm" | "caption" | "overline" | "label" | "code" | "number";
export type TypographyColor = "default" | "muted" | "light" | "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "white";
interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
    variant?: TypographyVariant;
    color?: TypographyColor;
    weight?: "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold";
    align?: "left" | "center" | "right" | "justify";
    transform?: "uppercase" | "lowercase" | "capitalize";
    italic?: boolean;
    underline?: boolean;
    strike?: boolean;
    truncate?: boolean;
    lines?: 2 | 3 | 4;
    as?: React.ElementType;
}
declare const Typography: React.FC<TypographyProps>;
export { Typography };
export default Typography;
