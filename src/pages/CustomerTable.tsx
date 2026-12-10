import { useState } from "react";
import { Package, Pencil, Phone, ReceiptText, Trash2 } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import Button from "../components/ui/Button";
import ConfirmDeleteModal from "../components/ui/ConfirmDeleteModal";
import { DataTable, type Column, type RowAction } from "../components/ui/DataTable";
import { Input } from "../components/ui/Input";
import Modal from "../components/ui/Modal";
import { formatDateDisplay } from "../utils/dateUtils";
import { DetailModal, type DetailSection } from "./DetailModal";

interface Customer {
    id: number;
    name: string;
    mobile: string;
    city: string;
    address: string;
    date: string;
    amount: number;
    status: "Active" | "Closed";
}

const cities = ["Ahmedabad", "Rajkot", "Surat", "Vadodara"];

const products = [
    { name: "Orange", rate: 96.15 },
    { name: "Gulab", rate: 96.15 },
    { name: "Mango Ripe", rate: 100 },
    { name: "Kesar Pista", rate: 134.62 },
    { name: "Badam Pista", rate: 110 },
];

// Sample order items of one customer
const getOrderItems = (id: number) =>
    products.slice(0, 3 + (id % 3)).map((product, i) => {
        const qty = 1 + ((id + i) % 4);
        return { ...product, qty, amount: qty * product.rate };
    });

const getTotalAmount = (id: number) => getOrderItems(id).reduce((sum, item) => sum + item.amount, 0);

const formatMoney = (value: number) =>
    `₹ ${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Sample data, only to see the table
const sampleCustomers: Customer[] = Array.from({ length: 60 }, (_, i) => ({
    id: i + 1,
    name: `Customer ${i + 1}`,
    mobile: `98250 ${String(i + 1).padStart(5, "0")}`,
    city: cities[i % cities.length],
    address: `${i + 1}, Station Road, ${cities[i % cities.length]}`,
    date: `2026-11-${String((i % 30) + 1).padStart(2, "0")}`,
    amount: getTotalAmount(i + 1),
    status: i % 3 === 0 ? "Closed" : "Active",
}));

const renderStatus = (item: Customer) => (
    <Badge variant={item.status === "Active" ? "success" : "danger"}>{item.status}</Badge>
);

const formatAmount = (item: Customer) => formatMoney(item.amount);

const columns: Column<Customer>[] = [
    { header: "No", accessor: "id" },
    { header: "Name", accessor: "name", primary: true },
    { header: "City", accessor: "city" },
    { header: "Amount", accessor: formatAmount, sortKey: "amount", numeric: true },
    {
        header: "Status",
        accessor: renderStatus,
        sortKey: "status",
        centered: true,
    },
];

const GST_RATE = 0.05;

const getDetails = (customer: Customer): DetailSection[] => {
    const items = getOrderItems(customer.id);
    const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
    const basicAmount = customer.amount / (1 + GST_RATE); // Rates include GST

    return [
        {
            items: [
                {
                    label: "Order No",
                    value: (
                        <span className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-primary">#OR-{String(customer.id).padStart(4, "0")}</span>
                            {renderStatus(customer)}
                        </span>
                    ),
                },
                { label: "Order Date", value: formatDateDisplay(customer.date) },
                { label: "Customer", value: <span className="font-bold">{customer.name}</span> },
                {
                    label: "Mobile",
                    value: (
                        <a
                            href={`tel:${customer.mobile.replace(/\s/g, "")}`}
                            className="inline-flex items-center gap-1.5 text-primary hover:underline"
                        >
                            <Phone size={13} />
                            {customer.mobile}
                        </a>
                    ),
                },
                { label: "Address", value: customer.address },
                { label: "City", value: customer.city },
            ],
        },
        {
            title: `Order Items (${items.length})`,
            icon: Package,
            columns: [
                { header: "#", className: "text-ink-muted" },
                { header: "Product Name", className: "w-full" },
                { header: "Qty", align: "right", className: "font-bold" },
                { header: "Rate", align: "right", className: "whitespace-nowrap text-ink-muted" },
                { header: "Amount", align: "right", className: "font-semibold whitespace-nowrap text-success-text" },
            ],
            rows: items.map((item, i) => [i + 1, item.name, item.qty, formatMoney(item.rate), formatMoney(item.amount)]),
            total: ["", "Total", totalQty, "", formatMoney(customer.amount)],
        },
        {
            title: "Bill Summary",
            icon: ReceiptText,
            items: [
                { label: "Items & Qty", value: `${items.length} Items • ${totalQty} Qty` },
                { label: "Basic Amount", value: formatMoney(basicAmount) },
                { label: "GST Amount", value: `+ ${formatMoney(customer.amount - basicAmount)}` },
                {
                    label: "Net Amount",
                    value: <span className="font-bold text-success-text">{formatMoney(customer.amount)}</span>,
                },
            ],
        },
    ];
};

const cityFilters = ["All Cities", ...cities];

export function CustomerTable() {
    const [customers, setCustomers] = useState(sampleCustomers);
    const [editing, setEditing] = useState<Customer | null>(null);
    const [viewing, setViewing] = useState<Customer | null>(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [deleting, setDeleting] = useState<Customer | null>(null);

    const rowActions: RowAction<Customer>[] = [
        { label: "Edit", icon: Pencil, onClick: setEditing, className: "text-primary hover:bg-surface-muted" },
        { label: "Delete", icon: Trash2, onClick: setDeleting, className: "text-danger-alt hover:bg-danger-soft-alt" },
    ];

    const handleView = (item: Customer) => {
        setViewing(item);
        setIsDetailOpen(true);
    };

    const handleSave = () => {
        setCustomers(customers.map((item) => (item.id === editing?.id ? editing : item)));
        setEditing(null);
    };

    const handleDelete = () => {
        setCustomers(customers.filter((item) => item.id !== deleting?.id));
        setDeleting(null);
    };

    return (
        <>
            <DataTable
                data={customers}
                columns={columns}
                onView={handleView}
                rowActions={rowActions}
                showFilter
                filterPosition="right"
                filterKey="city"
                filterOptions={cityFilters}
                pageSize={20}
            />

            <DetailModal
                isOpen={isDetailOpen}
                onClose={() => setIsDetailOpen(false)}
                title="Order Details"
                sections={viewing ? getDetails(viewing) : []}
            />
            <Modal
                isOpen={editing !== null}
                onClose={() => setEditing(null)}
                title="Edit Customer"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setEditing(null)}>
                            Cancel
                        </Button>
                        <Button onClick={handleSave}>Save</Button>
                    </>
                }
            >
                <Input
                    label="Name"
                    value={editing?.name}
                    onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
                />
            </Modal>
            <ConfirmDeleteModal
                isOpen={deleting !== null}
                onClose={() => setDeleting(null)}
                onConfirm={handleDelete}
                itemName={deleting?.name}
            />
        </>
    );
}

export default CustomerTable;
