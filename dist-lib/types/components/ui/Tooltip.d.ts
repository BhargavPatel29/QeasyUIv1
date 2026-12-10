import React from "react";
interface TooltipProps {
    children: React.ReactNode;
    content: React.ReactNode;
    position?: "top" | "bottom" | "left" | "right";
    className?: string;
    tooltipClassName?: string;
    style?: React.CSSProperties;
    color?: "dark" | "light" | "primary" | "success" | "danger";
}
export declare const Tooltip: React.FC<TooltipProps>;
export default Tooltip;
