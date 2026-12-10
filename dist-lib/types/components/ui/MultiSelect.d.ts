import React from "react";
import { type LucideIcon } from "lucide-react";
interface MultiSelectOption {
    id: number | string;
    label: string;
}
interface MultiSelectProps {
    options?: MultiSelectOption[];
    value: Array<number | string>;
    onChange: (selected: Array<number | string>, selectedOpts?: any[]) => void;
    label?: string;
    className?: string;
    placeholder?: string;
    icon?: LucideIcon;
    required?: boolean;
    disabled?: boolean;
    allowCustom?: boolean;
    limit?: number;
    asyncUrl?: string;
    valueKey?: string;
    labelKey?: string;
}
declare const MultiSelect: React.FC<MultiSelectProps>;
export { MultiSelect };
