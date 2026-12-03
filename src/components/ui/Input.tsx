import React from "react";
import { type LucideIcon, X } from "lucide-react";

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
    prefixText?: string; // Small text box before the input
    suffixText?: string;
    success?: string;
    hint?: string;
}

const Input = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
    ({ label, error, required, multiline = false, className = "", inputClassName = "", rows = 3, icon: Icon, rightElement, allowEnterSubmit = false, clearable, onClear, inputMode, appearance = "outline", inputSize = "md", pill = false, prefixText, suffixText, success, hint, ...props }, ref) => {
        const [isFocused, setIsFocused] = React.useState(false);
        const isNumeric = props.type === "number" || props.type === "date" || props.type === "time" || props.type === "tel";
        const fontClass = isNumeric ? "font-numeric" : "";
        const stateClass = (props.disabled || props.readOnly)
            ? "bg-[#eef3f8] text-[#516375] cursor-not-allowed"
            : appearance === "filled" ? "bg-[#eef3f8] text-[#1f2d3d]" : "bg-white text-[#1f2d3d]";
        const borderColor = error
            ? "border-[#c5202b]"
            : success ? "border-[#18803a]" : appearance === "filled" ? "border-transparent" : "border-[#adbdcc] hover:border-[#8fa5ba]";
        const boxClass = appearance === "underline" ? "border-b" : `border ${pill ? "rounded-full" : "rounded"}`;
        const joinClass = `${prefixText ? "rounded-l-none" : ""} ${suffixText ? "rounded-r-none" : ""}`;
        const textClass = { sm: "text-[12px]", md: "text-[13px]", lg: "text-[14px]" }[inputSize];
        const addonClass = "flex items-center px-2.5 border border-[#adbdcc] bg-[#eef3f8] text-[13px] text-[#516375] whitespace-nowrap self-stretch";
        const inputBaseClass =
            `w-full min-w-0 ${boxClass} ${borderColor} ${joinClass} ${stateClass} ${textClass} focus:outline-none focus:ring-2 focus:ring-[#155fb5]/15 focus:border-[#155fb5] transition-all placeholder:text-[#8795a3] ${fontClass} ${inputClassName}`;

        const isDateTime = props.type === "date" || props.type === "time";
        const hasValue = props.value !== undefined && props.value !== null && String(props.value).length > 0;
        const effectiveType = (isDateTime && !hasValue && !isFocused) ? "text" : props.type;
        const effectivePlaceholder = props.placeholder || (props.type === "date" ? "Select date" : props.type === "time" ? "Select time" : undefined);

        const showClear = clearable && hasValue && !props.disabled && !props.readOnly;
        const effectiveRightElement = rightElement || (showClear ? (
            <button
                type="button"
                onClick={onClear}
                className="p-1 text-[#8795a3] hover:text-[#1f2d3d] transition-colors rounded focus:outline-none"
                tabIndex={-1}
            >
                <X size={14} />
            </button>
        ) : null);

        const iconLeft = multiline ? "left-3" : { sm: "left-1", md: "left-[7px]", lg: "left-3" }[inputSize];
        const iconPadding = multiline ? "pl-9" : { sm: "pl-[26px]", md: "pl-[31px]", lg: "pl-9" }[inputSize];
        const paddingLeft = Icon ? iconPadding : isDateTime ? "px-2.5" : "px-3";
        const paddingRight = effectiveRightElement ? "pr-9" : isDateTime ? "px-2.5" : "px-3";
        const heightClass = multiline ? "py-2" : { sm: "h-6", md: "h-[30px]", lg: "h-10" }[inputSize];

        // Auto inputMode for mobile keyboard
        const computedInputMode = inputMode || (
            props.type === "number" ? "decimal" :
            props.type === "tel" ? "tel" :
            props.type === "email" ? "email" :
            props.type === "search" ? "search" : undefined
        );

        const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            if (!multiline && e.key === "Enter" && !allowEnterSubmit) {
                e.preventDefault();
            }
            if (props.onKeyDown) {
                props.onKeyDown(e as any);
            }
        };

        const { value, ...inputProps } = props;
        const normalizedValue = value === null ? "" : value;

        return (
            <div className={`flex flex-col ${className}`}>
                {label && (
                    <label className="block text-[13px] font-semibold text-[#1f2d3d] mb-1">
                        {label} {required && <span className="text-[#c5202b]">*</span>}
                    </label>
                )}
                <div className="relative w-full flex items-center">
                    {prefixText && <span className={`${addonClass} rounded-l border-r-0`}>{prefixText}</span>}
                    {Icon && (
                        <div className={`absolute ${iconLeft} ${multiline ? "top-3" : "top-1/2 -translate-y-1/2"} text-[#8795a3] pointer-events-none flex items-center`}>
                            <Icon size={16} strokeWidth={2} className="mr-[2px]" />
                        </div>
                    )}
                    {multiline ? (
                        <textarea
                            ref={ref as React.Ref<HTMLTextAreaElement>}
                            rows={rows}
                            className={`${inputBaseClass} ${paddingLeft} ${paddingRight} ${heightClass}`}
                            {...(inputProps as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
                            value={normalizedValue as string | number | string[]}
                            onKeyDown={handleKeyDown}
                        />
                    ) : (
                        <input
                            ref={ref as React.Ref<HTMLInputElement>}
                            inputMode={computedInputMode}
                            type={effectiveType}
                            placeholder={effectivePlaceholder}
                            className={`${inputBaseClass} ${paddingLeft} ${paddingRight} ${heightClass}`}
                            {...(inputProps as React.InputHTMLAttributes<HTMLInputElement>)}
                            value={normalizedValue as string | number | string[]}
                            onKeyDown={handleKeyDown}
                            onFocus={(e) => {
                                if (isDateTime) {
                                    setIsFocused(true);
                                }
                                if (props.onFocus) props.onFocus(e);
                            }}
                            onBlur={(e) => {
                                if (isDateTime) {
                                    setIsFocused(false);
                                }
                                if (props.onBlur) props.onBlur(e);
                            }}
                            onClick={(e) => {
                                if (isDateTime && (e.currentTarget as any).showPicker) {
                                    try { (e.currentTarget as any).showPicker(); } catch {}
                                }
                                if (props.onClick) props.onClick(e);
                            }}
                        />
                    )}
                    {suffixText && <span className={`${addonClass} rounded-r border-l-0`}>{suffixText}</span>}
                    {effectiveRightElement && <div className="absolute right-0 top-0 bottom-0 flex items-center pr-2">{effectiveRightElement}</div>}
                </div>
                {error && <span className="text-[11px] text-[#c5202b] mt-1">{error}</span>}
                {!error && success && <span className="text-[11px] text-[#17753a] mt-1">{success}</span>}
                {!error && !success && hint && <span className="text-[11px] text-[#5c6f82] mt-1">{hint}</span>}
            </div>
        );
    }
);

Input.displayName = "Input";

export { Input };
