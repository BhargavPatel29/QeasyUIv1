import { useEffect, useState, type ReactNode } from "react";
import { ChevronDown, Eye, FileText, MoreVertical, Pencil, Plus, QrCode, Trash2, User } from "lucide-react";
import Button from "../../components/ui/Button";
import { DataTable, type Column, type RowAction } from "../../components/ui/DataTable";
import DateNavigator from "../../components/ui/DateNavigator";
import DateRangePicker, { type DateRange } from "../../components/ui/DateRangePicker";
import DropdownMenu from "../../components/ui/DropdownMenu";
import FilterMenu from "../../components/ui/FilterMenu";
import IconButton from "../../components/ui/IconButton";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { CustomerTable } from "../CustomerTable";
import { cities, gridClass, rowClass } from "./data";
import { DemoList } from "./DemoList";

export function DateDemo() {
    const [range, setRange] = useState<DateRange>({ from: "", to: "" });
    const [day, setDay] = useState(() => new Date());
    const [today] = useState(() => new Date());

    return (
        <DemoList
            items={[
                {
                    title: "Date Range Picker",
                    content: (
                        <div className="flex flex-wrap items-end gap-4">
                            <DateRangePicker className="w-[230px]" value={range} onChange={setRange} />
                            <DateRangePicker className="w-[230px]" label="With Label" value={range} onChange={setRange} />
                            <DateRangePicker
                                className="w-[230px]"
                                label="Placeholder"
                                placeholder="From - To"
                                value={range}
                                onChange={setRange}
                            />
                            <DateRangePicker className="w-[230px]" label="Disabled" disabled value={range} onChange={setRange} />
                            <DateRangePicker className="w-[230px]" label="Up To Today" maxDate={today} value={range} onChange={setRange} />
                        </div>
                    ),
                },
                { title: "Date Navigator Line", content: <DateNavigator className="max-w-[300px]" value={day} onChange={setDay} /> },
                {
                    title: "Date Navigator Box",
                    content: <DateNavigator appearance="boxed" className="max-w-[300px]" value={day} onChange={setDay} />,
                },
                {
                    title: "Date Navigator Soft",
                    content: <DateNavigator appearance="soft" className="max-w-[300px]" value={day} onChange={setDay} />,
                },
                {
                    title: "Month",
                    content: <DateNavigator mode="month" appearance="boxed" className="max-w-[300px]" value={day} onChange={setDay} />,
                },
                {
                    title: "Up To Today",
                    content: (
                        <DateNavigator appearance="boxed" maxDate={today} className="max-w-[300px]" value={day} onChange={setDay} />
                    ),
                },
            ]}
        />
    );
}

interface Person {
    id: number;
    name: string;
    city: string;
    amount: number;
}

const people: Person[] = cities.map((city, i) => ({ id: i + 1, name: `Customer ${i + 1}`, city, amount: (i + 1) * 1250 }));

const columns: Column<Person>[] = [
    { header: "No", accessor: "id" },
    { header: "Name", accessor: "name", primary: true },
    { header: "City", accessor: "city" },
    { header: "Amount", accessor: "amount", numeric: true },
];

const rowActions: RowAction<Person>[] = [
    { label: "View", icon: Eye, onClick: () => {} },
    { label: "Edit", icon: Pencil, onClick: () => {}, showInMoreMenu: true },
    { label: "Delete", icon: Trash2, onClick: () => {}, showInMoreMenu: true, className: "text-danger hover:bg-danger-soft" },
];

// Wide table: Name stays fixed on the left, Amount on the right, the middle scrolls
const frozenColumns: Column<Person>[] = [
    { header: "Name", accessor: "name", freeze: "left" },
    { header: "No", accessor: "id" },
    { header: "City", accessor: "city", width: "220px" },
    { header: "Address", accessor: (item) => `${item.id}, Main Road, ${item.city}`, width: "280px" },
    { header: "Note", accessor: () => "Regular customer", width: "240px" },
    { header: "Amount", accessor: "amount", numeric: true, freeze: "right" },
];

// Footer strip: label under "No", total under "Amount"
const footerColumns: Column<Person>[] = [
    { header: "No", accessor: "id", footer: "Total" },
    { header: "Name", accessor: "name", primary: true, footer: (rows) => `${rows.length} customers` },
    { header: "City", accessor: "city" },
    { header: "Amount", accessor: "amount", numeric: true, footer: (rows) => rows.reduce((sum, row) => sum + row.amount, 0) },
];

