import React from "react";
import { type ColorName } from "../../utils/colors";
export type PaginationAppearance = "joined" | "separated" | "soft" | "simple" | "minimal";
interface PaginationProps {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
    appearance?: PaginationAppearance;
    size?: "sm" | "md" | "lg";
    color?: ColorName;
    pill?: boolean;
    showFirstLast?: boolean;
    showLabels?: boolean;
    siblings?: number;
    className?: string;
}
declare const Pagination: React.FC<PaginationProps>;
export { Pagination };
export default Pagination;
