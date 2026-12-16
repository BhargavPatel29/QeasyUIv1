import type { LucideIcon } from "lucide-react";
import type { DetailAppearance, DetailItem } from "../../pages/DetailModal";
export interface InfoSectionProps {
    title?: string;
    icon?: LucideIcon;
    items: DetailItem[];
    columns?: 1 | 2;
    appearance?: DetailAppearance;
    className?: string;
}
export declare function InfoSectionHeader({ title, icon: Icon, plain }: {
    title: string;
    icon?: LucideIcon;
    plain?: boolean;
}): import("react").JSX.Element;
export declare function InfoSectionItems({ items, columns, appearance, }: {
    items: DetailItem[];
    columns?: 1 | 2;
    appearance?: DetailAppearance;
}): import("react").JSX.Element;
export declare function InfoSection({ title, icon, items, columns, appearance, className }: InfoSectionProps): import("react").JSX.Element;
export default InfoSection;