// Width & alignment: min/max width, align, numeric (Roboto font)
const sizeColumns: Column<Person>[] = [
    { header: "No", accessor: "id", align: "center", minWidth: "60px" },
    { header: "Name", accessor: "name", primary: true },
    { header: "Address", accessor: (item) => `${item.id}, Main Road, Near Bus Stand, ${item.city}`, maxWidth: "180px" },
    { header: "City", accessor: "city", align: "right", minWidth: "120px" },
    { header: "Amount", accessor: "amount", numeric: true },
];

const simpleTable = { data: people, columns, hideSearch: true, hidePagination: true, className: "min-h-0 h-auto flex-none" };

// Server-side table: every page, search and sort comes from the mock API (see vite.config.ts)
interface ApiCustomer {
    id: number;
    name: string;
    mobile: string;
    city: string;
    amount: number;
}

const TABLE_ROWS_URL = `${window.location.origin}/mock-api/table-rows`;
const API_PAGE_SIZE = 10;

const apiColumns: Column<ApiCustomer>[] = [
    { header: "No", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Mobile", accessor: "mobile" },
    { header: "City", accessor: "city" },
    { header: "Amount", accessor: "amount", numeric: true },
];

function ApiDataTable() {
    const [rows, setRows] = useState<ApiCustomer[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState<{ key: string | null; dir: "asc" | "desc" }>({ key: null, dir: "asc" });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    // Call the API again whenever the page, search or sort changes
    useEffect(() => {
        const controller = new AbortController();
        const params = new URLSearchParams({ page: String(page), pageSize: String(API_PAGE_SIZE), search, sortDir: sort.dir });
        if (sort.key) params.set("sortKey", sort.key);

        setIsLoading(true);
        setError("");
        fetch(`${TABLE_ROWS_URL}?${params}`, { signal: controller.signal })
            .then((res) => {
                if (!res.ok) throw new Error(`Server error ${res.status}`);
                return res.json() as Promise<{ rows: ApiCustomer[]; total: number }>;
            })
            .then((result) => {
                setRows(result.rows);
                setTotal(result.total);
                setIsLoading(false);
            })
            .catch((err: Error) => {
                if (err.name === "AbortError") return; // A newer request replaced this one
                setError("Could not load data. The mock API runs only with npm run dev or preview.");
                setRows([]);
                setTotal(0);
                setIsLoading(false);
            });
        return () => controller.abort();
    }, [page, search, sort]);

    return (
        <div className="flex flex-col gap-2">
            {error && <span className="text-[length:var(--font-size-base)] text-danger">{error}</span>}
            <div className="flex h-[440px] flex-col">
                <DataTable
                    data={rows}
                    columns={apiColumns}
                    serverSide
                    totalCount={total}
                    currentPage={page}
                    pageSize={API_PAGE_SIZE}
                    isLoading={isLoading}
                    onPageChange={setPage}
                    onSearchChange={(query) => {
                        // New search starts again from page 1
                        if (query === search) return;
                        setSearch(query);
                        setPage(1);
                    }}
                    onSortChange={(key, dir) => {
                        setSort({ key, dir });
                        setPage(1);
                    }}
                />
            </div>
        </div>
    );
}

export function DataTableDemo() {
    // Shows which click happened in the "Row & Cell Click" demo
    const [clickInfo, setClickInfo] = useState("Click a row, a cell, or the City cell");
    const clickColumns: Column<Person>[] = [
        { header: "No", accessor: "id" },
        { header: "Name", accessor: "name" },
        { header: "City", accessor: "city", onClick: (item) => setClickInfo(`City clicked: ${item.city} (row click skipped)`) },
        { header: "Amount", accessor: "amount", numeric: true },
    ];

    const tableBox = (table: ReactNode) => (
        <div className="overflow-x-auto">
            <div className="min-w-[420px]">{table}</div>
        </div>
    );

    return (
        <DemoList
            items={[
                {
                    title: "Search, Filter, Edit & Delete",
                    content: (
                        <div className="overflow-x-auto">
                            <div className="flex h-[480px] min-w-[420px] flex-col">
                                <CustomerTable />
                            </div>
                        </div>
                    ),
                },
                { title: "Data From API", content: tableBox(<ApiDataTable />) },
                { title: "Simple", content: tableBox(<DataTable {...simpleTable} />) },
                { title: "Striped", content: tableBox(<DataTable {...simpleTable} striped />) },
                { title: "Column Lines", content: tableBox(<DataTable {...simpleTable} bordered />) },
                { title: "Compact", content: tableBox(<DataTable {...simpleTable} compact />) },
                { title: "Selection", content: tableBox(<DataTable {...simpleTable} selectable />) },
                { title: "Width & Align", content: tableBox(<DataTable {...simpleTable} columns={sizeColumns} />) },
                {
                    title: "Row & Cell Click",
                    content: (
                        <div className="flex flex-col gap-2">
                            <span className="text-[length:var(--font-size-base)] text-ink-muted">{clickInfo}</span>
                            {tableBox(
                                <DataTable
                                    {...simpleTable}
                                    columns={clickColumns}
                                    onCellClick={(item, column) => setClickInfo(`Cell clicked: ${column.header} of ${item.name}`)}
                                    onRowClick={(item) =>
                                        setClickInfo((info) => (info.startsWith("Cell") ? `${info} → then row clicked: ${item.name}` : `Row clicked: ${item.name}`))
                                    }
                                />
                            )}
                        </div>
                    ),
                },
                { title: "Footer Total", content: tableBox(<DataTable {...simpleTable} columns={footerColumns} showFooter />) },
                {
                    title: "Frozen Columns",
                    content: (
                        <div className="max-w-[560px]">
                            <DataTable {...simpleTable} columns={frozenColumns} rowActions={rowActions} />
                        </div>
                    ),
                },
                { title: "Without Border", content: tableBox(<DataTable {...simpleTable} noBorder />) },
                {
                    title: "Row Colors",
                    content: tableBox(
                        <DataTable
                            {...simpleTable}
                            getRowClassName={(item) => (item.amount > 3000 ? "bg-success-soft" : item.amount < 2000 ? "bg-danger-soft" : "")}
                        />
                    ),
                },
                {
                    title: "Button & Small Search",
                    content: tableBox(
                        <DataTable
                            {...simpleTable}
                            hideSearch={false}
                            minimalSearch
                            rightActions={<Button icon={Plus}>Add</Button>}
                        />
                    ),
                },
                {
                    title: "More Menu",
                    content: tableBox(<DataTable {...simpleTable} className="min-h-[230px] h-auto flex-none" rowActions={rowActions} />),
                },
                {
                    title: "Pages",
                    content: tableBox(<DataTable {...simpleTable} hidePagination={false} pageSize={2} />),
                },
                { title: "Loading", content: tableBox(<DataTable {...simpleTable} isLoading />) },
                { title: "Empty", content: tableBox(<DataTable {...simpleTable} data={[]} />) },
            ]}
        />
    );
}

const menuItems = [
    { label: "QR Code", icon: QrCode, onClick: () => {} },
    { label: "Documents", icon: FileText, onClick: () => {} },
];

const actionItems = [
    { label: "Approve", icon: Plus, variant: "success" as const, onClick: () => {} },
    { label: "Edit", icon: Pencil, disabled: true, onClick: () => {} },
    { label: "Delete", icon: Trash2, variant: "danger" as const, divider: true, onClick: () => {} },
];

const textItems = cities.map((city) => ({ label: city, onClick: () => {} }));

export function MenuDemo() {
    const [city, setCity] = useState("");
    const filter = <Select label="City" options={cities} value={city} onChange={setCity} clearable />;

    return (
        <DemoList
            items={[
                {
                    title: "Filter Menu",
                    content: (
                        <div className={rowClass}>
                            <FilterMenu align="left">{filter}</FilterMenu>
                            <FilterMenu align="left" activeCount={2}>
                                {filter}
                            </FilterMenu>
                            <FilterMenu align="left" variant="primary" label="City Filter">
                                {filter}
                            </FilterMenu>
                        </div>
                    ),
                },
                {
                    title: "Dropdown Menu",
                    content: (
                        <div className={rowClass}>
                            <DropdownMenu
                                align="left"
                                trigger={
                                    <Button variant="secondary" icon={ChevronDown} iconPosition="right">
                                        Menu
                                    </Button>
                                }
                                items={menuItems}
                            />
                            <DropdownMenu
                                align="left"
                                trigger={
                                    <Button icon={ChevronDown} iconPosition="right">
                                        Text Only
                                    </Button>
                                }
                                items={textItems}
                            />
                            <DropdownMenu
                                align="left"
                                trigger={
                                    <Button appearance="outline" icon={ChevronDown} iconPosition="right">
                                        Colors & Disabled
                                    </Button>
                                }
                                items={actionItems}
                            />
                            <DropdownMenu
                                align="left"
                                trigger={<IconButton icon={MoreVertical} title="More" />}
                                items={actionItems}
                            />
                        </div>
                    ),
                },
            ]}
        />
    );
}
