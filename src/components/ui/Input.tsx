import React from "react";
import { flushSync } from "react-dom";
import { type LucideIcon, Calendar, Eye, EyeOff, X } from "lucide-react";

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
    openPickerOnClick?: boolean; // date/time: open the native picker when the field is clicked (default true)
    showDateFormat?: boolean; // date/time: always show the dd-mm-yyyy format instead of the "Select date" text, so a click can type straight away
}

const Input = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
    ({ label, error, required, multiline = false, className = "", inputClassName = "", rows = 3, icon: Icon, rightElement, allowEnterSubmit = false, clearable, onClear, inputMode, appearance = "outline", inputSize = "md", pill = false, prefixText, suffixText, success, hint, openPickerOnClick = true, showDateFormat = false, ...props }, ref) => {
        const [isFocused, setIsFocused] = React.useState(false);
        const [showPassword, setShowPassword] = React.useState(false);
        const inputElRef = React.useRef<HTMLInputElement | null>(null);
        const pickerOpenRef = React.useRef(false); // calendar was opened from the icon
        const setInputRef = React.useCallback((el: HTMLInputElement | null) => {
            inputElRef.current = el;
            if (typeof ref === "function") ref(el);
            else if (ref) (ref as React.MutableRefObject<HTMLInputElement | HTMLTextAreaElement | null>).current = el;
        }, [ref]);
        const isNumeric = props.type === "number" || props.type === "date" || props.type === "time" || props.type === "tel";
        const fontClass = isNumeric ? "font-numeric" : "";
        const stateClass = (props.disabled || props.readOnly)
            ? "bg-surface-muted text-ink-secondary cursor-not-allowed"
            : appearance === "filled" ? "bg-surface-muted text-ink" : "bg-white text-ink";
        const borderColor = error
            ? "border-danger"
            : success ? "border-success" : appearance === "filled" ? "border-transparent" : "border-line-input hover:border-line-input-hover";
        const boxClass = appearance === "underline" ? "border-b" : `border ${pill ? "rounded-full" : "rounded"}`;
        const joinClass = `${prefixText ? "rounded-l-none" : ""} ${suffixText ? "rounded-r-none" : ""}`;
        const textClass = { sm: "text-[length:var(--font-size-sm)]", md: "text-[length:var(--font-size-base)]", lg: "text-[length:var(--font-size-md)]" }[inputSize];
        const addonClass = `flex items-center px-2.5 border border-line-input bg-surface-muted ${textClass} text-ink-secondary whitespace-nowrap self-stretch`;
        const inputBaseClass =
            `w-full min-w-0 ${boxClass} ${borderColor} ${joinClass} ${stateClass} ${textClass} focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-line-focus transition-all placeholder:text-ink-light ${fontClass} ${inputClassName}`;

        const isDateTime = props.type === "date" || props.type === "time";
        const isPassword = !multiline && props.type === "password";
        const hasValue = props.value !== undefined && props.value !== null && String(props.value).length > 0;
        const effectiveType = isPassword
            ? (showPassword ? "text" : "password")
            : (isDateTime && !hasValue && !isFocused && !showDateFormat) ? "text" : props.type;
        const effectivePlaceholder = props.placeholder || (props.type === "date" ? "Select date" : props.type === "time" ? "Select time" : undefined);

        const showClear = clearable && hasValue && !props.disabled && !props.readOnly;
        const clearButton = showClear ? (
            <button
                type="button"
                onClick={onClear}
                className="p-1 text-ink-light hover:text-ink transition-colors rounded focus:outline-none cursor-pointer"
                tabIndex={-1}
            >
                <X size={14} />
            </button>
        ) : null;
        const passwordButton = isPassword ? (
            <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={props.disabled}
                aria-label={showPassword ? "Hide password" : "Show password"}
                title={showPassword ? "Hide password" : "Show password"}
                className="p-1 text-ink-light hover:text-ink transition-colors rounded focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                tabIndex={-1}
            >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
        ) : null;
        // Date: calendar icon toggles the native picker. Open = focus first (switches an empty input
        // from "text" to "date"), then showPicker; the next click closes it by blurring the input.
        const toggleDatePicker = () => {
            const input = inputElRef.current;
            if (!input) return;
            if (pickerOpenRef.current) {
                pickerOpenRef.current = false;
                input.blur();
                return;
            }
            flushSync(() => input.focus());
            try { (input as any).showPicker?.(); } catch {}
            pickerOpenRef.current = true;
        };
        const calendarButton = !multiline && props.type === "date" ? (
            <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={toggleDatePicker}
                disabled={props.disabled || props.readOnly}
                aria-label="Open calendar"
                className="p-1 text-ink-muted hover:text-ink transition-colors rounded focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                tabIndex={-1}
            >
                <Calendar size={16} />
            </button>
        ) : null;
        const builtInButtonCount = [clearButton, passwordButton, calendarButton].filter(Boolean).length;
        const effectiveRightElement = rightElement || (
            builtInButtonCount > 0 ? (
                <div className="flex items-center gap-0.5">
                    {clearButton}
                    {passwordButton}
                    {calendarButton}
                </div>
            ) : null
        );

        const iconLeft = multiline ? "left-3" : { sm: "left-1", md: "left-[7px]", lg: "left-3" }[inputSize];
        const iconPadding = multiline ? "pl-9" : { sm: "pl-[26px]", md: "pl-[31px]", lg: "pl-9" }[inputSize];
        const paddingLeft = Icon ? iconPadding : isDateTime ? "px-2.5" : "px-3";
        const paddingRight = effectiveRightElement
            ? (!rightElement && builtInButtonCount > 1 ? "pr-14" : "pr-9")
            : isDateTime ? "px-2.5" : "px-3";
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

        const { value, type: _type, ...inputProps } = props;
        const normalizedValue = value === null ? "" : value;

        return (
            <div className={`flex flex-col ${className}`}>
                {label && (
                    <label className="block text-[length:var(--font-size-base)] font-semibold text-ink mb-1">
                        {label} {required && <span className="text-danger">*</span>}
                    </label>
                )}
                <div className="relative w-full flex items-center">
                    {prefixText && <span className={`${addonClass} rounded-l border-r-0`}>{prefixText}</span>}
                    {Icon && (
                        <div className={`absolute ${iconLeft} ${multiline ? "top-3" : "top-1/2 -translate-y-1/2"} text-ink-light pointer-events-none flex items-center`}>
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
                            ref={setInputRef}
                            inputMode={computedInputMode}
                            type={effectiveType}
                            placeholder={effectivePlaceholder}
                            className={`${inputBaseClass} ${paddingLeft} ${paddingRight} ${heightClass}`}
                            {...(inputProps as React.InputHTMLAttributes<HTMLInputElement>)}
                            value={normalizedValue as string | number | string[]}
                            onKeyDown={handleKeyDown}
                            onChange={props.onChange ? (e) => {
                                pickerOpenRef.current = false;
                                props.onChange!(e);
                            } : undefined}
                            onMouseDown={(e) => {
                                pickerOpenRef.current = false;
                                // Switch from the "text" placeholder to the real date/time type before focus,
                                // so the first click opens the picker instead of needing a double click
                                if (isDateTime && !hasValue && !isFocused) {
                                    setIsFocused(true);
                                }
                                if (props.onMouseDown) props.onMouseDown(e);
                            }}
                            onFocus={(e) => {
                                if (isDateTime) {
                                    setIsFocused(true);
                                }
                                if (props.onFocus) props.onFocus(e);
                            }}
                            onBlur={(e) => {
                                pickerOpenRef.current = false;
                                if (isDateTime) {
                                    setIsFocused(false);
                                }
                                if (props.onBlur) props.onBlur(e);
                            }}
                            onClick={(e) => {
                                if (isDateTime && openPickerOnClick && (e.currentTarget as any).showPicker) {
                                    try { (e.currentTarget as any).showPicker(); } catch {}
                                }
                                if (props.onClick) props.onClick(e);
                            }}
                        />
                    )}
                    {suffixText && <span className={`${addonClass} rounded-r border-l-0`}>{suffixText}</span>}
                    {effectiveRightElement && <div className="absolute right-0 top-0 bottom-0 flex items-center pr-2">{effectiveRightElement}</div>}
                </div>
                {error && <span className="text-[length:var(--font-size-xs)] text-danger mt-1">{error}</span>}
                {!error && success && <span className="text-[length:var(--font-size-xs)] text-success-text mt-1">{success}</span>}
                {!error && !success && hint && <span className="text-[length:var(--font-size-xs)] text-ink-muted mt-1">{hint}</span>}
            </div>
        );
    }
);

Input.displayName = "Input";

export { Input };
