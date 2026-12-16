import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Modal from "../components/ui/Modal";
import { InfoSection, InfoSectionHeader } from "../components/ui/InfoSection";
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

function ListTable({ columns, rows, total, appearance }: DetailListSection & { appearance: DetailAppearance }) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="border-b border-line text-ink-muted">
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
                                "border-b border-line-subtle last:border-b-0",
                                appearance === "striped" && "even:bg-surface-subtle"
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
                        <tr className="border-t-2 border-line bg-surface-subtle font-bold">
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
        <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth={maxWidth} footer={footer} position={position} className="detail-modal">
            <div className="detail-sections flex flex-col select-text">
                {isLoading ? (
                    <section className="detail-section-box overflow-hidden">
                        <LoadingRows />
                    </section>
                ) : (
                    sections.map((section, index) => {
                        // Info section (label / value lines) is its own component
                        if ("items" in section) {
                            return (
                                <InfoSection
                                    key={section.title ?? index}
                                    title={section.title}
                                    icon={section.icon}
                                    items={section.items}
                                    columns={section.columns}
                                    appearance={appearance}
                                />
                            );
                        }
                        return (
                            <section
                                key={section.title ?? index}
                                className={cn(
                                    "overflow-hidden",
                                    !isPlain && "detail-section-box shadow-xs"
                                )}
                            >
                                {section.title && <InfoSectionHeader title={section.title} icon={section.icon} plain={isPlain} />}
                                {"rows" in section ? (
                                    <ListTable {...section} appearance={appearance} />
                                ) : (
                                    <p className={cn("px-2.5 py-2 whitespace-pre-line text-ink", isPlain && "px-0")}>{section.text}</p>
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
