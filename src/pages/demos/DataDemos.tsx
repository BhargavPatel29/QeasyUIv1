import { useState, type ReactNode } from "react";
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

const simpleTable = { data: people, columns, hideSearch: true, hidePagination: true, className: "min-h-0 h-auto flex-none" };

export function DataTableDemo() {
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
                { title: "Simple", content: tableBox(<DataTable {...simpleTable} />) },
                { title: "Striped", content: tableBox(<DataTable {...simpleTable} striped />) },
                { title: "Column Lines", content: tableBox(<DataTable {...simpleTable} bordered />) },
                { title: "Compact", content: tableBox(<DataTable {...simpleTable} compact />) },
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
                {
                    title: "Dropdown Menu Right Side",
                    content: (
                        <div className="flex w-[300px] justify-end">
                            <DropdownMenu
                                trigger={
                                    <Button variant="secondary" icon={ChevronDown} iconPosition="right">
                                        Right
                                    </Button>
                                }
                                items={menuItems}
                            />
                        </div>
                    ),
                },
            ]}
        />
    );
}
