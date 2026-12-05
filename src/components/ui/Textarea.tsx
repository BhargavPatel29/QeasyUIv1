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
    showCount?: boolean; // Number of letters typed
    resizable?: boolean;
}

const Textarea: React.FC<TextareaProps> = ({ label, error, required, icon: Icon, appearance = "outline", success, hint, showCount = false, resizable = true, className = "", ...props }) => {
    const stateClass = props.disabled || props.readOnly
        ? "bg-surface-muted text-ink-secondary cursor-not-allowed"
        : appearance === "filled" ? "bg-surface-muted text-ink" : "bg-white text-ink";
    const borderColor = error
        ? "border-danger"
        : success ? "border-success" : appearance === "filled" ? "border-transparent" : "border-line-input hover:border-line-input-hover";
    const textareaBaseClass =
        `w-full ${appearance === "underline" ? "border-b" : "border rounded"} ${borderColor} ${stateClass} ${resizable ? "" : "resize-none"} text-[length:var(--font-size-base)] leading-5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-line-focus transition-all placeholder:text-ink-light py-2`;

    const paddingX = Icon ? "pl-[31px] pr-3" : "px-3";

    const { value, ...textareaProps } = props;
    const normalizedValue = value === null ? "" : value;

    return (
        <div className="flex flex-col w-full">
            {label && (
                <label className="block text-[length:var(--font-size-base)] font-semibold text-ink mb-1">
                    {label} {required && <span className="text-danger">*</span>}
                </label>
            )}
            <div className="relative w-full flex items-start">
                {Icon && (
                    <div className="absolute left-[7px] top-[10px] text-ink-light pointer-events-none flex items-center">
                        <Icon size={16} strokeWidth={2} className="mr-[2px]" />
                    </div>
                )}
                <textarea className={`${textareaBaseClass} ${paddingX} ${className}`} {...textareaProps} value={normalizedValue as string | number | string[]} />
            </div>
            {error && <span className="text-[length:var(--font-size-xs)] text-danger mt-1">{error}</span>}
            {!error && success && <span className="text-[length:var(--font-size-xs)] text-success-text mt-1">{success}</span>}
            {!error && !success && hint && <span className="text-[length:var(--font-size-xs)] text-ink-muted mt-1">{hint}</span>}
            {showCount && (
                <span className="text-[length:var(--font-size-xs)] text-ink-muted mt-1 self-end">
                    {String(value ?? "").length}
                    {props.maxLength ? ` / ${props.maxLength}` : ""}
                </span>
            )}
        </div>
    );
};

export { Textarea };

