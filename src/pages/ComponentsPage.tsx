import { useState } from "react";
import { cn } from "../utils/cn";
import { ButtonDemo } from "./demos/ButtonDemo";
import { DataTableDemo, DateDemo, MenuDemo } from "./demos/DataDemos";
import {
    AccessDeniedDemo,
    BadgeDemo,
    GridDecorationDemo,
    ListItemDemo,
    SkeletonDemo,
    StatCardDemo,
    TabsDemo,
} from "./demos/DisplayDemos";
import {
    CheckboxDemo,
    InputDemo,
    SegmentedControlDemo,
    SelectDemo,
    StarRatingDemo,
    SwitchDemo,
    TextareaDemo,
} from "./demos/FieldDemos";
import { BottomSheetDemo, ModalDemo, TooltipDemo } from "./demos/OverlayDemos";
import { DetailModalDemo } from "./demos/DetailModalDemo";
import { FileUploadDemo } from "./demos/FileUploadDemo";
import { AccordionDemo, BreadcrumbsDemo, PaginationDemo, ProgressDemo, SpinnerDemo } from "./demos/MoreDemos";
import { ToastDemo } from "./demos/ToastDemo";
import { AlertDemo } from "./demos/AlertDemo";
import { TypographyDemo } from "./demos/TypographyDemo";

const menu = [
    { title: "Button", Demo: ButtonDemo },
    { title: "Input", Demo: InputDemo },
    { title: "Textarea", Demo: TextareaDemo },
    { title: "Select", Demo: SelectDemo },
    { title: "File Upload", Demo: FileUploadDemo },
    { title: "Checkbox", Demo: CheckboxDemo },
    { title: "Switch", Demo: SwitchDemo },
    { title: "Segmented Control", Demo: SegmentedControlDemo },
    { title: "Star Rating", Demo: StarRatingDemo },
    { title: "Date", Demo: DateDemo },
    { title: "Data Table", Demo: DataTableDemo },
    { title: "Menu", Demo: MenuDemo },
    { title: "Modal", Demo: ModalDemo },
    { title: "Detail Modal", Demo: DetailModalDemo },
    { title: "Offcanvas", Demo: BottomSheetDemo },
    { title: "Accordion", Demo: AccordionDemo },
    { title: "Pagination", Demo: PaginationDemo },
    { title: "Breadcrumbs", Demo: BreadcrumbsDemo },
    { title: "Progress", Demo: ProgressDemo },
    { title: "Spinner", Demo: SpinnerDemo },
    { title: "Tabs", Demo: TabsDemo },
    { title: "Tooltip", Demo: TooltipDemo },
    { title: "Toast", Demo: ToastDemo },
    { title: "Alert", Demo: AlertDemo },
    { title: "Typography", Demo: TypographyDemo },
    { title: "Badge", Demo: BadgeDemo },
    { title: "Stat Card", Demo: StatCardDemo },
    { title: "List Item", Demo: ListItemDemo },
    { title: "Skeleton", Demo: SkeletonDemo },
    { title: "Grid Decoration", Demo: GridDecorationDemo },
    { title: "Access Denied", Demo: AccessDeniedDemo },
];

export function ComponentsPage() {
    const [activeTitle, setActiveTitle] = useState(menu[0].title);

    return (
        <div className="flex h-screen flex-col overflow-hidden bg-white md:flex-row">
            <nav className="flex shrink-0 gap-1 overflow-x-auto border-b border-line p-2 md:w-[220px] md:flex-col md:gap-0 md:overflow-x-hidden md:overflow-y-auto md:border-r md:border-b-0 md:px-0">
                {menu.map(({ title }) => (
                    <button
                        key={title}
                        type="button"
                        onClick={() => setActiveTitle(title)}
                        className={cn(
                            "shrink-0 cursor-pointer rounded px-3 py-1.5 text-left text-[length:var(--font-size-base)] whitespace-nowrap transition-colors md:rounded-none md:border-l-4 md:px-4",
                            activeTitle === title
                                ? "border-primary bg-primary-soft font-semibold text-primary"
                                : "border-transparent text-ink-muted hover:bg-surface-subtle hover:text-ink"
                        )}
                    >
                        {title}
                    </button>
                ))}
            </nav>

            {/* The others stay hidden, not removed, so typed and selected values are kept */}
            {menu.map(({ title, Demo }) => (
                <main
                    key={title}
                    className={cn("min-h-0 min-w-0 flex-1 overflow-y-auto p-4", activeTitle !== title && "hidden")}
                >
                    <Demo />
                </main>
            ))}
        </div>
    );
}

export default ComponentsPage;
