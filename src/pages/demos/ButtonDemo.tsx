import type { ComponentProps } from "react";
import { Pencil, Plus } from "lucide-react";
import Button from "../../components/ui/Button";
import FloatingButton from "../../components/ui/FloatingButton";
import IconButton from "../../components/ui/IconButton";
import OutlineButton from "../../components/ui/OutlineButton";
import { colorNames, rowClass, sizeNames } from "./data";
import { DemoList } from "./DemoList";

const buttonColors = [...colorNames, { color: "light", label: "Light" }] as const;

const buttonSizes = ["xs", "sm", "md", "lg", "xl"] as const;

// The same props on a button of every color
const colorRow = (props: ComponentProps<typeof Button>) => (
    <div className={rowClass}>
        {buttonColors.map(({ color, label }) => (
            <Button key={color} variant={color} {...props}>
                {props.size === "icon" ? null : label}
            </Button>
        ))}
    </div>
);

const iconRow = (props: Partial<ComponentProps<typeof IconButton>>) => (
    <div className={rowClass}>
        {colorNames.map(({ color, label }) => (
            <IconButton key={color} icon={Pencil} variant={color} title={label} {...props} />
        ))}
    </div>
);

const outlineRow = (props: ComponentProps<typeof OutlineButton>) => (
    <div className={rowClass}>
        {colorNames.map(({ color, label }) => (
            <OutlineButton key={color} variant={color} fullWidth={false} {...props}>
                {label}
            </OutlineButton>
        ))}
    </div>
);

const floatingRow = (withText: boolean) => (
    <div className="flex flex-wrap gap-2">
        {colorNames.map(({ color, label }) => (
            <FloatingButton
                key={color}
                variant={color}
                title={label}
                text={withText ? label : ""}
                className="static!"
            />
        ))}
    </div>
);

export function ButtonDemo() {
    return (
        <DemoList
            items={[
                { title: "Solid", content: colorRow({}) },
                { title: "Gradient", content: colorRow({ appearance: "gradient" }) },
                { title: "Soft", content: colorRow({ appearance: "soft" }) },
                { title: "Outline", content: colorRow({ appearance: "outline" }) },
                { title: "Dashed", content: colorRow({ appearance: "dashed" }) },
                { title: "Text", content: colorRow({ appearance: "text" }) },
                {
                    title: "Ghost & Link",
                    content: (
                        <div className={rowClass}>
                            <Button variant="ghost">Ghost</Button>
                            <Button variant="link">Link</Button>
                        </div>
                    ),
                },
                { title: "Rounded Solid", content: colorRow({ pill: true }) },
                { title: "Rounded Soft", content: colorRow({ pill: true, appearance: "soft" }) },
                { title: "Rounded Outline", content: colorRow({ pill: true, appearance: "outline" }) },
                { title: "Icon Left", content: colorRow({ icon: Plus }) },
                { title: "Icon Right", content: colorRow({ icon: Plus, iconPosition: "right" }) },
                { title: "Rounded Icon Left", content: colorRow({ icon: Plus, pill: true }) },
                { title: "Rounded Icon Right", content: colorRow({ icon: Plus, iconPosition: "right", pill: true }) },
                { title: "Icon Only", content: colorRow({ icon: Plus, size: "icon" }) },
                { title: "Icon Only Outline", content: colorRow({ icon: Plus, size: "icon", appearance: "outline" }) },
                { title: "Icon Only Round", content: colorRow({ icon: Plus, size: "icon", pill: true }) },
                {
                    title: "Sizes",
                    content: (
                        <div className={rowClass}>
                            {buttonSizes.map((size) => (
                                <Button key={size} size={size}>
                                    Size {size}
                                </Button>
                            ))}
                        </div>
                    ),
                },
                { title: "Loading", content: colorRow({ loading: true }) },
                { title: "Disabled", content: colorRow({ disabled: true }) },
                {
                    title: "Full Width",
                    content: (
                        <div className="max-w-[456px]">
                            <Button fullWidth>Full Width</Button>
                        </div>
                    ),
                },
                { title: "Icon Button Soft", content: iconRow({}) },
                { title: "Icon Button Solid", content: iconRow({ appearance: "solid" }) },
                { title: "Icon Button Outline", content: iconRow({ appearance: "outline" }) },
                { title: "Icon Button Text", content: iconRow({ appearance: "text" }) },
                { title: "Icon Button Round", content: iconRow({ pill: true }) },
                {
                    title: "Icon Button Sizes",
                    content: (
                        <div className={rowClass}>
                            {sizeNames.map((size) => (
                                <IconButton key={size} icon={Pencil} variant="primary" size={size} title={`Size ${size}`} />
                            ))}
                        </div>
                    ),
                },
                { title: "Icon Button Loading", content: iconRow({ loading: true }) },
                { title: "Icon Button Disabled", content: iconRow({ disabled: true }) },
                {
                    title: "Outline Button",
                    content: (
                        <div className={rowClass}>
                            <OutlineButton icon={Plus} fullWidth={false}>
                                Add Item
                            </OutlineButton>
                            <OutlineButton fullWidth={false}>Outline</OutlineButton>
                        </div>
                    ),
                },
                { title: "Outline Button Colors", content: outlineRow({}) },
                { title: "Outline Button Dashed", content: outlineRow({ dashed: true, icon: Plus }) },
                { title: "Outline Button Round", content: outlineRow({ pill: true }) },
                {
                    title: "Outline Button Sizes",
                    content: (
                        <div className={rowClass}>
                            {sizeNames.map((size) => (
                                <OutlineButton key={size} size={size} variant="primary" fullWidth={false}>
                                    Size {size}
                                </OutlineButton>
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Outline Button Full Width",
                    content: (
                        <div className="max-w-[456px]">
                            <OutlineButton icon={Plus}>Add Item</OutlineButton>
                        </div>
                    ),
                },
                { title: "Floating Button", content: floatingRow(false) },
                { title: "Floating Button With Text", content: floatingRow(true) },
                {
                    title: "Floating Button In Corner",
                    content: (
                        <div className="relative h-28 max-w-[456px] rounded border border-[#c3cfda] bg-[#f6f9fb]">
                            <FloatingButton text="Add New" />
                        </div>
                    ),
                },
            ]}
        />
    );
}
