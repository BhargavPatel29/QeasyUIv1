import React from "react";
import { type LucideIcon } from "lucide-react";
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    icon?: LucideIcon;
    required?: boolean;
    appearance?: "outline" | "filled" | "underline";
    success?: string;
    hint?: string;
    showCount?: boolean;
    resizable?: boolean;
}
declare const Textarea: React.FC<TextareaProps>;
export { Textarea };
