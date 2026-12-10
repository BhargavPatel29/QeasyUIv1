import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
export interface DetailItem {
    label: string;
    value: ReactNode;
    fullWidth?: boolean;
}
export interface DetailColumn {
    header: string;
    align?: "left" | "right";
    className?: string;
}
interface DetailSectionHeader {
    title?: string;
    icon?: LucideIcon;
}
export interface DetailItemsSection extends DetailSectionHeader {
    items: DetailItem[];
    columns?: 1 | 2;
}
export interface DetailListSection extends DetailSectionHeader {
    columns: DetailColumn[];
    rows: ReactNode[][];
    total?: ReactNode[];
}
export interface DetailTextSection extends DetailSectionHeader {
    text: ReactNode;
}
export type DetailSection = DetailItemsSection | DetailListSection | DetailTextSection;
export type DetailAppearance = "bordered" | "plain" | "striped" | "stacked";
export interface DetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: ReactNode;
    sections: DetailSection[];
    footer?: ReactNode;
    maxWidth?: string;
    appearance?: DetailAppearance;
    isLoading?: boolean;
    position?: "center" | "top" | "bottom";
}
export declare function DetailModal({ isOpen, onClose, title, sections, footer, maxWidth, appearance, isLoading, position, }: DetailModalProps): import("react").JSX.Element;
export default DetailModal;
