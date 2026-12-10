import React from "react";
import { type LucideIcon } from "lucide-react";
export interface DetailRowProps {
    label: string;
    value?: any;
    labelWidth?: string;
    className?: string;
}
export declare const FormSectionContext: React.Context<{
    labelWidth?: string;
}>;
export declare const DetailRow: React.FC<DetailRowProps>;
export declare const FormSectionRow: React.FC<DetailRowProps>;
export interface FormSectionProps {
    title?: React.ReactNode;
    icon?: LucideIcon;
    children: React.ReactNode;
    className?: string;
    contentClassName?: string;
    headerClassName?: string;
    headerActions?: React.ReactNode;
    variant?: "default" | "table";
    labelWidth?: string;
}
declare const FormSection: React.FC<FormSectionProps> & {
    Row: typeof DetailRow;
};
export default FormSection;
