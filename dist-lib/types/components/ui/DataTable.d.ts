import React from "react";
import { type LucideIcon } from "lucide-react";
export interface Column<T> {
    header: string;
    accessor: keyof T | ((item: T, index: number) => React.ReactNode);
    searchKey?: keyof T;
    sortKey?: keyof T;
    className?: string;
    numeric?: boolean;
    centered?: boolean;
    sortable?: boolean;
    primary?: boolean;
    width?: string;
    /** Column can't get narrower than this, e.g. "120px" */
    minWidth?: string;
    /** Column can't get wider than this, e.g. "250px" — longer text is cut with "..." (or wraps when `wrap` is on) */
    maxWidth?: string;
    /** Text alignment. Default: "center" for centered, "right" for numeric, otherwise "left" */
    align?: "left" | "center" | "right";
    wrap?: boolean;
    /** false = column is hidden (not rendered, not searched). Default: true */
    visible?: boolean;
    /** Keep this column fixed on the "left" or "right" side while the rest scroll sideways */
    freeze?: "left" | "right";
    /** Footer cell (shown when showFooter is on). A function gets all filtered rows, e.g. to calculate a total */
    footer?: React.ReactNode | ((rows: T[]) => React.ReactNode);
    /** Click on a cell of this column. Runs instead of onRowClick for this cell */
    onClick?: (item: T) => void;
}
export interface RowAction<T> {
    label: string;
    icon: LucideIcon;
    onClick: (item: T) => void;
    showInMoreMenu?: boolean;
    className?: string;
    title?: string;
    disabled?: (item: T) => boolean;
}
interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    rowActions?: RowAction<T>[];
    onView?: (item: T) => void;
    onRowClick?: (item: T) => void;
    /** Click on any data cell — gets the row and the column. onRowClick still runs after it */
    onCellClick?: (item: T, column: Column<T>) => void;
    searchPlaceholder?: string;
    filterOptions?: string[];
    filterKey?: keyof T;
    onFilterChange?: (filter: string) => void;
    showFilter?: boolean;
    /** Where the filter dropdown sits: next to search ("left") or in the right actions area ("right"). Default: "left" */
    filterPosition?: "left" | "right";
    hideSearch?: boolean;
    hideActions?: boolean;
    rightActions?: React.ReactNode;
    middleContent?: React.ReactNode;
    hidePagination?: boolean;
    noBorder?: boolean;
    isLoading?: boolean;
    pageSize?: number;
    className?: string;
    defaultSortKey?: keyof T;
    defaultSortDirection?: "asc" | "desc";
    filterIcon?: LucideIcon;
    actionsClassName?: string;
    minimalSearch?: boolean;
    striped?: boolean;
    bordered?: boolean;
    compact?: boolean;
    onSortedDataChange?: (data: T[]) => void;
    getRowClassName?: (item: T) => string;
    serverSide?: boolean;
    totalCount?: number;
    currentPage?: number;
    onPageChange?: (page: number) => void;
    onSortChange?: (sortKey: string | null, direction: "asc" | "desc") => void;
    onSearchChange?: (query: string) => void;
    /** Show a footer strip at the bottom of the table (uses each column's `footer`). Default: false */
    showFooter?: boolean;
    /** Show a checkbox column for selecting rows. Default: false */
    selectable?: boolean;
    /** Selected row ids (optional — pass to control selection from the parent) */
    selectedIds?: (string | number)[];
    /** Called whenever the selection changes, with the selected ids and rows */
    onSelectionChange?: (ids: (string | number)[], items: T[]) => void;
}
export declare function DataTable<T extends {
    id: string | number;
}>({ data, columns, rowActions, onView, onRowClick, onCellClick, searchPlaceholder, filterOptions, filterKey, onFilterChange, showFilter, filterPosition, hideSearch, hideActions, rightActions, middleContent, hidePagination, noBorder, isLoading, pageSize, className, defaultSortKey, defaultSortDirection, filterIcon, actionsClassName, minimalSearch, striped, bordered, compact, onSortedDataChange, getRowClassName, serverSide, totalCount, currentPage: currentPageProp, onPageChange, onSortChange, onSearchChange, showFooter, selectable, selectedIds: selectedIdsProp, onSelectionChange, }: DataTableProps<T>): React.JSX.Element;
export {};
