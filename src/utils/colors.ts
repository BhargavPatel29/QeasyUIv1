// Color classes shared by the components that have color variants
export type ColorName = "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "dark";

export const solidColors: Record<ColorName, string> = {
    primary: "bg-primary text-white border-primary",
    secondary: "bg-secondary text-white border-secondary",
    success: "bg-success text-white border-success",
    warning: "bg-warning text-warning-on-solid border-warning",
    danger: "bg-danger text-white border-danger",
    info: "bg-info text-white border-info",
    dark: "bg-surface-dark text-white border-surface-dark",
};

export const softColors: Record<ColorName, string> = {
    primary: "bg-primary-soft text-primary border-primary-border",
    secondary: "bg-surface-muted text-ink-secondary border-line",
    success: "bg-success-soft text-success-text border-success-border",
    warning: "bg-warning-soft text-warning-text border-warning-soft-border",
    danger: "bg-danger-soft text-danger-text border-danger-border",
    info: "bg-info-soft text-info border-info-border",
    dark: "bg-surface-dark-soft text-ink border-line-dark",
};

export const outlineColors: Record<ColorName, string> = {
    primary: "bg-white text-primary border-primary",
    secondary: "bg-white text-ink-muted border-secondary",
    success: "bg-white text-success-text border-success",
    warning: "bg-white text-warning-text border-warning-border",
    danger: "bg-white text-danger-text border-danger",
    info: "bg-white text-info border-info",
    dark: "bg-white text-ink border-surface-dark",
};

// Accent (color line) boxes — Alert, Toast, StatCard: the line is the left border itself
// (so it follows the round corners), and on hover the whole border takes the same color
export const accentBorderColors: Record<ColorName, string> = {
    primary: "border-l-primary hover:border-primary",
    secondary: "border-l-secondary hover:border-secondary",
    success: "border-l-success hover:border-success",
    warning: "border-l-warning hover:border-warning",
    danger: "border-l-danger hover:border-danger",
    info: "border-l-info hover:border-info",
    dark: "border-l-surface-dark hover:border-surface-dark",
};

// Background only (switch, dot, line)
export const fillColors: Record<ColorName, string> = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    success: "bg-success",
    warning: "bg-warning",
    danger: "bg-danger",
    info: "bg-info",
    dark: "bg-surface-dark",
};
