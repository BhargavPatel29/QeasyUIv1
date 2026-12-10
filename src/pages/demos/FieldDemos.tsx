import { useState } from "react";
import { Calendar, Clock, List, Mail, MapPin, Phone, Search, User } from "lucide-react";
import { AutocompleteInput } from "../../components/ui/AutocompleteInput";
import { Checkbox } from "../../components/ui/Checkbox";
import { Input } from "../../components/ui/Input";
import { MultiSelect } from "../../components/ui/MultiSelect";
import { SegmentedControl } from "../../components/ui/SegmentedControl";
import { Select } from "../../components/ui/Select";
import StarRating from "../../components/ui/StarRating";
import { Switch } from "../../components/ui/Switch";
import { Textarea } from "../../components/ui/Textarea";
import { cities, cityOptions, colorNames, gridClass, rowClass, sizeNames } from "./data";
import { DemoList } from "./DemoList";

export function InputDemo() {
    const [values, setValues] = useState<Record<string, string>>({});
    const [city, setCity] = useState("");
    const [city2, setCity2] = useState("");

    const field = (name: string) => ({
        value: values[name] ?? "",
        onChange: (e: { target: { value: string } }) => setValues((prev) => ({ ...prev, [name]: e.target.value })),
    });
    const clear = (name: string) => setValues((prev) => ({ ...prev, [name]: "" }));

    return (
        <DemoList
            items={[
                {
                    title: "Outline",
                    content: (
                        <div className={gridClass}>
                            <Input label="Name" required placeholder="Enter name" {...field("name")} />
                            <Input label="Email" icon={Mail} placeholder="Enter email" {...field("email")} />
                            <Input
                                label="Search Bar"
                                icon={Search}
                                placeholder="Search here..."
                                clearable
                                onClear={() => clear("search")}
                                {...field("search")}
                            />
                        </div>
                    ),
                },
                {
                    title: "Filled",
                    content: (
                        <div className={gridClass}>
                            <Input appearance="filled" label="Name" placeholder="Enter name" {...field("f1")} />
                            <Input appearance="filled" label="Email" icon={Mail} placeholder="Enter email" {...field("f2")} />
                        </div>
                    ),
                },
                {
                    title: "Underline",
                    content: (
                        <div className={gridClass}>
                            <Input appearance="underline" label="Name" placeholder="Enter name" {...field("u1")} />
                            <Input appearance="underline" label="Email" icon={Mail} placeholder="Enter email" {...field("u2")} />
                        </div>
                    ),
                },
                {
                    title: "Rounded",
                    content: (
                        <div className={gridClass}>
                            <Input pill icon={Search} placeholder="Search here..." {...field("p1")} />
                            <Input pill appearance="filled" icon={Search} placeholder="Search here..." {...field("p2")} />
                        </div>
                    ),
                },
                {
                    title: "Types",
                    content: (
                        <div className={gridClass}>
                            <Input label="Number" type="number" placeholder="0" {...field("t1")} />
                            <Input label="Mobile" type="tel" icon={Phone} placeholder="Enter mobile" {...field("t2")} />
                            <Input label="Password" type="password" placeholder="Enter password" {...field("t3")} />
                            <Input label="Date" type="date" className="w-[150px]" {...field("t4")} />
                            <Input label="Time" type="time" className="w-[150px]" {...field("t5")} />
                            <Input label="Multi Line" multiline rows={2} placeholder="Enter text" {...field("t6")} />
                        </div>
                    ),
                },
                {
                    title: "Text Before & After",
                    content: (
                        <div className={gridClass}>
                            <Input label="Amount" prefixText="₹" placeholder="0.00" {...field("a1")} />
                            <Input label="Weight" suffixText="kg" placeholder="0" {...field("a2")} />
                            <Input label="Website" prefixText="https://" suffixText=".com" placeholder="name" {...field("a3")} />
                        </div>
                    ),
                },
                {
                    title: "States",
                    content: (
                        <div className={gridClass}>
                            <Input label="Error" error="Name is required" placeholder="Enter name" {...field("s1")} />
                            <Input label="Success" success="Name is available" placeholder="Enter name" {...field("s2")} />
                            <Input label="Hint" hint="Enter full name" placeholder="Enter name" {...field("s3")} />
                            <Input label="Disabled" disabled value="Disabled value" />
                            <Input label="Read Only" readOnly value="Read only value" />
                        </div>
                    ),
                },
                {
                    title: "Sizes",
                    content: (
                        <div className={gridClass}>
                            {sizeNames.map((size) => (
                                <Input key={size} inputSize={size} placeholder={`Size ${size}`} {...field(`size-${size}`)} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Autocomplete Input",
                    content: (
                        <div className={gridClass}>
                            <AutocompleteInput
                                label="City"
                                placeholder="Type city name"
                                suggestions={cities}
                                minLength={1}
                                value={city}
                                onChange={setCity}
                            />
                            <AutocompleteInput
                                label="With Icon"
                                required
                                icon={MapPin}
                                placeholder="Type 3 letters"
                                suggestions={cities}
                                value={city2}
                                onChange={setCity2}
                            />
                            <AutocompleteInput
                                label="Error"
                                error="City is required"
                                placeholder="Type city name"
                                suggestions={cities}
                                minLength={1}
                                value={city}
                                onChange={setCity}
                            />
                        </div>
                    ),
                },
            ]}
        />
    );
}

export function TextareaDemo() {
    const [notes, setNotes] = useState("");
    const common = {
        rows: 3,
        placeholder: "Enter notes",
        value: notes,
        onChange: (e: { target: { value: string } }) => setNotes(e.target.value),
    };

    return (
        <DemoList
            items={[
                { title: "Outline", content: <div className={gridClass}><Textarea label="Notes" required {...common} /></div> },
                { title: "Filled", content: <div className={gridClass}><Textarea appearance="filled" label="Notes" {...common} /></div> },
                { title: "Underline", content: <div className={gridClass}><Textarea appearance="underline" label="Notes" {...common} /></div> },
                { title: "With Icon", content: <div className={gridClass}><Textarea icon={Mail} label="Notes" {...common} /></div> },
                {
                    title: "Letter Count",
                    content: <div className={gridClass}><Textarea label="Notes" showCount maxLength={100} {...common} /></div>,
                },
                { title: "Fixed Size", content: <div className={gridClass}><Textarea label="Notes" resizable={false} {...common} /></div> },
                {
                    title: "States",
                    content: (
                        <div className={gridClass}>
                            <Textarea label="Error" error="Notes are required" {...common} />
                            <Textarea label="Success" success="Looks good" {...common} />
                            <Textarea label="Hint" hint="Maximum 100 letters" {...common} />
                            <Textarea label="Disabled" rows={3} disabled value="Disabled value" />
                            <Textarea label="Read Only" rows={3} readOnly value="Read only value" />
                        </div>
                    ),
                },
            ]}
        />
    );
}

const iconOptions = [
    { label: "Home", value: "home", icon: User },
    { label: "Office", value: "office", icon: MapPin, description: "Working hours only" },
];

// Mock API from vite.config.ts (dev only). Full URL so it is not sent to VITE_API_URL.
// For the real backend, change this to the backend path, e.g. "/select-options".
const SELECT_OPTIONS_URL = `${window.location.origin}/mock-api/select-options`;
const apiSelectKeys = { asyncUrl: SELECT_OPTIONS_URL, valueKey: "id", labelKey: "name", descriptionKey: "description" };
// Big limit so the API sends every item: the whole list shows and no "Search for more options..." hint
const ALL_ITEMS = 1000;

export function SelectDemo() {
    const [city, setCity] = useState("");
    const [place, setPlace] = useState("home");
    const [many, setMany] = useState<string[]>(["Rajkot", "Surat"]);
    const [multi, setMulti] = useState<(number | string)[]>(["Rajkot"]);
    const [apiValue, setApiValue] = useState<number | "">("");
    const [apiData, setApiData] = useState<unknown>(null);
    const [apiMany, setApiMany] = useState<number[]>([]);
    const [moreValue, setMoreValue] = useState<number | "">("");
    const [moreMany, setMoreMany] = useState<number[]>([]);
    const [charsValue, setCharsValue] = useState<number | "">("");
    const [charsMany, setCharsMany] = useState<number[]>([]);
    const common = { options: cities, value: city, onChange: setCity };

    return (
        <DemoList
            items={[
                {
                    title: "Select",
                    content: (
                        <div className={gridClass}>
                            <Select label="Search Select" {...common} />
                            <Select label="Without Search" searchable={false} {...common} />
                            <Select label="Clearable" icon={MapPin} clearable required {...common} />
                        </div>
                    ),
                },
                {
                    title: "Select Options",
                    content: (
                        <div className={gridClass}>
                            <Select label="Icon & Description" options={iconOptions} value={place} onChange={setPlace} />
                            <Select label="Without Option Icon" showOptionIcon={false} {...common} />
                        </div>
                    ),
                },
                {
                    title: "Select Many",
                    content: (
                        <div className={gridClass}>
                            <Select label="One Line" isMulti options={cities} value={many} onChange={setMany} />
                            <Select label="Multi Line" isMulti multiLine options={cities} value={many} onChange={setMany} />
                        </div>
                    ),
                },
                {
                    title: "Select From API",
                    content: (
                        <div className={`${gridClass} items-start`}>
                            <div className="flex flex-col gap-2">
                                <Select
                                    label="Product"
                                    placeholder="Select product"
                                    clearable
                                    {...apiSelectKeys}
                                    limit={ALL_ITEMS}
                                    value={apiValue}
                                    onChange={(val, option) => {
                                        setApiValue(val ?? "");
                                        setApiData(option?.data ?? null);
                                    }}
                                />
                                {apiData != null && (
                                    <pre className="rounded border border-line bg-surface-subtle p-2 text-[length:var(--font-size-xs)] text-ink">
                                        {JSON.stringify(apiData, null, 2)}
                                    </pre>
                                )}
                            </div>
                            <Select
                                label="Products (Many)"
                                placeholder="Select products"
                                isMulti
                                {...apiSelectKeys}
                                limit={ALL_ITEMS}
                                value={apiMany}
                                onChange={setApiMany}
                            />
                        </div>
                    ),
                },
                {
                    // searchAfterChars: full list shows on open, search filter starts only after 3 characters
                    title: "Select From API - Search After 3 Characters",
                    content: (
                        <div className={`${gridClass} items-start`}>
                            <Select
                                label="Product"
                                placeholder="Select product"
                                clearable
                                searchAfterChars={3}
                                {...apiSelectKeys}
                                limit={ALL_ITEMS}
                                value={charsValue}
                                onChange={(val) => setCharsValue(val ?? "")}
                            />
                            <Select
                                label="Products (Many)"
                                placeholder="Select products"
                                isMulti
                                searchAfterChars={3}
                                {...apiSelectKeys}
                                limit={ALL_ITEMS}
                                value={charsMany}
                                onChange={setCharsMany}
                            />
                        </div>
                    ),
                },
                {
                    // loadMore: only 20 show, "Search for more" text at the bottom when there are more than 20 results
                    title: "Select From API - Search For More",
                    content: (
                        <div className={`${gridClass} items-start`}>
                            <Select
                                label="Product"
                                placeholder="Select product"
                                clearable
                                loadMore
                                {...apiSelectKeys}
                                value={moreValue}
                                onChange={(val) => setMoreValue(val ?? "")}
                            />
                            <Select
                                label="Products (Many)"
                                placeholder="Select products"
                                isMulti
                                loadMore
                                {...apiSelectKeys}
                                value={moreMany}
                                onChange={setMoreMany}
                            />
                        </div>
                    ),
                },
                {
                    title: "Select States",
                    content: (
                        <div className={gridClass}>
                            <Select label="Error" error="City is required" {...common} />
                            <Select label="Disabled" disabled {...common} />
                        </div>
                    ),
                },
                {
                    title: "Select Sizes",
                    content: (
                        <div className={`${gridClass} items-start`}>
                            {sizeNames.map((size) => (
                                <Select key={size} size={size} placeholder={`Size ${size}`} {...common} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Multi Select",
                    content: (
                        <div className={gridClass}>
                            <MultiSelect label="Cities" required options={cityOptions} value={multi} onChange={setMulti} />
                            <MultiSelect label="With Icon" icon={MapPin} options={cityOptions} value={multi} onChange={setMulti} />
                            <MultiSelect label="Add Custom" allowCustom options={cityOptions} value={multi} onChange={setMulti} />
                            <MultiSelect label="Disabled" disabled options={cityOptions} value={multi} onChange={setMulti} />
                        </div>
                    ),
                },
            ]}
        />
    );
}

export function CheckboxDemo() {
    const [checked, setChecked] = useState(true);
    const common = { checked, onChange: setChecked };
    const fruits = ["Apple", "Mango", "Banana"];
    const [picked, setPicked] = useState<string[]>(["Apple"]);
    const allPicked = picked.length === fruits.length;
    const somePicked = picked.length > 0 && !allPicked;

    return (
        <DemoList
            items={[
                {
                    title: "Colors",
                    content: (
                        <div className="flex flex-wrap gap-5">
                            {colorNames.map(({ color, label }) => (
                                <Checkbox key={color} color={color} label={label} {...common} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Round",
                    content: (
                        <div className="flex flex-wrap gap-5">
                            {colorNames.map(({ color, label }) => (
                                <Checkbox key={color} round color={color} label={label} {...common} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Sizes",
                    content: (
                        <div className="flex flex-wrap items-center gap-5">
                            {sizeNames.map((size) => (
                                <Checkbox key={size} boxSize={size} label={`Size ${size}`} {...common} />
                            ))}
                        </div>
                    ),
                },
                { title: "Some Selected", content: <Checkbox indeterminate label="Some Selected" {...common} /> },
                {
                    title: "Indeterminate",
                    content: (
                        <div className="flex flex-col gap-2">
                            <Checkbox
                                label="Select All"
                                checked={allPicked}
                                indeterminate={somePicked}
                                onChange={(on) => setPicked(on ? fruits : [])}
                            />
                            <div className="flex flex-col gap-2 pl-6">
                                {fruits.map((fruit) => (
                                    <Checkbox
                                        key={fruit}
                                        label={fruit}
                                        checked={picked.includes(fruit)}
                                        onChange={(on) => setPicked((prev) => (on ? [...prev, fruit] : prev.filter((f) => f !== fruit)))}
                                    />
                                ))}
                            </div>
                        </div>
                    ),
                },
                {
                    title: "With Description",
                    content: <Checkbox label="Send Message" description="Customer gets a message" {...common} />,
                },
                { title: "Without Label", content: <Checkbox className="w-fit" {...common} /> },
                {
                    title: "Disabled",
                    content: (
                        <div className="flex flex-wrap gap-5">
                            <Checkbox label="Off" checked={false} onChange={() => {}} disabled />
                            <Checkbox label="On" checked onChange={() => {}} disabled />
                        </div>
                    ),
                },
            ]}
        />
    );
}

export function SwitchDemo() {
    const [isOn, setIsOn] = useState(true);
    const common = { checked: isOn, onChange: setIsOn };

    return (
        <DemoList
            items={[
                {
                    title: "Colors",
                    content: (
                        <div className="flex flex-wrap gap-5">
                            {colorNames.map(({ color, label }) => (
                                <Switch key={color} color={color} label={label} {...common} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Sizes",
                    content: (
                        <div className="flex flex-wrap items-center gap-5">
                            {sizeNames.map((size) => (
                                <Switch key={size} size={size} label={`Size ${size}`} {...common} />
                            ))}
                        </div>
                    ),
                },
                { title: "Label Left", content: <Switch label={isOn ? "Active" : "Inactive"} labelPosition="left" {...common} /> },
                { title: "With Description", content: <Switch label="Active" description="Customer can login" {...common} /> },
                { title: "Without Label", content: <div className="w-fit"><Switch {...common} /></div> },
                {
                    title: "Disabled",
                    content: (
                        <div className="flex flex-wrap gap-5">
                            <Switch label="Off" checked={false} onChange={() => {}} disabled />
                            <Switch label="On" checked onChange={() => {}} disabled />
                        </div>
                    ),
                },
            ]}
        />
    );
}

const periods = [
    { label: "Day", value: "day" },
    { label: "Week", value: "week" },
    { label: "Month", value: "month" },
];

const iconPeriods = [
    { label: "List", value: "day", icon: List },
    { label: "Calendar", value: "week", icon: Calendar },
    { label: "Time", value: "month", icon: Clock },
];

export function SegmentedControlDemo() {
    const [period, setPeriod] = useState("day");
    const common = { options: periods, value: period, onChange: setPeriod };

    return (
        <DemoList
            items={[
                {
                    title: "With Label",
                    content: <SegmentedControl<string> label="Period" required className="max-w-[300px]" {...common} />,
                },
                {
                    title: "With Icon",
                    content: <SegmentedControl<string> className="max-w-[360px]" {...common} options={iconPeriods} />,
                },
                {
                    title: "Colors",
                    content: (
                        <div className={gridClass}>
                            {colorNames.map(({ color }) => (
                                <SegmentedControl<string> key={color} color={color} {...common} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Soft",
                    content: (
                        <div className={gridClass}>
                            {colorNames.map(({ color }) => (
                                <SegmentedControl<string> key={color} color={color} appearance="soft" {...common} />
                            ))}
                        </div>
                    ),
                },
                { title: "Rounded", content: <SegmentedControl<string> pill className="max-w-[300px]" {...common} /> },
                {
                    title: "Sizes",
                    content: (
                        <div className={gridClass}>
                            {sizeNames.map((size) => (
                                <SegmentedControl<string> key={size} size={size} {...common} />
                            ))}
                        </div>
                    ),
                },
                { title: "Disabled", content: <SegmentedControl<string> disabled className="max-w-[300px]" {...common} /> },
            ]}
        />
    );
}

const starColors = ["yellow", "red", "green", "blue"] as const;

export function StarRatingDemo() {
    const [rating, setRating] = useState(3);
    const [halfRating, setHalfRating] = useState(3.5);
    const [smileyRating, setSmileyRating] = useState(4);

    return (
        <DemoList
            items={[
                { title: "With Label", content: <StarRating label="Rating" required value={rating} onChange={setRating} /> },
                {
                    title: "Half Star",
                    content: <StarRating allowHalf showValue value={halfRating} onChange={setHalfRating} />,
                },
                {
                    title: "With Rating Label",
                    content: <StarRating showLabel showValue value={rating} onChange={setRating} />,
                },
                {
                    title: "Half Star With Label",
                    content: <StarRating allowHalf showLabel showValue value={halfRating} onChange={setHalfRating} />,
                },
                {
                    title: "Smiley Rating",
                    content: <StarRating variant="smiley" showLabel size={24} value={smileyRating} onChange={setSmileyRating} />,
                },
                {
                    title: "Colors",
                    content: (
                        <div className="flex flex-wrap gap-6">
                            {starColors.map((color) => (
                                <StarRating key={color} color={color} value={rating} onChange={setRating} />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Sizes",
                    content: (
                        <div className={rowClass}>
                            {[14, 22].map((size) => (
                                <StarRating key={size} size={size} value={rating} onChange={setRating} />
                            ))}
                        </div>
                    ),
                },
                { title: "With Value", content: <StarRating showValue value={rating} onChange={setRating} /> },
                { title: "10 Stars", content: <StarRating max={10} showValue value={rating} onChange={setRating} /> },
                { title: "Read Only", content: <StarRating value={4} /> },
            ]}
        />
    );
}
