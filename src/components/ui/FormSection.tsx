import React, { createContext, useContext } from "react";
import { type LucideIcon } from "lucide-react";

export interface DetailRowProps {
    label: string;
    value?: any;
    labelWidth?: string;
    className?: string;
}

export const FormSectionContext = createContext<{ labelWidth?: string }>({});

const dash = (v: any) =>
    (v !== null && v !== undefined && v !== "") ? <span>{v}</span> : <span className="text-[#8795a3] text-[12px]">—</span>;

export const DetailRow: React.FC<DetailRowProps> = ({
    label,
    value,
    labelWidth: rowLabelWidth,
    className = ""
}) => {
    const sectionContext = useContext(FormSectionContext);
    const finalLabelWidth = rowLabelWidth || sectionContext.labelWidth || "120px";

    return (
        <div
            className={`grid ${className}`}
            style={{ gridTemplateColumns: `${finalLabelWidth} 1fr` }}
        >
            <div className="px-2 py-1 text-[13px] font-semibold text-[#5c6f82] bg-[#f6f9fb] border-r border-[#c3cfda] flex items-center shrink-0">
                {label}
            </div>
            <div className="px-2 py-1 text-[13px] text-[#1f2d3d] flex items-center min-w-0 break-words">
                {dash(value)}
            </div>
        </div>
    );
};

export const FormSectionRow = DetailRow;

export interface FormSectionProps {
    title?: React.ReactNode;
    icon?: LucideIcon;
    children: React.ReactNode;
    className?: string;
    contentClassName?: string;
    headerClassName?: string;
    headerActions?: React.ReactNode;
    variant?: "default" | "table";
    labelWidth?: string;
}

const FormSection: React.FC<FormSectionProps> & { Row: typeof DetailRow } = ({ 
    title, 
    icon: Icon, 
    children, 
    className = "",
    contentClassName,
    headerClassName = "px-3 py-1.5",
    headerActions,
    variant = "default",
    labelWidth
}) => {
    const isTable = variant === "table";
    const defaultContentClass = isTable ? "divide-y divide-[#c3cfda]" : "p-4 space-y-4";
    const finalContentClass = contentClassName !== undefined ? contentClassName : defaultContentClass;
    const finalSectionClass = isTable ? `overflow-hidden ${className}` : className;

    return (
        <FormSectionContext.Provider value={{ labelWidth }}>
            <section className={`bg-white border border-[#c3cfda] rounded shadow-sm transition-all ${finalSectionClass}`}>
                {title && (
                    <div className={`bg-[#f6f9fb] border-b border-[#c3cfda] rounded-t flex items-center justify-between ${headerClassName}`}>
                        <div className="flex items-center gap-2">
                            {Icon && <Icon size={16} className="text-[#5c6f82]" />}
                            <h3 className="text-[13px] font-semibold text-[#1f2d3d]">{title}</h3>
                        </div>
                        {headerActions && (
                            <div className="flex items-center gap-2">
                                {headerActions}
                            </div>
                        )}
                    </div>
                )}
                <div className={finalContentClass}>
                    {children}
                </div>
            </section>
        </FormSectionContext.Provider>
    );
};

FormSection.Row = DetailRow;

export default FormSection;
