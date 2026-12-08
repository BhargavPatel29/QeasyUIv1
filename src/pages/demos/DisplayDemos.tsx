import { useState, type ComponentProps } from "react";
import { Check, ChevronRight, FileText, Settings, Users, Wallet } from "lucide-react";
import AccessDenied from "../../components/ui/AccessDenied";
import { Badge } from "../../components/ui/Badge";
import GridDecoration, { type GridDecorationPattern } from "../../components/ui/GridDecoration";
import ListItem from "../../components/ui/ListItem";
import { CardSkeleton, DetailSkeleton, ListSkeleton, Skeleton } from "../../components/ui/Skeleton";
import StatCard from "../../components/ui/StatCard";
import { Tabs } from "../../components/ui/Tabs";
import { cities, colorNames, gridClass, rowClass } from "./data";
import { DemoList } from "./DemoList";

const iconTabs = [
    { id: "details", label: "Details", icon: FileText },
    { id: "customers", label: "Customers", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
];

const textTabs = iconTabs.map(({ id, label }) => ({ id, label }));

const disabledTabs = iconTabs.map((tab) => ({ ...tab, disabled: tab.id === "settings" }));

export function TabsDemo() {
    const [activeTab, setActiveTab] = useState("details");
    const common = { activeTab, onChange: setActiveTab, className: "max-w-[456px]" };

    return (
        <DemoList
            items={[
                { title: "Underline", content: <Tabs tabs={iconTabs} {...common} /> },
                { title: "Pills", content: <Tabs tabs={iconTabs} appearance="pills" {...common} /> },
                { title: "Box", content: <Tabs tabs={iconTabs} appearance="boxed" {...common} /> },
                { title: "Text Only", content: <Tabs tabs={textTabs} {...common} /> },
                { title: "Full Width", content: <Tabs tabs={iconTabs} fullWidth {...common} /> },
                { title: "Disabled Tab", content: <Tabs tabs={disabledTabs} {...common} /> },
            ]}
        />
    );
}

const badgeRow = (props: Partial<ComponentProps<typeof Badge>>) => (
    <div className={rowClass}>
        {colorNames.map(({ color, label }) => (
            <Badge key={color} variant={color} {...props}>
                {label}
            </Badge>
        ))}
    </div>
);

const statuses = ["Pending", "Approved", "Rejected"];

export function BadgeDemo() {
    const [status, setStatus] = useState("Pending");

    return (
        <DemoList
            items={[
                { title: "Soft", content: badgeRow({}) },
                { title: "Solid", content: badgeRow({ appearance: "solid" }) },
                { title: "Outline", content: badgeRow({ appearance: "outline" }) },
                { title: "Rounded Soft", content: badgeRow({ pill: true }) },
                { title: "Rounded Solid", content: badgeRow({ pill: true, appearance: "solid" }) },
                { title: "Rounded Outline", content: badgeRow({ pill: true, appearance: "outline" }) },
                { title: "With Dot", content: badgeRow({ dot: true }) },
                { title: "With Icon", content: badgeRow({ icon: Check }) },
                {
                    title: "Sizes",
                    content: (
                        <div className={rowClass}>
                            {(["md", "lg"] as const).map((size) => (
                                <Badge key={size} size={size} variant="primary">
                                    Size {size}
                                </Badge>
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Change Status",
                    content: (
                        <div className={rowClass}>
                            <Badge options={statuses} onSelect={setStatus}>
                                {status}
                            </Badge>
                            <Badge options={statuses} onSelect={setStatus} disabled>
                                {status}
                            </Badge>
                        </div>
                    ),
                },
            ]}
        />
    );
}

const cardRow = (props: Partial<ComponentProps<typeof StatCard>>) => (
    <div className="flex flex-wrap gap-4">
        {colorNames.map(({ color, label }) => (
            <StatCard key={color} className="w-[180px]" label={label} value="1,240" icon={Users} variant={color} {...props} />
        ))}
    </div>
);

export function StatCardDemo() {
    return (
        <DemoList
            items={[
                {
                    title: "Default",
                    content: (
                        <div className="flex flex-wrap gap-4">
                            <StatCard className="w-[220px]" label="Customers" value="1,240" icon={Users} />
                            <StatCard
                                className="w-[220px]"
                                label="Collection"
                                value="₹ 5,40,000"
                                icon={Wallet}
                                color="text-success-text"
                                bg="bg-success-soft"
                            />
                            <StatCard className="w-[220px]" label="Without Icon" value="1,240" />
                        </div>
                    ),
                },
                { title: "Soft", content: cardRow({ appearance: "soft" }) },
                { title: "Solid", content: cardRow({ appearance: "solid" }) },
                { title: "Color Line", content: cardRow({ appearance: "accent" }) },
                {
                    title: "With Change",
                    content: (
                        <div className="flex flex-wrap gap-4">
                            <StatCard className="w-[220px]" label="Customers" value="1,240" icon={Users} trend="+12%" />
                            <StatCard className="w-[220px]" label="Collection" value="₹ 5,40,000" icon={Wallet} trend="-4%" />
                        </div>
                    ),
                },
                {
                    title: "Round Icon",
                    content: (
                        <div className="flex flex-wrap gap-4">
                            <StatCard className="w-[220px]" roundIcon label="Customers" value="1,240" icon={Users} />
                            <StatCard className="w-[220px]" roundIcon appearance="soft" variant="success" label="Collection" value="₹ 5,40,000" icon={Wallet} />
                            <StatCard className="w-[220px]" roundIcon appearance="solid" variant="primary" label="Active" value="320" icon={Users} />
                        </div>
                    ),
                },
                {
                    title: "Rounded Card",
                    content: (
                        <div className="flex flex-wrap gap-4">
                            <StatCard className="w-[220px]" pill label="Customers" value="1,240" icon={Users} />
                            <StatCard className="w-[220px]" pill appearance="soft" variant="primary" label="Collection" value="₹ 5,40,000" icon={Wallet} />
                        </div>
                    ),
                },
                {
                    title: "Sizes",
                    content: (
                        <div className="flex flex-wrap items-center gap-4">
                            <StatCard className="w-[200px]" size="sm" label="Small" value="1,240" icon={Users} />
                            <StatCard className="w-[220px]" size="md" label="Medium" value="1,240" icon={Users} />
                        </div>
                    ),
                },
                {
                    title: "Loading",
                    content: <StatCard isLoading className="w-[220px]" label="Loading" value="" icon={Wallet} />,
                },
            ]}
        />
    );
}

const listBoxClass = "max-w-[456px] overflow-hidden rounded border border-line";

const listText = (title: string, text?: string) => (
    <>
        <div className="text-[length:var(--font-size-base)] leading-[18px] font-semibold text-ink">{title}</div>
        {text && <div className="text-[length:var(--font-size-sm)] leading-4 text-ink-muted">{text}</div>}
    </>
);

export function ListItemDemo() {
    const [selected, setSelected] = useState(cities[0]);

    const list = (props: (city: string) => Partial<ComponentProps<typeof ListItem>>) => (
        <div className={listBoxClass}>
            {cities.slice(0, 3).map((city, i) => (
                <ListItem key={city} {...props(city)}>
                    {listText(`Customer ${i + 1}`, city)}
                </ListItem>
            ))}
        </div>
    );

    return (
        <DemoList
            items={[
                { title: "With Letter", content: list((city) => ({ avatarChar: city[0] })) },
                { title: "Round Letter", content: list((city) => ({ avatarChar: city[0], roundAvatar: true })) },
                { title: "Text Only", content: list(() => ({})) },
                {
                    title: "Side Accent Bar",
                    content: (
                        <div className={listBoxClass}>
                            <ListItem accent variant="primary">
                                {listText("Customer 1", "Ahmedabad")}
                            </ListItem>
                            <ListItem accent variant="success">
                                {listText("Customer 2", "Rajkot")}
                            </ListItem>
                            <ListItem accent variant="warning">
                                {listText("Customer 3", "Surat")}
                            </ListItem>
                            <ListItem accent variant="danger">
                                {listText("Customer 4", "Vadodara")}
                            </ListItem>
                        </div>
                    ),
                },
                {
                    title: "Right Side Icon",
                    content: list((city) => ({
                        avatarChar: city[0],
                        rightElement: <ChevronRight size={16} className="text-ink-light" />,
                    })),
                },
                {
                    title: "Right Side Badge",
                    content: list((city) => ({ avatarChar: city[0], rightElement: <Badge variant="success">Active</Badge> })),
                },
                {
                    title: "Selected",
                    content: list((city) => ({
                        avatarChar: city[0],
                        selected: city === selected,
                        onClick: () => setSelected(city),
                    })),
                },
                { title: "Disabled", content: list((city) => ({ avatarChar: city[0], disabled: true })) },
            ]}
        />
    );
}

export function SkeletonDemo() {
    return (
        <DemoList
            items={[
                {
                    title: "Text",
                    content: (
                        <div className="flex max-w-[456px] flex-col gap-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-4/5" />
                            <Skeleton className="h-4 w-2/5" />
                        </div>
                    ),
                },
                {
                    title: "Shapes",
                    content: (
                        <div className={rowClass}>
                            <div className="h-12 w-12 overflow-hidden rounded-full">
                                <Skeleton className="h-full w-full" />
                            </div>
                            <Skeleton className="h-12 w-12" />
                            <Skeleton className="h-[30px] w-24" />
                            <Skeleton className="h-24 w-40" />
                        </div>
                    ),
                },
                { title: "List", content: <div className={listBoxClass}><ListSkeleton count={2} /></div> },
                { title: "Card", content: <div className={listBoxClass}><CardSkeleton count={1} /></div> },
                { title: "Detail", content: <div className={listBoxClass}><DetailSkeleton /></div> },
            ]}
        />
    );
}

const decorationColors = ["red", "blue", "green", "purple", "orange"] as const;

const decorationPatterns: GridDecorationPattern[] = [
    "shapes",
    "blobs",
    "aurora",
    "bubbles",
    "dots",
    "grid",
    "squares",
    "diagonal",
    "cross",
    "checker",
    "rings",
    "waves",
    "zigzag",
    "hexagon",
    "triangles",
];

const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);

// Box with the design and its name in the corner
const decorationBox = (name: string, props: ComponentProps<typeof GridDecoration>) => (
    <div key={name} className="relative h-36 overflow-hidden rounded border border-line bg-white">
        <GridDecoration {...props} />
        <span className="absolute top-2 left-2 rounded bg-white/85 px-1.5 text-[length:var(--font-size-xs)] font-semibold text-ink">{name}</span>
    </div>
);

export function GridDecorationDemo() {
    return (
        <DemoList
            items={[
                {
                    title: "Designs",
                    content: (
                        <div className={gridClass}>
                            {decorationPatterns.map((pattern) => decorationBox(capitalize(pattern), { pattern }))}
                        </div>
                    ),
                },
                {
                    title: "Colors",
                    content: (
                        <div className={gridClass}>
                            {decorationColors.map((color) => decorationBox(capitalize(color), { color, pattern: "dots" }))}
                            {decorationColors.map((color) => decorationBox(capitalize(color), { color }))}
                        </div>
                    ),
                },
                {
                    title: "Light & Fade",
                    content: (
                        <div className={gridClass}>
                            {decorationBox("Light", { opacity: 0.4 })}
                            {decorationBox("With Fade", { showOverlay: true })}
                            {decorationBox("Light Grid", { pattern: "grid", opacity: 0.5 })}
                        </div>
                    ),
                },
            ]}
        />
    );
}

const accessBox = (props: ComponentProps<typeof AccessDenied>) => (
    <div className="flex overflow-hidden rounded border border-line">
        <AccessDenied {...props} />
    </div>
);

export function AccessDeniedDemo() {
    return (
        <DemoList
            items={[
                { title: "Default", content: accessBox({}) },
                {
                    title: "Colors",
                    content: (
                        <div className={gridClass}>
                            {accessBox({ variant: "warning", title: "Please Wait", description: "Your account is not approved yet." })}
                            {accessBox({ variant: "primary", title: "Login Required", description: "Please login to see this page." })}
                        </div>
                    ),
                },
                { title: "Without Button", content: accessBox({ showBack: false }) },
            ]}
        />
    );
}
