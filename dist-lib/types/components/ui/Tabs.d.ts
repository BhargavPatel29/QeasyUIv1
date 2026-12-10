import React from "react";
import { type LucideIcon } from "lucide-react";
export interface Tab {
    id: string;
    label: React.ReactNode;
    icon?: LucideIcon;
    className?: string;
    disabled?: boolean;
}
interface TabsProps {
    tabs: Tab[];
    activeTab: string;
    onChange: (id: string) => void;
    className?: string;
    fullWidth?: boolean;
    appearance?: "underline" | "pills" | "boxed";
}
export declare const Tabs: React.FC<TabsProps>;
export default Tabs;
