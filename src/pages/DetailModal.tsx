import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Modal from "../components/ui/Modal";
import { Skeleton } from "../components/ui/Skeleton";
import { cn } from "../utils/cn";

export interface DetailItem {
    label: string;
    value: ReactNode;
    fullWidth?: boolean; // Takes the whole line when the section has 2 columns
}

export interface DetailColumn {
    header: string;
    align?: "left" | "right";
    className?: string;
}

interface DetailSectionHeader {
    title?: string;
    icon?: LucideIcon;
}

// Label on the left, value on the right
export interface DetailItemsSection extends DetailSectionHeader {
    items: DetailItem[];
    columns?: 1 | 2;
}

// Small list (e.g. order items) with a total row
export interface DetailListSection extends DetailSectionHeader {
    columns: DetailColumn[];
    rows: ReactNode[][]; // One value per column
    total?: ReactNode[]; // One value per column
}

// Free text, e.g. remarks
export interface DetailTextSection extends DetailSectionHeader {
    text: ReactNode;
}

export type DetailSection = DetailItemsSection | DetailListSection | DetailTextSection;

export type DetailAppearance = "bordered" | "plain" | "striped" | "stacked";

// Read only popup with the details of one record
export interface DetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: ReactNode;
    sections: DetailSection[];
    footer?: ReactNode;
    maxWidth?: string; // Tailwind max-w-* class
    appearance?: DetailAppearance;
    isLoading?: boolean; // Grey lines until the details arrive
    position?: "center" | "top" | "bottom";
}

const alignClass = (column: DetailColumn) => (column.align === "right" ? "text-right tabular-nums" : "text-left");

const showValue = (value: ReactNode) => (value === null || value === undefined || value === "" ? "-" : value);

function ItemsTable({ items, columns = 1, appearance }: { items: DetailItem[]; columns?: 1 | 2; appearance: DetailAppearance }) {
    const twoColumns = columns === 2;

    if (appearance === "stacked") {
        return (
            <dl className={cn("grid gap-x-4 gap-y-3 p-3", twoColumns && "sm:grid-cols-2")}>
                {items.map(({ label, value, fullWidth }) => (
                    <div key={label} className={cn("flex min-w-0 flex-col gap-0.5", fullWidth && "sm:col-span-2")}>
                        <dt className="text-[11px] font-semibold tracking-wide text-[#5c6f82] uppercase">{label}</dt>
                        <dd className="break-words text-[#1f2d3d]">{showValue(value)}</dd>
                    </div>
                ))}
            </dl>
        );
    }

    return (
        // -mb-px hides the line under the last row inside the section border
        <dl className={cn("-mb-px grid", twoColumns && "sm:grid-cols-2")}>
            {items.map(({ label, value, fullWidth }) => (
                <div
                    key={label}
                    className={cn(
                        "flex min-w-0",
                        appearance !== "plain" && "border-b border-[#d8e1e9]",
                        appearance === "striped" && "even:bg-[#f6f9fb]",
                        twoColumns && !fullWidth && "sm:odd:border-r sm:odd:border-r-[#d8e1e9]",
                        fullWidth && "sm:col-span-2"
                    )}
                >
                    <dt
                        className={cn(
                            "w-28 shrink-0 px-2.5 py-1.5 font-medium text-[#5c6f82] sm:w-36",
                            appearance === "bordered" && "border-r border-[#d8e1e9] bg-[#f6f9fb]",
                            twoColumns && "sm:w-28"
                        )}
                    >
                        {label}
                    </dt>
                    <dd className="min-w-0 flex-1 px-2.5 py-1.5 break-words text-[#1f2d3d]">{showValue(value)}</dd>
                </div>
            ))}
        </dl>
    );
}

function ListTable({ columns, rows, total, appearance }: DetailListSection & { appearance: DetailAppearance }) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="border-b border-[#c3cfda] text-[#5c6f82]">
                        {columns.map((column) => (
                            <th
                                key={column.header}
                                className={cn("px-2.5 py-1.5 font-semibold whitespace-nowrap", alignClass(column))}
                            >
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, rowIndex) => (
                        <tr
                            key={rowIndex}
                            className={cn(
                                "border-b border-[#d8e1e9] last:border-b-0",
                                appearance === "striped" && "even:bg-[#f6f9fb]"
                            )}
                        >
                            {columns.map((column, index) => (
                                <td key={column.header} className={cn("px-2.5 py-2", alignClass(column), column.className)}>
                                    {row[index]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
                {total && (
                    <tfoot>
                        <tr className="border-t-2 border-[#c3cfda] bg-[#f6f9fb] font-bold">
                            {columns.map((column, index) => (
                                <td
                                    key={column.header}
                                    className={cn("px-2.5 py-2 whitespace-nowrap", alignClass(column), column.className, "font-bold")}
                                >
                                    {total[index]}
                                </td>
                            ))}
                        </tr>
                    </tfoot>
                )}
            </table>
        </div>
    );
}

function LoadingRows() {
    return (
        <div className="flex flex-col gap-3 p-3">
            {[40, 60, 50, 70].map((width) => (
                <div key={width} className="flex gap-3">
                    <Skeleton className="h-4 w-24 shrink-0" />
                    <Skeleton className="h-4" style={{ width: `${width}%` }} />
                </div>
            ))}
        </div>
    );
}

export function DetailModal({
    isOpen,
    onClose,
    title = "Details",
    sections,
    footer,
    maxWidth = "max-w-lg",
    appearance = "bordered",
    isLoading = false,
    position,
}: DetailModalProps) {
    const isPlain = appearance === "plain";

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth={maxWidth} footer={footer} position={position}>
            <div className="flex flex-col gap-3.5 select-text">
                {isLoading ? (
                    <section className="overflow-hidden rounded border border-[#c3cfda]">
                        <LoadingRows />
                    </section>
                ) : (
                    sections.map((section, index) => {
                        const Icon = section.icon;
                        return (
                            <section
                                key={section.title ?? index}
                                className={cn(
                                    "overflow-hidden",
                                    !isPlain && "rounded border border-[#c3cfda] shadow-[0_1px_2px_rgba(31,45,61,0.06)]"
                                )}
                            >
                                {section.title && (
                                    <h3
                                        className={cn(
                                            "flex items-center gap-2 px-2.5 py-1.5 font-semibold text-[#1f3a5c]",
                                            isPlain ? "border-b border-[#c3cfda] px-0" : "border-b border-[#c3cfda] bg-[#eef3f8]"
                                        )}
                                    >
                                        {Icon && <Icon size={15} className="shrink-0 text-[#5c6f82]" />}
                                        {section.title}
                                    </h3>
                                )}
                                {"items" in section ? (
                                    <ItemsTable items={section.items} columns={section.columns} appearance={appearance} />
                                ) : "rows" in section ? (
                                    <ListTable {...section} appearance={appearance} />
                                ) : (
                                    <p className={cn("px-2.5 py-2 whitespace-pre-line text-[#1f2d3d]", isPlain && "px-0")}>{section.text}</p>
                                )}
                            </section>
                        );
                    })
                )}
            </div>
        </Modal>
    );
}

export default DetailModal;
