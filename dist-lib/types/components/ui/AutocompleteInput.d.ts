import React from "react";
import { type LucideIcon } from "lucide-react";
interface AutocompleteInputProps {
    label?: string;
    value: string;
    onChange: (val: string) => void;
    suggestions: string[];
    placeholder?: string;
    icon?: LucideIcon;
    className?: string;
    required?: boolean;
    error?: string;
    minLength?: number;
    multiline?: boolean;
    rows?: number;
}
declare const AutocompleteInput: React.FC<AutocompleteInputProps>;
export { AutocompleteInput };
