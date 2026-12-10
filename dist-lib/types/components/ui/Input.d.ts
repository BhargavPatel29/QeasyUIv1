import React from "react";
import { type LucideIcon } from "lucide-react";
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
    label?: string;
    error?: string;
    multiline?: boolean;
    rows?: number;
    icon?: LucideIcon;
    rightElement?: React.ReactNode;
    allowEnterSubmit?: boolean;
    clearable?: boolean;
    onClear?: () => void;
    inputClassName?: string;
    appearance?: "outline" | "filled" | "underline";
    inputSize?: "sm" | "md" | "lg";
    pill?: boolean;
    prefixText?: string;
    suffixText?: string;
    success?: string;
    hint?: string;
    openPickerOnClick?: boolean;
    showDateFormat?: boolean;
}
declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement | HTMLTextAreaElement>>;
export { Input };
