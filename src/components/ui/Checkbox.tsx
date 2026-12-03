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

    return (
        <label className={`flex items-center gap-2 select-none group ${props.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`}>
            <div className="relative flex items-center justify-center">
                <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                    {...props}
                />
                <div 
                    className={`${boxSizes[boxSize]} ${round ? "rounded-full" : "rounded"} border transition-all duration-150 flex items-center justify-center ${
                        isFilled
                            ? `${solidColors[color]} shadow-sm`
                            : "bg-white border-[#adbdcc] group-hover:border-[#155fb5]"
                    }`}
                >
                    {isFilled && <MarkIcon size={iconSizes[boxSize]} strokeWidth={4} />}
                </div>
            </div>
            {label && (
                <span className="flex flex-col">
                    <span className="text-[13px] text-[#1f2d3d]">{label}</span>
                    {description && <span className="text-[11px] text-[#5c6f82]">{description}</span>}
                </span>
            )}
        </label>
    );
};

export { Checkbox };
