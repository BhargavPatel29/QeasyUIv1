import React from "react";
interface FilterMenuProps {
    children: React.ReactNode;
    activeCount?: number;
    align?: "left" | "right";
    label?: string;
    variant?: "primary" | "secondary";
}
declare const FilterMenu: React.FC<FilterMenuProps>;
export default FilterMenu;
