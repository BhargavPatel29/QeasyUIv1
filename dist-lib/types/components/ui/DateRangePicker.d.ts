import React from "react";
export type DateRange = {
    from: string;
    to: string;
};
interface DateRangePickerProps {
    value: DateRange;
    onChange: (range: DateRange) => void;
    className?: string;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    minDate?: Date;
    maxDate?: Date;
}
declare const DateRangePicker: React.FC<DateRangePickerProps>;
export default DateRangePicker;
