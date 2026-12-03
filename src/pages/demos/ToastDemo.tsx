import type { ToastPosition } from "react-hot-toast";
import Button from "../../components/ui/Button";
import type { ToastAppearance, ToastType } from "../../components/ui/Toaster";
import { dismissAllToasts, showPromiseToast, showToast } from "../../utils/toast";
import { rowClass } from "./data";
import { DemoList } from "./DemoList";

const types: { type: ToastType; label: string; variant: "secondary" | "success" | "danger" | "warning" | "info" | "primary" }[] = [
    { type: "default", label: "Default", variant: "secondary" },
    { type: "success", label: "Success", variant: "success" },
    { type: "error", label: "Error", variant: "danger" },
    { type: "warning", label: "Warning", variant: "warning" },
    { type: "info", label: "Info", variant: "info" },
    { type: "loading", label: "Loading", variant: "primary" },
];

const messages: Record<ToastType, string> = {
    default: "Record updated",
    success: "Saved successfully",
    error: "Something went wrong",
    warning: "Stock is low",
    info: "New update available",
    loading: "Saving...",
};

const positions: ToastPosition[] = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"];

// One button per toast type with the given options
const typeRow = (appearance: ToastAppearance, withText = false, time?: string) => (
    <div className={rowClass}>
        {types.map(({ type, label, variant }) => (
            <Button
                key={type}
                variant={variant}
                appearance={appearance === "solid" || appearance === "dark" || appearance === "header" ? "solid" : "soft"}
                onClick={() =>
                    showToast(messages[type], {
                        type,
                        appearance,
                        time,
                        description: withText ? "This is the detail of the message." : undefined,
                        duration: type === "loading" ? 3000 : undefined,
                    })
                }
            >
                {label}
            </Button>
        ))}
    </div>
);

const wait = (ms: number, fail = false) =>
    new Promise<void>((resolve, reject) => setTimeout(() => (fail ? reject(new Error("Failed")) : resolve()), ms));

export function ToastDemo() {
    return (
        <DemoList
            items={[
                { title: "Light", content: typeRow("light") },
                { title: "Soft", content: typeRow("soft") },
                { title: "Solid", content: typeRow("solid") },
                { title: "Color Line", content: typeRow("accent") },
                { title: "Dark", content: typeRow("dark") },
                { title: "Header", content: typeRow("header", true, "Just now") },
                { title: "Header Without Message", content: typeRow("header", false, "11 mins ago") },
                { title: "With Description", content: typeRow("light", true) },
                {
                    title: "With Button",
                    content: (
                        <div className={rowClass}>
                            <Button
                                variant="secondary"
                                onClick={() =>
                                    showToast("Record deleted", {
                                        type: "success",
                                        action: { label: "Undo", onClick: () => showToast("Record restored", { type: "info" }) },
                                        duration: 6000,
                                    })
                                }
                            >
                                Undo Button
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() =>
                                    showToast("Could not save", {
                                        type: "error",
                                        description: "Check the internet connection.",
                                        action: { label: "Try Again", onClick: () => showToast("Saved successfully", { type: "success" }) },
                                    })
                                }
                            >
                                Try Again Button
                            </Button>
                        </div>
                    ),
                },
                {
                    title: "Loading Then Result",
                    content: (
                        <div className={rowClass}>
                            <Button
                                variant="secondary"
                                onClick={() =>
                                    showPromiseToast(wait(1500), { loading: "Saving...", success: "Saved successfully", error: "Could not save" })
                                }
                            >
                                Saves
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() =>
                                    showPromiseToast(wait(1500, true), {
                                        loading: "Saving...",
                                        success: "Saved successfully",
                                        error: "Could not save",
                                    }).catch(() => {})
                                }
                            >
                                Fails
                            </Button>
                        </div>
                    ),
                },
                {
                    title: "Positions",
                    content: (
                        <div className={rowClass}>
                            {positions.map((position) => (
                                <Button
                                    key={position}
                                    variant="secondary"
                                    className="capitalize"
                                    onClick={() => showToast(`Shown at ${position.replace("-", " ")}`, { type: "info", position })}
                                >
                                    {position.replace("-", " ")}
                                </Button>
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Time",
                    content: (
                        <div className={rowClass}>
                            <Button variant="secondary" onClick={() => showToast("Closes in 1 second", { duration: 1000 })}>
                                1 Second
                            </Button>
                            <Button variant="secondary" onClick={() => showToast("Closes in 8 seconds", { duration: 8000 })}>
                                8 Seconds
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => showToast("Stays until closed", { type: "warning", duration: Infinity })}
                            >
                                Until Closed
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => showToast("Without close button", { closable: false, type: "info" })}
                            >
                                Without Close
                            </Button>
                        </div>
                    ),
                },
                {
                    title: "Close All",
                    content: (
                        <Button variant="danger" appearance="outline" onClick={dismissAllToasts}>
                            Close All Toasts
                        </Button>
                    ),
                },
            ]}
        />
    );
}
