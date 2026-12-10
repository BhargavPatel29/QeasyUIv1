import React from "react";
import { type LucideIcon } from "lucide-react";
export interface DropdownMenuItem {
    label: string;
    icon?: LucideIcon;
    onClick: () => void;
    variant?: "default" | "danger" | "success";
    disabled?: boolean;
    divider?: boolean;
}
interface DropdownMenuProps {
    trigger: React.ReactNode;
    items: DropdownMenuItem[];
    align?: "left" | "right";
    className?: string;
}
declare const DropdownMenu: React.FC<DropdownMenuProps>;
export default DropdownMenu;
