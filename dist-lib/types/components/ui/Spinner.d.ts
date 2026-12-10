import React from "react";
import { type ColorName } from "../../utils/colors";
export type SpinnerVariant = "ring" | "half" | "dots" | "pulse" | "bars" | "grow" | "icon" | "refresh";
interface SpinnerProps {
    variant?: SpinnerVariant;
    color?: ColorName | "white";
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    label?: React.ReactNode;
    labelPosition?: "right" | "bottom";
    className?: string;
}
declare const Spinner: React.FC<SpinnerProps>;
export { Spinner };
export default Spinner;
