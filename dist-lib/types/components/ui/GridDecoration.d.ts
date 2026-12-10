import React from "react";
export type GridDecorationPattern = "shapes" | "blobs" | "aurora" | "bubbles" | "dots" | "grid" | "squares" | "diagonal" | "cross" | "checker" | "rings" | "waves" | "zigzag" | "hexagon" | "triangles";
interface GridDecorationProps {
    className?: string;
    opacity?: number;
    showOverlay?: boolean;
    color?: "red" | "blue" | "green" | "purple" | "orange";
    pattern?: GridDecorationPattern;
}
declare const GridDecoration: React.FC<GridDecorationProps>;
export default GridDecoration;
