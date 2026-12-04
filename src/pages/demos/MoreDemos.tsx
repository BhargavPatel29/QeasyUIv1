import { useState, type ComponentProps } from "react";
import {
    Bell,
    Box,
    Calendar,
    Camera,
    CheckCircle2,
    CreditCard,
    FileText,
    Folder,
    Heart,
    Home,
    Loader2,
    Mail,
    MapPin,
    Package,
    Phone,
    Settings,
    ShoppingCart,
    Star,
    Truck,
    User,
    Users,
    Wallet,
} from "lucide-react";
import { Accordion, type AccordionAppearance } from "../../components/ui/Accordion";
import Button from "../../components/ui/Button";
import { Breadcrumbs, type BreadcrumbAppearance } from "../../components/ui/Breadcrumbs";
import { Icon } from "../../components/ui/Icon";
import { Pagination, type PaginationAppearance } from "../../components/ui/Pagination";
import { CircleProgress, Progress } from "../../components/ui/Progress";
import { Spinner, type SpinnerVariant } from "../../components/ui/Spinner";
import { colorNames, rowClass } from "./data";
import { DemoList } from "./DemoList";

const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);

const boxClass = "max-w-[560px]";

/* Accordion */

const questions = [
    {
        id: "order",
        title: "How do I create an order?",
        icon: ShoppingCart,
        subtitle: "Orders",
        content: "Open Orders, press New Order, pick the customer and add the items. The bill is made when you save.",
    },
    {
        id: "payment",
        title: "Which payments are accepted?",
        icon: CreditCard,
        subtitle: "Payments",
        content: "Cash, UPI, card and bank transfer. Each payment is added to the customer's account.",
    },
    {
        id: "delivery",
        title: "How long does delivery take?",
        icon: Truck,
        subtitle: "Delivery",
        content: "Orders in the city are delivered the same day. Other places take 2 to 4 days.",
    },
];

const accordionAppearances: AccordionAppearance[] = ["bordered", "separated", "flush", "soft", "primary"];

export function AccordionDemo() {
    const accordion = (props: Partial<ComponentProps<typeof Accordion>>) => (
        <div className={boxClass}>
            <Accordion items={questions.map(({ icon: _icon, subtitle: _subtitle, ...rest }) => rest)} defaultOpen={["order"]} {...props} />
        </div>
    );

    return (
        <DemoList
            items={[
                ...accordionAppearances.map((appearance) => ({ title: capitalize(appearance), content: accordion({ appearance }) })),
                { title: "Many Open Together", content: accordion({ multiple: true, defaultOpen: ["order", "payment"] }) },
                { title: "Plus Icon", content: accordion({ toggleIcon: "plus" }) },
                { title: "Arrow On Left", content: accordion({ iconPosition: "left" }) },
                { title: "With Icon & Subtitle", content: <div className={boxClass}><Accordion items={questions} defaultOpen={["order"]} /></div> },
                {
                    title: "Disabled Item",
                    content: accordion({ items: questions.map((q) => ({ ...q, icon: undefined, subtitle: undefined, disabled: q.id === "delivery" })) }),
                },
                { title: "All Closed", content: accordion({ defaultOpen: [] }) },
                {
                    title: "Sizes",
                    content: (
                        <div className="flex flex-col gap-3">
                            {(["sm", "md", "lg"] as const).map((size) => (
                                <div key={size}>{accordion({ size, defaultOpen: [] })}</div>
                            ))}
                        </div>
                    ),
                },
            ]}
        />
    );
}

/* Pagination */

const paginationAppearances: PaginationAppearance[] = ["joined", "separated", "soft", "minimal", "simple"];

