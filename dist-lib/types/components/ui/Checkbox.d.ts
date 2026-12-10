import React from "react";
import { type ColorName } from "../../utils/colors";
interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    description?: string;
    color?: ColorName;
    boxSize?: "sm" | "md" | "lg";
    round?: boolean;
    indeterminate?: boolean;
}
declare const Checkbox: React.FC<CheckboxProps>;
export { Checkbox };
