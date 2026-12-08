import React from "react";
import { Check, Minus } from "lucide-react";
import { type ColorName, solidColors } from "@/utils/colors";

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    description?: string;
    color?: ColorName;
    boxSize?: "sm" | "md" | "lg";
    round?: boolean;
    indeterminate?: boolean; // Dash instead of the tick
}

const Checkbox: React.FC<CheckboxProps> = ({ 
    checked, 
    onChange, 
    label, 
    description,
    color = "primary",
    boxSize = "md",
    round = false,
    indeterminate = false,
    className = "", 
    ...props 
}) => {
    const isFilled = checked || indeterminate;
    const boxSizes = { sm: "w-3.5 h-3.5", md: "w-4 h-4", lg: "w-5 h-5" };
    const iconSizes = { sm: 10, md: 12, lg: 15 };
    const MarkIcon = indeterminate ? Minus : Check;
    const inputRef = React.useRef<HTMLInputElement>(null);

    // Native "mixed" state, so screen readers announce it as partly checked
    React.useEffect(() => {
        if (inputRef.current) inputRef.current.indeterminate = indeterminate;
    }, [indeterminate]);

    return (
        <label className={`flex items-center gap-2 select-none group ${props.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`}>
            <div className="relative flex items-center justify-center">
                <input
                    ref={inputRef}
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                    {...props}
                />
                <div 
                    className={`${boxSizes[boxSize]} ${round ? "rounded-full" : "rounded-checkbox"} border transition-all duration-150 flex items-center justify-center ${
                        isFilled
                            ? `${solidColors[color]} shadow-sm`
                            : "bg-white border-line-input group-hover:border-primary"
                    }`}
                >
                    {isFilled && <MarkIcon size={iconSizes[boxSize]} strokeWidth={4} />}
                </div>
            </div>
            {label && (
                <span className="flex flex-col">
                    <span className="text-[length:var(--font-size-base)] text-ink">{label}</span>
                    {description && <span className="text-[length:var(--font-size-xs)] text-ink-muted">{description}</span>}
                </span>
            )}
        </label>
    );
};

export { Checkbox };
