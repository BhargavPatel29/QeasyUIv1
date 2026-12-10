import React from "react";
import { type LucideIcon } from "lucide-react";
interface SelectOption {
    label: string;
    value: any;
    icon?: LucideIcon;
    description?: string;
}
interface SelectProps {
    options?: (string | SelectOption)[];
    value: any;
    onChange: (val: any, opt?: any) => void;
    label?: string;
    className?: string;
    placeholder?: string;
    searchable?: boolean;
    isMulti?: boolean;
    multiLine?: boolean;
    icon?: LucideIcon;
    required?: boolean;
    disabled?: boolean;
    error?: string;
    showOptionIcon?: boolean;
    size?: "sm" | "md" | "lg";
    clearable?: boolean;
    minSearchLength?: number;
    searchAfterChars?: number;
    loadMore?: boolean;
    limit?: number;
    asyncUrl?: string;
    valueKey?: string;
    labelKey?: string;
    descriptionKey?: string | ((opt: any) => string | undefined);
}
declare const Select: React.ForwardRefExoticComponent<SelectProps & React.RefAttributes<HTMLDivElement>>;
export { Select };
