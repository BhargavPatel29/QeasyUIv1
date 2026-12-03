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
        ? "bg-[#eef3f8] text-[#516375] cursor-not-allowed"
        : appearance === "filled" ? "bg-[#eef3f8] text-[#1f2d3d]" : "bg-white text-[#1f2d3d]";
    const borderColor = error
        ? "border-[#c5202b]"
        : success ? "border-[#18803a]" : appearance === "filled" ? "border-transparent" : "border-[#adbdcc] hover:border-[#8fa5ba]";
    const textareaBaseClass =
        `w-full ${appearance === "underline" ? "border-b" : "border rounded"} ${borderColor} ${stateClass} ${resizable ? "" : "resize-none"} text-[13px] focus:outline-none focus:ring-2 focus:ring-[#155fb5]/15 focus:border-[#155fb5] transition-all placeholder:text-[#8795a3] py-2`;

    const paddingLeft = Icon ? "pl-9" : "px-3";

    const { value, ...textareaProps } = props;
    const normalizedValue = value === null ? "" : value;

    return (
        <div className="flex flex-col w-full">
            {label && (
                <label className="block text-[13px] font-semibold text-[#1f2d3d] mb-1">
                    {label} {required && <span className="text-[#c5202b]">*</span>}
                </label>
            )}
            <div className="relative w-full flex items-start">
                {Icon && (
                    <div className="absolute left-3 top-3 text-[#8795a3] pointer-events-none flex items-center">
                        <Icon size={16} strokeWidth={2} className="mr-[2px]" />
                    </div>
                )}
                <textarea className={`${textareaBaseClass} ${paddingLeft} ${className}`} {...textareaProps} value={normalizedValue as string | number | string[]} />
            </div>
            {error && <span className="text-[11px] text-[#c5202b] mt-1">{error}</span>}
            {!error && success && <span className="text-[11px] text-[#17753a] mt-1">{success}</span>}
            {!error && !success && hint && <span className="text-[11px] text-[#5c6f82] mt-1">{hint}</span>}
            {showCount && (
                <span className="text-[11px] text-[#5c6f82] mt-1 self-end">
                    {String(value ?? "").length}
                    {props.maxLength ? ` / ${props.maxLength}` : ""}
                </span>
            )}
        </div>
    );
};

export { Textarea };

