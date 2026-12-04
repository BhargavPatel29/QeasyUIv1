import { useState, type ComponentProps } from "react";
import { FileText, MapPin, Package, Phone, Printer, ReceiptText, User } from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { DetailModal, type DetailSection } from "../DetailModal";
import { rowClass } from "./data";
import { DemoList } from "./DemoList";

const customerItems = [
    { label: "Customer", value: <span className="font-bold">Customer 1</span> },
    {
        label: "Mobile",
        value: (
            <a href="tel:9825000001" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                <Phone size={13} />
                98250 00001
            </a>
        ),
    },
    { label: "Email", value: "customer1@example.com" },
    { label: "City", value: "Ahmedabad" },
    { label: "GST No", value: "24ABCDE1234F1Z5" },
    { label: "Status", value: <Badge variant="success">Active</Badge> },
];

const addressItem = { label: "Address", value: "12, Station Road, Near Bus Stand, Ahmedabad - 380001", fullWidth: true };

const orderItems = [
    { name: "Orange", qty: 3, rate: 96.15 },
    { name: "Gulab", qty: 4, rate: 96.15 },
    { name: "Mango Ripe", qty: 1, rate: 100 },
];

const money = (value: number) => `₹ ${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const orderTotal = orderItems.reduce((sum, item) => sum + item.qty * item.rate, 0);

const orderList: DetailSection = {
    title: `Order Items (${orderItems.length})`,
    icon: Package,
    columns: [
        { header: "#", className: "text-ink-muted" },
        { header: "Product Name", className: "w-full" },
        { header: "Qty", align: "right", className: "font-bold" },
        { header: "Rate", align: "right", className: "whitespace-nowrap text-ink-muted" },
        { header: "Amount", align: "right", className: "font-semibold whitespace-nowrap text-success-text" },
    ],
    rows: orderItems.map((item, i) => [i + 1, item.name, item.qty, money(item.rate), money(item.qty * item.rate)]),
    total: ["", "Total", orderItems.reduce((sum, item) => sum + item.qty, 0), "", money(orderTotal)],
};

const billSection: DetailSection = {
    title: "Bill Summary",
    icon: ReceiptText,
    items: [
        { label: "Basic Amount", value: money(orderTotal / 1.05) },
        { label: "GST Amount", value: `+ ${money(orderTotal - orderTotal / 1.05)}` },
        { label: "Net Amount", value: <span className="font-bold text-success-text">{money(orderTotal)}</span> },
    ],
};

const customerSection: DetailSection = { title: "Customer", icon: User, items: customerItems };

const remarksSection: DetailSection = {
    title: "Remarks",
    icon: FileText,
    text: "Deliver before 11 AM.\nCall the customer before reaching.",
};

type DemoName =
    | "simple"
    | "noTitle"
    | "twoColumns"
    | "order"
    | "remarks"
    | "plain"
    | "striped"
    | "stacked"
    | "stackedTwo"
    | "footer"
    | "badgeTitle"
    | "empty"
    | "loading"
    | "long"
    | "sm"
    | "lg"
    | "xl"
    | "top"
    | "bottom";

const demos: Record<DemoName, Omit<ComponentProps<typeof DetailModal>, "isOpen" | "onClose">> = {
    simple: { title: "Customer Details", sections: [{ items: customerItems }] },
    noTitle: { title: "Customer Details", sections: [{ items: customerItems.slice(0, 4) }] },
    twoColumns: { title: "Customer Details", maxWidth: "max-w-2xl", sections: [{ items: [...customerItems, addressItem], columns: 2 }] },
    order: { title: "Order Details", sections: [{ items: customerItems.slice(0, 4) }, orderList, billSection] },
    remarks: { title: "Order Details", sections: [customerSection, remarksSection] },
    plain: { title: "Customer Details", appearance: "plain", sections: [customerSection, remarksSection] },
    striped: { title: "Order Details", appearance: "striped", sections: [customerSection, orderList] },
    stacked: { title: "Customer Details", appearance: "stacked", sections: [customerSection] },
    stackedTwo: {
        title: "Customer Details",
        appearance: "stacked",
        maxWidth: "max-w-2xl",
        sections: [{ ...customerSection, items: [...customerItems, addressItem], columns: 2 }],
    },
    footer: { title: "Order Details", sections: [customerSection, billSection] },
    badgeTitle: { sections: [customerSection, orderList] },
    empty: {
        title: "Customer Details",
        sections: [{ items: [{ label: "Customer", value: "Customer 9" }, { label: "Mobile", value: "" }, { label: "Email", value: null }, { label: "City", value: undefined }] }],
    },
    loading: { title: "Customer Details", isLoading: true, sections: [] },
    long: {
        title: "Order Details",
        sections: [customerSection, { title: "Address", icon: MapPin, items: [addressItem] }, orderList, billSection, remarksSection],
    },
    sm: { title: "Small", maxWidth: "max-w-sm", sections: [{ items: customerItems.slice(0, 3) }] },
    lg: { title: "Large", maxWidth: "max-w-2xl", sections: [customerSection, orderList] },
    xl: { title: "Extra Large", maxWidth: "max-w-5xl", sections: [{ ...customerSection, items: [...customerItems, addressItem], columns: 2 }, orderList] },
    top: { title: "Customer Details", position: "top", sections: [{ items: customerItems.slice(0, 4) }] },
    bottom: { title: "Customer Details", position: "bottom", sections: [{ items: customerItems.slice(0, 4) }] },
};

export function DetailModalDemo() {
    const [open, setOpen] = useState<DemoName | null>(null);
    const close = () => setOpen(null);

    const button = (name: DemoName, label: string) => (
        <Button variant="secondary" onClick={() => setOpen(name)}>
            {label}
        </Button>
    );

    const footers: Partial<Record<DemoName, ComponentProps<typeof DetailModal>["footer"]>> = {
        footer: (
            <>
                <Button variant="secondary" icon={Printer} onClick={close}>
                    Print
                </Button>
                <Button onClick={close}>Edit</Button>
            </>
        ),
    };

    const titles: Partial<Record<DemoName, ComponentProps<typeof DetailModal>["title"]>> = {
        badgeTitle: (
            <span className="flex items-center gap-2">
                Order #OR-0002 <Badge variant="success">Active</Badge>
            </span>
        ),
    };

    return (
        <>
            <DemoList
                items={[
                    {
                        title: "Content",
                        content: (
                            <div className={rowClass}>
                                <Button onClick={() => setOpen("simple")}>Simple Details</Button>
                                {button("noTitle", "Without Section Title")}
                                {button("twoColumns", "Two Columns")}
                                {button("order", "Item List & Total")}
                                {button("remarks", "With Remarks")}
                            </div>
                        ),
                    },
                    {
                        title: "Look",
                        content: (
                            <div className={rowClass}>
                                {button("simple", "Bordered")}
                                {button("plain", "Plain")}
                                {button("striped", "Striped")}
                                {button("stacked", "Label Above")}
                                {button("stackedTwo", "Label Above Two Columns")}
                            </div>
                        ),
                    },
                    {
                        title: "Header & Footer",
                        content: (
                            <div className={rowClass}>
                                {button("badgeTitle", "Title With Badge")}
                                {button("footer", "With Buttons")}
                            </div>
                        ),
                    },
                    {
                        title: "States",
                        content: (
                            <div className={rowClass}>
                                {button("empty", "Empty Values")}
                                {button("loading", "Loading")}
                                {button("long", "Long Content")}
                            </div>
                        ),
                    },
                    {
                        title: "Sizes",
                        content: (
                            <div className={rowClass}>
                                {button("sm", "Small")}
                                {button("simple", "Medium")}
                                {button("lg", "Large")}
                                {button("xl", "Extra Large")}
                            </div>
                        ),
                    },
                    {
                        title: "Position",
                        content: (
                            <div className={rowClass}>
                                {button("top", "Top")}
                                {button("simple", "Center")}
                                {button("bottom", "Bottom")}
                            </div>
                        ),
                    },
                ]}
            />

            {(Object.keys(demos) as DemoName[]).map((name) => (
                <DetailModal
                    key={name}
                    isOpen={open === name}
                    onClose={close}
                    {...demos[name]}
                    title={titles[name] ?? demos[name].title}
                    footer={footers[name]}
                />
            ))}
        </>
    );
}