export function PaginationDemo() {
    const [page, setPage] = useState(5);
    const common = { page, totalPages: 12, onChange: setPage };

    return (
        <DemoList
            items={[
                ...paginationAppearances.map((appearance) => ({
                    title: capitalize(appearance),
                    content: <Pagination appearance={appearance} {...common} />,
                })),
                { title: "Rounded", content: <Pagination appearance="separated" pill {...common} /> },
                { title: "Rounded Joined", content: <Pagination pill {...common} /> },
                { title: "First & Last Buttons", content: <Pagination showFirstLast {...common} /> },
                { title: "Prev & Next Text", content: <Pagination showLabels appearance="separated" {...common} /> },
                { title: "More Page Numbers", content: <Pagination siblings={2} {...common} /> },
                {
                    title: "Colors",
                    content: (
                        <div className="flex flex-col gap-2">
                            {colorNames.map(({ color }) => (
                                <Pagination key={color} color={color} appearance="separated" {...common} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Sizes",
                    content: (
                        <div className="flex flex-col gap-2">
                            {(["sm", "md", "lg"] as const).map((size) => (
                                <Pagination key={size} size={size} {...common} />
                            ))}
                        </div>
                    ),
                },
                { title: "Few Pages", content: <Pagination page={Math.min(page, 3)} totalPages={3} onChange={setPage} /> },
            ]}
        />
    );
}

/* Breadcrumbs */

const crumbs = [{ label: "Home" }, { label: "Sales" }, { label: "Orders" }, { label: "Order #OR-0002" }];

const iconCrumbs = [
    { label: "Home", icon: Home },
    { label: "Customers", icon: Users },
    { label: "Customer 1", icon: User },
];

const longCrumbs = [
    { label: "Home" },
    { label: "Masters" },
    { label: "Products" },
    { label: "Sweets" },
    { label: "Dry Fruit" },
    { label: "Kesar Pista" },
];

const breadcrumbAppearances: BreadcrumbAppearance[] = ["plain", "soft", "bordered", "pills", "arrows"];

export function BreadcrumbsDemo() {
    return (
        <DemoList
            items={[
                ...breadcrumbAppearances.map((appearance) => ({
                    title: capitalize(appearance),
                    content: <Breadcrumbs appearance={appearance} items={crumbs} />,
                })),
                {
                    title: "Separators",
                    content: (
                        <div className="flex flex-col gap-2">
                            {(["chevron", "slash", "dot", "arrow", "dash"] as const).map((separator) => (
                                <Breadcrumbs key={separator} separator={separator} items={crumbs} />
                            ))}
                        </div>
                    ),
                },
                { title: "Home Icon", content: <Breadcrumbs showHome items={crumbs} /> },
                { title: "With Icons", content: <Breadcrumbs items={iconCrumbs} appearance="soft" /> },
                { title: "Long Path Shortened", content: <Breadcrumbs maxItems={3} items={longCrumbs} /> },
                {
                    title: "Sizes",
                    content: (
                        <div className="flex flex-col gap-2">
                            {(["sm", "md", "lg"] as const).map((size) => (
                                <Breadcrumbs key={size} size={size} items={crumbs} />
                            ))}
                        </div>
                    ),
                },
            ]}
        />
    );
}

/* Progress */

export function ProgressDemo() {
    const [value, setValue] = useState(65);

    return (
        <DemoList
            items={[
                {
                    title: "Change Value",
                    content: (
                        <div className={rowClass}>
                            <Button variant="secondary" onClick={() => setValue((v) => Math.max(0, v - 10))}>
                                - 10
                            </Button>
                            <Button variant="secondary" onClick={() => setValue((v) => Math.min(100, v + 10))}>
                                + 10
                            </Button>
                            <span className="text-[length:var(--font-size-base)] text-ink-muted">{value}%</span>
                        </div>
                    ),
                },
                {
                    title: "Colors",
                    content: (
                        <div className={`${boxClass} flex flex-col gap-2.5`}>
                            {colorNames.map(({ color }) => (
                                <Progress key={color} color={color} value={value} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Sizes",
                    content: (
                        <div className={`${boxClass} flex flex-col gap-2.5`}>
                            {(["xs", "sm", "md", "lg"] as const).map((size) => (
                                <Progress key={size} size={size} value={value} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Show Value",
                    content: (
                        <div className={`${boxClass} flex flex-col gap-3`}>
                            <Progress value={value} showValue="right" />
                            <Progress value={value} showValue="inside" />
                            <Progress value={value} showValue="above" label="Upload" />
                        </div>
                    ),
                },
                {
                    title: "Striped & Moving",
                    content: (
                        <div className={`${boxClass} flex flex-col gap-2.5`}>
                            <Progress value={value} size="lg" striped />
                            <Progress value={value} size="lg" striped animated color="success" />
                        </div>
                    ),
                },
                { title: "Square Ends", content: <div className={boxClass}><Progress value={value} pill={false} size="lg" /></div> },
                { title: "Unknown Time", content: <div className={boxClass}><Progress indeterminate /></div> },
                {
                    title: "Several Parts",
                    content: (
                        <div className={boxClass}>
                            <Progress
                                size="lg"
                                segments={[
                                    { value: 45, color: "success", label: "Paid" },
                                    { value: 25, color: "warning", label: "Pending" },
                                    { value: 10, color: "danger", label: "Late" },
                                ]}
                            />
                        </div>
                    ),
                },
                {
                    title: "Circle",
                    content: (
                        <div className="flex flex-wrap items-center gap-4">
                            {colorNames.map(({ color }) => (
                                <CircleProgress key={color} color={color} value={value} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Circle Sizes",
                    content: (
                        <div className="flex flex-wrap items-center gap-4">
                            <CircleProgress value={value} size={40} thickness={4} />
                            <CircleProgress value={value} size={64} />
                            <CircleProgress value={value} size={96} thickness={8} label="Done" />
                            <CircleProgress value={value} size={64} showValue={false} />
                            <CircleProgress size={40} thickness={4} indeterminate />
                        </div>
                    ),
                },
            ]}
        />
    );
}

/* Spinner */

const spinnerVariants: SpinnerVariant[] = ["ring", "half", "dots", "pulse", "bars", "grow", "icon", "refresh"];

export function SpinnerDemo() {
    return (
        <DemoList
            items={[
                {
                    title: "Types",
                    content: (
                        <div className="flex flex-wrap items-end gap-8">
                            {spinnerVariants.map((variant) => (
                                <Spinner key={variant} variant={variant} label={capitalize(variant)} labelPosition="bottom" />
                            ))}
                        </div>
                    ),
                },
                ...(["ring", "dots", "bars"] as const).map((variant) => ({
                    title: `${capitalize(variant)} Colors`,
                    content: (
                        <div className="flex flex-wrap items-center gap-6">
                            {colorNames.map(({ color }) => (
                                <Spinner key={color} variant={variant} color={color} />
                            ))}
                        </div>
                    ),
                })),
                {
                    title: "Sizes",
                    content: (
                        <div className="flex flex-wrap items-center gap-6">
                            {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
                                <Spinner key={size} size={size} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "With Text",
                    content: (
                        <div className="flex flex-wrap items-center gap-8">
                            <Spinner label="Loading..." size="sm" />
                            <Spinner variant="dots" label="Please wait" />
                            <Spinner variant="icon" label="Saving" labelPosition="bottom" />
                        </div>
                    ),
                },
                {
                    title: "On Dark",
                    content: (
                        <div className="flex w-fit items-center gap-6 rounded bg-surface-dark px-5 py-3">
                            <Spinner color="white" />
                            <Spinner color="white" variant="dots" />
                            <Spinner color="white" variant="bars" />
                        </div>
                    ),
                },
                {
                    title: "In Button",
                    content: (
                        <div className={rowClass}>
                            <Button disabled>
                                <Spinner size="xs" color="white" /> Saving
                            </Button>
                            <Button variant="secondary" disabled>
                                <Spinner size="xs" variant="icon" color="secondary" /> Loading
                            </Button>
                        </div>
                    ),
                },
                {
                    title: "Full Box",
                    content: (
                        <div className="flex h-32 max-w-[456px] items-center justify-center rounded border border-line bg-surface-subtle">
                            <Spinner size="lg" label="Loading data..." labelPosition="bottom" />
                        </div>
                    ),
                },
            ]}
        />
    );
}

/* Icon */

const iconSet = [Home, User, Users, ShoppingCart, Package, Truck, Wallet, CreditCard, FileText, Folder, Calendar, Mail, Phone, MapPin, Camera, Bell, Settings, Star, Heart, Box];

const iconRow = (props: Partial<ComponentProps<typeof Icon>>) => (
    <div className="flex flex-wrap items-center gap-3">
        {colorNames.map(({ color, label }) => (
            <Icon key={color} icon={User} color={color} title={label} {...props} />
        ))}
    </div>
);

export function IconDemo() {
    const [spin, setSpin] = useState(true);

    return (
        <DemoList
            items={[
                {
                    title: "Icons",
                    content: (
                        <div className="flex flex-wrap items-center gap-4">
                            {iconSet.map((shape, i) => (
                                <Icon key={i} icon={shape} color="dark" />
                            ))}
                        </div>
                    ),
                },
                { title: "Plain Colors", content: iconRow({}) },
                { title: "Soft", content: iconRow({ appearance: "soft" }) },
                { title: "Solid", content: iconRow({ appearance: "solid" }) },
                { title: "Outline", content: iconRow({ appearance: "outline" }) },
                { title: "Round Soft", content: iconRow({ appearance: "soft", shape: "circle" }) },
                { title: "Round Solid", content: iconRow({ appearance: "solid", shape: "circle" }) },
                { title: "Round Outline", content: iconRow({ appearance: "outline", shape: "circle" }) },
                {
                    title: "Sizes",
                    content: (
                        <div className="flex flex-wrap items-end gap-4">
                            {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
                                <Icon key={size} icon={Package} size={size} appearance="soft" />
                            ))}
                            {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
                                <Icon key={`plain-${size}`} icon={Package} size={size} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Line Thickness",
                    content: (
                        <div className="flex flex-wrap items-center gap-4">
                            {[1, 1.5, 2, 2.5, 3].map((width) => (
                                <Icon key={width} icon={Star} size="lg" color="dark" strokeWidth={width} title={`${width}`} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "With Count",
                    content: (
                        <div className="flex flex-wrap items-center gap-6">
                            <Icon icon={Bell} color="dark" size="lg" badge={5} />
                            <Icon icon={Mail} appearance="soft" size="lg" badge={12} />
                            <Icon icon={ShoppingCart} appearance="soft" shape="circle" size="lg" badge />
                        </div>
                    ),
                },
                {
                    title: "Turning",
                    content: (
                        <div className="flex flex-wrap items-center gap-4">
                            <Icon icon={Loader2} spin={spin} />
                            <Icon icon={Settings} spin={spin} appearance="soft" />
                            <Button variant="secondary" size="sm" onClick={() => setSpin(!spin)}>
                                {spin ? "Stop" : "Start"}
                            </Button>
                        </div>
                    ),
                },
                {
                    title: "With Text",
                    content: (
                        <div className="flex flex-wrap gap-6 text-[length:var(--font-size-base)] text-ink">
                            <span className="flex items-center gap-1.5">
                                <Icon icon={Phone} size="sm" color="muted" /> 98250 00001
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Icon icon={MapPin} size="sm" color="danger" /> Ahmedabad
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Icon icon={CheckCircle2} size="sm" color="success" /> Delivered
                            </span>
                        </div>
                    ),
                },
            ]}
        />
    );
}
