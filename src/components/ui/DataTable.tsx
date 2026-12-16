import React, { useState, useMemo, useRef, useEffect, useLayoutEffect } from "react";
import { useMountTransition } from "@/hooks/useMountTransition";
import {
  Search,
  ChevronUp,
  ChevronDown,
  MoreVertical,
  type LucideIcon,
} from "lucide-react";
import { Select } from "./Select";
import { Input } from "./Input";
import { Checkbox } from "./Checkbox";
import { Pagination } from "./Pagination";
import { cn } from "@/utils/cn";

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
  bordered?: boolean; // Lines between columns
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

// One sorted column. The table keeps a list: the first is the main sort,
// the next ones sort rows that are equal on the ones before (Shift + click adds one).
type SortConfig<T> = {
  key: keyof T;
  direction: "asc" | "desc";
};

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  rowActions,
  onView,
  onRowClick,
  onCellClick,
  searchPlaceholder = "Search here...",
  filterOptions = ["All Items"],
  filterKey,
  onFilterChange,
  showFilter = false,
  filterPosition = "left",
  hideSearch = false,
  hideActions = false,
  rightActions,
  middleContent,
  hidePagination = false,
  noBorder = false,

  isLoading = false,
  pageSize = 50,
  className = "",
  defaultSortKey,
  defaultSortDirection = "asc",
  filterIcon,
  actionsClassName,
  minimalSearch = false,
  striped = false,
  bordered = false,
  compact = false,
  onSortedDataChange,
  getRowClassName,
  serverSide = false,
  totalCount,
  currentPage: currentPageProp,
  onPageChange,
  onSortChange,
  onSearchChange,
  showFooter = false,
  selectable = false,
  selectedIds: selectedIdsProp,
  onSelectionChange,
}: DataTableProps<T>) {
  const [selectedFilter, setSelectedFilter] = useState(filterOptions[0]);
  const [sortConfig, setSortConfig] = useState<SortConfig<T>[]>(
    defaultSortKey ? [{ key: defaultSortKey, direction: defaultSortDirection }] : [],
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [openDropdownId, setOpenDropdownId] = useState<string | number | null>(null);
  const tableContainerRef = useRef<HTMLDivElement>(null);

  const { mounted: dropdownMounted, active: dropdownActive } = useMountTransition(openDropdownId !== null);
  // Row of the last opened "more" menu — keeps the menu rendered while its close transition runs
  const lastDropdownIdRef = useRef<string | number | null>(null);
  if (openDropdownId !== null) lastDropdownIdRef.current = openDropdownId;

  useEffect(() => {
    if (!serverSide) {
      setCurrentPage(1);
    }
  }, [searchQuery, selectedFilter, serverSide]);

  useEffect(() => {
    if (tableContainerRef.current) {
      tableContainerRef.current.scrollTop = 0;
    }
  }, [currentPage]);

  // Debounce search query changes for server-side search
  useEffect(() => {
    if (!serverSide) return;
    const timer = setTimeout(() => {
      onSearchChange?.(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, serverSide]);

  // Sync controlled currentPage prop
  useEffect(() => {
    if (serverSide && currentPageProp !== undefined) {
      setCurrentPage(currentPageProp);
    }
  }, [currentPageProp, serverSide]);

  const resolvedActions = rowActions || [];
  const hasActions = !hideActions && resolvedActions.length > 0;

  // Only columns not marked visible: false are rendered and searched
  const visibleColumns = useMemo(
    () => columns.filter((col) => col.visible !== false),
    [columns],
  );

  // Display order: left-frozen columns first, then normal, then right-frozen
  const orderedColumns = useMemo(
    () => [
      ...visibleColumns.filter((col) => col.freeze === "left"),
      ...visibleColumns.filter((col) => col.freeze !== "left" && col.freeze !== "right"),
      ...visibleColumns.filter((col) => col.freeze === "right"),
    ],
    [visibleColumns],
  );
  const hasFrozen = orderedColumns.some((col) => col.freeze);
  const lastLeftFrozenIdx = orderedColumns.map((col) => col.freeze).lastIndexOf("left");
  const firstRightFrozenIdx = orderedColumns.findIndex((col) => col.freeze === "right");

  // Measure header cell widths so frozen columns know how far from the edge to stick
  const headerRowRef = useRef<HTMLTableRowElement>(null);
  const [cellWidths, setCellWidths] = useState<number[]>([]);
  useLayoutEffect(() => {
    const row = headerRowRef.current;
    if (!hasFrozen || !row) return;
    const measure = () => {
      const widths = Array.from(row.children).map((cell) => (cell as HTMLElement).offsetWidth);
      setCellWidths((prev) =>
        prev.length === widths.length && prev.every((w, i) => w === widths[i]) ? prev : widths,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    Array.from(row.children).forEach((cell) => observer.observe(cell));
    return () => observer.disconnect();
  }, [hasFrozen, orderedColumns, selectable, hasActions]);

  // Sticky left/right offset for a frozen column (colIdx = position in orderedColumns)
  const leadCellCount = (selectable ? 1 : 0) + (hasActions ? 1 : 0);
  const getFreezeStyle = (col: Column<T>, colIdx: number): React.CSSProperties | undefined => {
    if (!col.freeze) return undefined;
    const cellIdx = leadCellCount + colIdx;
    const sum = (list: number[]) => list.reduce((total, w) => total + w, 0);
    return col.freeze === "left"
      ? { left: sum(cellWidths.slice(0, cellIdx)) }
      : { right: sum(cellWidths.slice(cellIdx + 1)) };
  };

  // Text alignment: `align` wins, otherwise centered → center, numeric → right, else left
  // (centered before numeric keeps the old behaviour when a column has both)
  const getAlign = (col: Column<T>) =>
    col.align ?? (col.centered ? "center" : col.numeric ? "right" : "left");
  const alignTextClass = { left: "", center: "text-center", right: "text-right" } as const;
  const alignFlexClass = { left: "", center: "justify-center", right: "justify-end" } as const;

  // width / minWidth / maxWidth and the freeze offset, shared by header, body and footer cells
  const getCellStyle = (col: Column<T>, colIdx: number): React.CSSProperties | undefined => {
    const style: React.CSSProperties = {
      ...(col.width ? { width: col.width, minWidth: col.width } : {}),
      ...(col.minWidth ? { minWidth: col.minWidth } : {}),
      ...(col.maxWidth ? { maxWidth: col.maxWidth } : {}),
      ...getFreezeStyle(col, colIdx),
    };
    return Object.keys(style).length ? style : undefined;
  };

  // Browsers ignore max-width on table cells, so the content itself is capped (minus the 10px + 10px cell padding)
  const limitWidth = (col: Column<T>, content: React.ReactNode) =>
    col.maxWidth ? (
      <div
        className={col.wrap ? "break-words" : "truncate"}
        style={{ maxWidth: `calc(${col.maxWidth} - 20px)` }}
      >
        {content}
      </div>
    ) : (
      content
    );

  // addToSort (Shift + click): keep the current sort and add this column inside it.
  // Server-side tables sort by one column only (onSortChange takes one key), so there it acts like a normal click.
  const handleSort = (column: Column<T>, addToSort = false) => {
    if (column.sortable === false) return;

    let key: keyof T | null = null;
    if (column.sortKey) {
      key = column.sortKey;
    } else if (typeof column.accessor === "string") {
      key = column.accessor as keyof T;
    }

    if (!key) return;

    if (addToSort && !serverSide) {
      const existing = sortConfig.find((s) => s.key === key);
      setSortConfig(
        existing
          ? sortConfig.map((s) =>
              s.key === key ? { key, direction: s.direction === "asc" ? "desc" : "asc" } : s,
            )
          : [...sortConfig, { key, direction: "asc" }],
      );
      return;
    }

    let direction: "asc" | "desc" = "asc";
    if (
      sortConfig.length === 1 &&
      sortConfig[0].key === key &&
      sortConfig[0].direction === "asc"
    ) {
      direction = "desc";
    }
    setSortConfig([{ key, direction }]);
    if (serverSide) {
      onSortChange?.(String(key), direction);
    }
  };

  const handleFilterChange = (val: string) => {
    setSelectedFilter(val);
    onFilterChange?.(val);
  };

  const filteredData = useMemo(() => {
    if (!Array.isArray(data)) return [];
    if (serverSide) return data;
    let result = data;

    if (
      showFilter &&
      filterKey &&
      selectedFilter &&
      selectedFilter !== filterOptions[0]
    ) {
      result = result.filter(
        (item) => String(item[filterKey]) === selectedFilter,
      );
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((item) => {
        return visibleColumns.some((col) => {
          let cellValue = "";
          if (col.searchKey) {
            cellValue = String(item[col.searchKey] ?? "");
          } else if (typeof col.accessor === "string") {
            cellValue = String(item[col.accessor] ?? "");
          } else if (typeof col.accessor === "function") {
            const val = col.accessor(item, 0);
            if (typeof val === "string" || typeof val === "number") {
              cellValue = String(val);
            } else if (col.sortKey) {
              cellValue = String(item[col.sortKey] ?? "");
            }
          } else if (col.sortKey) {
            cellValue = String(item[col.sortKey] ?? "");
          }

          return cellValue.toLowerCase().includes(query);
        });
      });
    }

    return result;
  }, [
    data,
    searchQuery,
    selectedFilter,
    visibleColumns,
    filterKey,
    showFilter,
    filterOptions,
    serverSide,
  ]);

  const sortedData = useMemo(() => {
    if (serverSide) return filteredData;
    if (sortConfig.length === 0) return filteredData;
    return [...filteredData].sort((a, b) => {
      // First sort column decides; when equal, the next one, and so on
      for (const { key, direction } of sortConfig) {
        const aVal = a[key];
        const bVal = b[key];
        if (aVal === bVal) continue;
        const comparison = aVal < bVal ? -1 : 1;
        return direction === "asc" ? comparison : -comparison;
      }
      return 0;
    });
  }, [filteredData, sortConfig, serverSide]);

  useEffect(() => {
    onSortedDataChange?.(sortedData);
  }, [sortedData, onSortedDataChange]);

  const totalPages = Math.ceil((serverSide ? (totalCount ?? data.length) : sortedData.length) / pageSize);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = useMemo(() => {
    if (serverSide) return data;
    return hidePagination ? sortedData : sortedData.slice(startIndex, startIndex + pageSize);
  }, [data, sortedData, startIndex, pageSize, hidePagination, serverSide]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    onPageChange?.(page);
  };

  // Row selection (controlled when selectedIds is passed, otherwise internal)
  const [internalSelectedIds, setInternalSelectedIds] = useState<(string | number)[]>([]);
  const selectedIds = selectedIdsProp ?? internalSelectedIds;
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const updateSelection = (ids: (string | number)[]) => {
    if (selectedIdsProp === undefined) setInternalSelectedIds(ids);
    const idSet = new Set(ids);
    onSelectionChange?.(ids, (Array.isArray(data) ? data : []).filter((item) => idSet.has(item.id)));
  };

  const toggleRow = (id: string | number) => {
    updateSelection(
      selectedSet.has(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id],
    );
  };

  // Header checkbox works on the rows shown on the current page
  const pageIds = paginatedData.map((item) => item.id);
  const selectedOnPage = pageIds.filter((id) => selectedSet.has(id)).length;
  const allPageSelected = pageIds.length > 0 && selectedOnPage === pageIds.length;
  const somePageSelected = selectedOnPage > 0 && !allPageSelected;

  const toggleAllOnPage = () => {
    if (allPageSelected) {
      const pageSet = new Set(pageIds);
      updateSelection(selectedIds.filter((id) => !pageSet.has(id)));
    } else {
      updateSelection([...selectedIds, ...pageIds.filter((id) => !selectedSet.has(id))]);
    }
  };

  // Width of the sticky checkbox column, so the sticky actions column sits right after it
  const selectColWidth = 34;
  const actionsLeft = selectable ? selectColWidth : 0;

  const filterSelect = (
    <Select
      options={filterOptions}
      value={selectedFilter}
      onChange={handleFilterChange}
      className="min-w-[180px]"
      icon={filterIcon}
    />
  );

  return (
    <div
      className={cn(
        "flex flex-col flex-1 min-h-[350px] h-full",
        !minimalSearch && "gap-4",
        className,
      )}
    >
      {!hideSearch && (
        <div className={cn(
            "flex flex-col lg:flex-row lg:items-center justify-between shrink-0",
            minimalSearch ? "border-b border-line" : "gap-3"
        )}>
          <div className="flex items-center gap-3 flex-1">
            <div className="flex-1 min-w-[200px] max-w-[300px]">
              <Input
                placeholder={searchPlaceholder}
                icon={Search}
                clearable
                onClear={() => setSearchQuery("")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                    minimalSearch && "border-none shadow-none rounded-none focus-within:ring-0 [&_input]:border-none [&_input]:shadow-none [&_input]:rounded-none [&_input]:bg-transparent [&_input]:focus:ring-0 [&_input]:focus:border-none"
                )}
              />
            </div>
            {showFilter && filterPosition === "left" && filterSelect}
          </div>
          {(rightActions || (showFilter && filterPosition === "right")) && (
            <div className="flex items-center gap-3 lg:justify-end flex-wrap lg:flex-nowrap">
              {showFilter && filterPosition === "right" && filterSelect}
              {rightActions}
            </div>
          )}
        </div>
      )}

      {middleContent}

      <div
        className={cn(
          "bg-white flex flex-col flex-1 relative min-h-0",
          !noBorder &&
            "border border-line rounded-lg overflow-hidden",
        )}
      >
        {isLoading && (
          <div className="absolute inset-0 z-50 bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-[length:var(--font-size-sm)] font-medium text-ink-muted">
                Loading data...
              </span>
            </div>
          </div>
        )}

        <div ref={tableContainerRef} className="flex-1 overflow-auto min-h-0">
          <table className="w-full text-left border-separate border-spacing-0 table-auto min-w-full">
            <thead className="sticky top-0 z-20">
              <tr ref={headerRowRef}>
                {selectable && (
                  <th
                    className="sticky left-0 z-30 bg-surface-muted px-[8px] py-[5px] border-b border-r border-line"
                    style={{ width: selectColWidth, minWidth: selectColWidth }}
                  >
                    <Checkbox
                      checked={allPageSelected}
                      indeterminate={somePageSelected}
                      onChange={toggleAllOnPage}
                      disabled={pageIds.length === 0}
                      aria-label="Select all rows on this page"
                    />
                  </th>
                )}
                {hasActions && (
                  <th
                    className="sticky left-0 z-30 bg-surface-muted px-[5px] py-[5px] text-[length:var(--font-size-base)] font-semibold text-ink-table w-px text-center border-b border-r border-line whitespace-nowrap"
                    style={selectable ? { left: actionsLeft } : undefined}
                  ></th>
                )}
                {orderedColumns.map((col, idx) => {
                  const canSort =
                    col.sortable !== false &&
                    (typeof col.accessor !== "function" || !!col.sortKey);
                  const sortKey =
                    col.sortKey ||
                    (typeof col.accessor === "string" ? col.accessor : null);
                  const sortIndex =
                    canSort && sortKey
                      ? sortConfig.findIndex((s) => s.key === sortKey)
                      : -1;
                  const isSorted = sortIndex !== -1;
                  const sortDirection = isSorted ? sortConfig[sortIndex].direction : null;

                  return (
                    <th
                      key={idx}
                      onClick={(e) => canSort && handleSort(col, e.shiftKey)}
                      className={cn(
                        "bg-surface-muted px-[10px] py-[5px] text-[length:var(--font-size-base)] font-semibold text-ink-table group select-none border-b border-line transition-colors",
                        !col.wrap && "whitespace-nowrap",
                        canSort
                          ? "cursor-pointer hover:bg-surface-skeleton"
                          : "cursor-default",
                        alignTextClass[getAlign(col)],
                        col.primary ? "w-full" : !col.width && "w-px",
                        bordered && "border-r last:border-r-0",
                        col.freeze && "sticky z-30",
                        idx === lastLeftFrozenIdx && "border-r",
                        idx === firstRightFrozenIdx && "border-l",
                        col.className,
                      )}
                      style={getCellStyle(col, idx)}
                    >
                      <div
                        className={cn(
                          "flex items-center gap-1.5",
                          alignFlexClass[getAlign(col)],
                        )}
                        style={col.maxWidth ? { maxWidth: `calc(${col.maxWidth} - 20px)` } : undefined}
                      >
                        {col.maxWidth ? <span className="truncate">{col.header}</span> : col.header}
                        {canSort && (
                          <div
                            className={cn(
                              "flex flex-col -space-y-1 transition-opacity",
                              isSorted
                                ? "opacity-100"
                                : "opacity-20 group-hover:opacity-60",
                            )}
                          >
                            <ChevronUp
                              size={10}
                              strokeWidth={3}
                              className={
                                sortDirection === "asc"
                                  ? "text-primary"
                                  : ""
                              }
                            />
                            <ChevronDown
                              size={10}
                              strokeWidth={3}
                              className={
                                sortDirection === "desc"
                                  ? "text-primary"
                                  : ""
                              }
                            />
                          </div>
                        )}
                        {/* Sort order number, only when more than one column is sorted */}
                        {isSorted && sortConfig.length > 1 && (
                          <span className="text-[10px] leading-none font-semibold text-ink-muted tabular-nums">
                            {sortIndex + 1}
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="bg-white">
              {paginatedData.length === 0 ? (
                <tr>
                  <td
                    colSpan={visibleColumns.length + (hasActions ? 1 : 0) + (selectable ? 1 : 0)}
                    className="px-[10px] py-12 text-center text-ink-muted text-[length:var(--font-size-base)] border-b border-line"
                  >
                    No records found.
                  </td>
                </tr>
              ) : (
                paginatedData.map((item, index) => (
                  <tr
                    key={item.id}
                    onClick={() => onRowClick?.(item)}
                    className={cn(
                      "hover:bg-surface-page transition-colors group",
                      // Frozen cells inherit the row colour, so the row needs a solid background
                      hasFrozen && "bg-white",
                      striped && index % 2 === 1 && "bg-surface-muted",
                      selectable && selectedSet.has(item.id) && "bg-primary-soft",
                      onRowClick && "cursor-pointer",
                      getRowClassName?.(item)
                    )}
                  >
                    {selectable && (
                      <td
                        onClick={(e) => e.stopPropagation()}
                        className={cn(
                          "sticky left-0 z-10 group-hover:bg-surface-page transition-colors px-[8px] py-[2px] border-b border-r border-line-subtle",
                          selectedSet.has(item.id) ? "bg-primary-soft" : "bg-white",
                        )}
                        style={{ width: selectColWidth, minWidth: selectColWidth }}
                      >
                        <Checkbox
                          checked={selectedSet.has(item.id)}
                          onChange={() => toggleRow(item.id)}
                          aria-label="Select row"
                        />
                      </td>
                    )}
                    {hasActions && (
                      <td
                        className={cn(
                          "sticky left-0 bg-white group-hover:bg-surface-page transition-colors px-[4px] py-[2px] whitespace-nowrap border-b border-r border-line-subtle w-px",
                          selectable && selectedSet.has(item.id) && "bg-primary-soft",
                          openDropdownId === item.id ? "z-30" : "z-10",
                          actionsClassName,
                        )}
                        style={selectable ? { left: actionsLeft } : undefined}
                      >
                        <div
                          className={cn(
                            "flex items-center justify-center relative",
                            actionsClassName?.includes("align-top") && "pt-1",
                          )}
                        >
                          <div
                            className={cn(
                              "inline-flex items-center overflow-hidden bg-white divide-x divide-line",
                              "border border-line rounded",
                            )}
                          >
                            {resolvedActions.filter(act => !act.showInMoreMenu).map((act, actIdx) => {
                              const isDisabled = act.disabled?.(item) ?? false;
                              return (
                                <button
                                  key={actIdx}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (!isDisabled) act.onClick(item);
                                  }}
                                  disabled={isDisabled}
                                  className={cn(
                                    "px-[6px] py-[5px] transition-colors disabled:opacity-30 disabled:hover:bg-transparent",
                                    act.className || "text-ink-secondary hover:bg-surface-muted"
                                  )}
                                  title={act.title || act.label}
                                >
                                  <act.icon size={13} />
                                </button>
                              );
                            })}
                            {resolvedActions.some(act => act.showInMoreMenu) && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenDropdownId(openDropdownId === item.id ? null : item.id);
                                }}
                                className="px-[6px] py-[5px] text-ink-secondary hover:bg-surface-muted transition-colors flex items-center justify-center"
                                title="More actions"
                              >
                                <MoreVertical size={13} />
                              </button>
                            )}
                          </div>

                          {/* Custom dropdown menu with smooth open/close animation */}
                          {dropdownMounted && lastDropdownIdRef.current === item.id &&resolvedActions.some(act => act.showInMoreMenu) && (
                            <>
                              <div
                                className={cn(
                                  "fixed inset-0 z-40 transition-opacity duration-100 ease-out",
                                  dropdownActive ? "opacity-100" : "opacity-0 pointer-events-none"
                                )}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenDropdownId(null);
                                }}
                              />
                              <div
                                className={cn(
                                  "absolute left-0 top-full bg-white border border-line rounded-lg shadow-sm z-50 flex flex-col w-auto overflow-hidden divide-y divide-line-subtle origin-top transition-all duration-100 ease-out transform select-none",
                                  dropdownActive
                                    ? "opacity-100 scale-100 translate-y-0"
                                    : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                                )}
                                onClick={(e) => e.stopPropagation()}
                              >
                                {resolvedActions.filter(act => act.showInMoreMenu).map((act, actIdx) => {
                                  const isDisabled = act.disabled?.(item) ?? false;
                                  return (
                                    <button
                                      key={actIdx}
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (!isDisabled) {
                                          act.onClick(item);
                                          setOpenDropdownId(null);
                                        }
                                      }}
                                      disabled={isDisabled}
                                      className={cn(
                                        "flex items-center gap-2 px-3 py-1.5 text-[length:var(--font-size-base)] w-full text-left font-medium transition-colors whitespace-nowrap disabled:opacity-30 disabled:hover:bg-transparent",
                                        act.className || "text-ink-secondary hover:bg-surface-subtle"
                                      )}
                                    >
                                      <act.icon size={14} />
                                      <span>{act.label}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </>
                          )}
                        </div>
                      </td>
                    )}
                    {orderedColumns.map((col, idx) => (
                      <td
                        key={idx}
                        onClick={(e) => {
                          // Column's own click wins, and the row click doesn't run
                          if (col.onClick) {
                            e.stopPropagation();
                            col.onClick(item);
                            return;
                          }
                          if (col.primary && onView) {
                            e.stopPropagation();
                            onView(item);
                            return;
                          }
                          // General cell click; the row click still runs after it
                          onCellClick?.(item, col);
                        }}
                        className={cn(
                          "px-[10px] text-[length:var(--font-size-base)] border-b border-line-subtle",
                          compact ? "py-[2px]" : "py-[6px]",
                          bordered && "border-r last:border-r-0",
                          !col.wrap && "whitespace-nowrap",
                          col.primary
                            ? "text-primary font-medium w-full hover:underline cursor-pointer"
                            : cn("text-ink", !col.width && "w-px"),
                          alignTextClass[getAlign(col)],
                          col.numeric && "font-numeric",
                          (col.onClick || onCellClick) && "cursor-pointer",
                          col.freeze && "sticky z-10 bg-inherit",
                          idx === lastLeftFrozenIdx && "border-r",
                          idx === firstRightFrozenIdx && "border-l",
                          col.className,
                        )}
                        style={getCellStyle(col, idx)}
                      >
                        {limitWidth(
                          col,
                          typeof col.accessor === "function"
                            ? col.accessor(
                                item,
                                (currentPage - 1) * pageSize + index,
                              )
                            : (item[col.accessor] as React.ReactNode),
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
            {showFooter && (
              <tfoot className="sticky bottom-0 z-20">
                <tr>
                  {selectable && (
                    <td
                      className="sticky left-0 z-30 bg-surface-muted border-t border-r border-line"
                      style={{ width: selectColWidth, minWidth: selectColWidth }}
                    />
                  )}
                  {hasActions && (
                    <td
                      className="sticky left-0 z-30 bg-surface-muted border-t border-r border-line"
                      style={selectable ? { left: actionsLeft } : undefined}
                    />
                  )}
                  {orderedColumns.map((col, idx) => (
                    <td
                      key={idx}
                      className={cn(
                        "bg-surface-muted px-[10px] py-[5px] text-[length:var(--font-size-base)] font-semibold text-ink border-t border-line whitespace-nowrap",
                        alignTextClass[getAlign(col)],
                        col.numeric && "font-numeric",
                        bordered && "border-r last:border-r-0",
                        col.freeze && "sticky z-30",
                        idx === lastLeftFrozenIdx && "border-r",
                        idx === firstRightFrozenIdx && "border-l",
                      )}
                      style={getCellStyle(col, idx)}
                    >
                      {/* Totals use all filtered rows (every page), not just the current page */}
                      {limitWidth(
                        col,
                        typeof col.footer === "function" ? col.footer(sortedData) : col.footer,
                      )}
                    </td>
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {!hidePagination && (
          <div className="px-2 py-1 sm:py-0 sm:h-[30px] flex flex-col sm:flex-row items-center justify-between gap-2 bg-surface-subtle border-t border-line shrink-0 z-20">
            <span className="text-[length:var(--font-size-base)] text-ink-muted">
              Showing{" "}
              <span className="font-bold text-ink">
                {serverSide 
                  ? (data.length === 0 ? 0 : startIndex + 1) 
                  : (sortedData.length === 0 ? 0 : (hidePagination ? 1 : startIndex + 1))}
              </span>{" "}
              to{" "}
              <span className="font-bold text-ink">
                {serverSide 
                  ? Math.min(startIndex + data.length, totalCount ?? 0)
                  : (hidePagination ? sortedData.length : Math.min(startIndex + pageSize, sortedData.length))}
              </span>{" "}
              of{" "}
              <span className="font-bold text-ink">
                {serverSide ? totalCount : sortedData.length}
              </span>{" "}
              entries
            </span>
            {/* Shared Pagination component; blocked while loading, like the old Prev/Next buttons */}
            <Pagination
              page={currentPage}
              totalPages={Math.max(1, totalPages)}
              onChange={handlePageChange}
              size="sm"
              showLabels
              className={cn(isLoading && "pointer-events-none opacity-40")}
            />
          </div>
        )}
      </div>
    </div>
  );
}

