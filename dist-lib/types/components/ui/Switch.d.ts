import React from "react";
import { type ColorName } from "../../utils/colors";
interface SwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
    description?: string;
    color?: ColorName;
    size?: "sm" | "md" | "lg";
    labelPosition?: "left" | "right";
}
declare const Switch: React.FC<SwitchProps>;
export { Switch };
