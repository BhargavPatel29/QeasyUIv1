import React from "react";
export interface DateNavigatorProps {
    value: Date;
    onChange: (date: Date) => void;
    mode?: "date" | "month";
    minDate?: Date;
    maxDate?: Date;
    className?: string;
    appearance?: "line" | "boxed" | "soft";
}
export declare const DateNavigator: React.FC<DateNavigatorProps>;
export default DateNavigator;
