import { useState } from "react";
import { Bell, Wifi } from "lucide-react";
import { Alert, type AlertAppearance } from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import type { ColorName } from "../../utils/colors";
import { DemoList } from "./DemoList";

const colors: { variant: ColorName; label: string; message: string }[] = [
    { variant: "primary", label: "Primary", message: "Your profile was updated." },
    { variant: "secondary", label: "Secondary", message: "No changes since last save." },
    { variant: "success", label: "Success", message: "Saved successfully." },
    { variant: "warning", label: "Warning", message: "Stock is low for 3 items." },
    { variant: "danger", label: "Danger", message: "Could not save the record." },
    { variant: "info", label: "Info", message: "A new update is available." },
    { variant: "dark", label: "Dark", message: "You are in read only mode." },
];

const listClass = "flex max-w-xl flex-col gap-2";

// One alert per color with the given look
const colorList = (appearance: AlertAppearance) => (
    <div className={listClass}>
        {colors.map(({ variant, label, message }) => (
            <Alert key={variant} variant={variant} appearance={appearance}>
                <span className="font-semibold">{label}:</span> {message}
            </Alert>
        ))}
    </div>
);

export function AlertDemo() {
    // Brings back the closed alerts
    const [resetKey, setResetKey] = useState(0);

    return (
        <DemoList
            items={[
                { title: "Soft", content: colorList("soft") },
                { title: "Solid", content: colorList("solid") },
                { title: "Outline", content: colorList("outline") },
                { title: "Color Line", content: colorList("accent") },
                {
                    title: "With Title",
                    content: (
                        <div className={listClass}>
                            <Alert variant="success" title="Order placed">
                                Order #1024 was placed and will be delivered in 2 days.
                            </Alert>
                            <Alert variant="danger" title="Payment failed">
                                The card was declined. Try another payment method.
                            </Alert>
                            <Alert variant="warning" appearance="accent" title="Subscription ending">
                                Your plan ends in 5 days. Renew to keep using all features.
                            </Alert>
                        </div>
                    ),
                },
                {
                    title: "Only Title",
                    content: (
                        <div className={listClass}>
                            <Alert variant="info" title="Data is syncing in the background" />
                        </div>
                    ),
                },
                {
                    title: "With List",
                    content: (
                        <div className={listClass}>
                            <Alert variant="danger" title="Please fix these errors">
                                <ul className="list-disc pl-4">
                                    <li>Customer name is required</li>
                                    <li>Mobile number must be 10 digits</li>
                                    <li>GST number is not valid</li>
                                </ul>
                            </Alert>
                        </div>
                    ),
                },
                {
                    title: "With Buttons",
                    content: (
                        <div className={listClass}>
                            <Alert
                                variant="warning"
                                title="Unsaved changes"
                                actions={
                                    <>
                                        <Button size="sm">Save</Button>
                                        <Button size="sm" variant="secondary">
                                            Discard
                                        </Button>
                                    </>
                                }
                            >
                                You have changes that are not saved yet.
                            </Alert>
                            <Alert
                                variant="danger"
                                appearance="accent"
                                title="Connection lost"
                                icon={Wifi}
                                actions={
                                    <Button size="sm" variant="danger" appearance="outline">
                                        Try Again
                                    </Button>
                                }
                            >
                                Check the internet connection.
                            </Alert>
                        </div>
                    ),
                },
                {
                    title: "With Close Button",
                    content: (
                        <div className={listClass} key={resetKey}>
                            <Alert variant="info" closable>
                                Close this alert with the cross icon.
                            </Alert>
                            <Alert variant="success" appearance="solid" title="Saved" closable>
                                The record was saved.
                            </Alert>
                            <Alert variant="warning" appearance="outline" closable>
                                Stock is low for 3 items.
                            </Alert>
                            <div>
                                <Button size="sm" variant="secondary" onClick={() => setResetKey((key) => key + 1)}>
                                    Show Again
                                </Button>
                            </div>
                        </div>
                    ),
                },
                {
                    title: "Custom Icon",
                    content: (
                        <div className={listClass}>
                            <Alert variant="primary" icon={Bell} title="3 new notifications">
                                You have 3 unread messages.
                            </Alert>
                        </div>
                    ),
                },
                {
                    title: "Without Icon",
                    content: (
                        <div className={listClass}>
                            <Alert variant="info" icon={false}>
                                This alert has no icon.
                            </Alert>
                            <Alert variant="danger" appearance="solid" icon={false}>
                                This alert has no icon.
                            </Alert>
                        </div>
                    ),
                },
                {
                    title: "Small",
                    content: (
                        <div className={listClass}>
                            <Alert variant="success" size="sm">
                                Saved successfully.
                            </Alert>
                            <Alert variant="warning" size="sm" closable>
                                Stock is low.
                            </Alert>
                            <Alert variant="danger" appearance="solid" size="sm">
                                Could not save.
                            </Alert>
                        </div>
                    ),
                },
                {
                    title: "Banner (Full Width)",
                    content: (
                        <div className="flex flex-col gap-2">
                            <Alert variant="primary" appearance="solid" banner closable>
                                New version is available. Refresh the page to update.
                            </Alert>
                            <Alert variant="warning" banner>
                                Scheduled maintenance tonight from 11 PM to 12 AM.
                            </Alert>
                        </div>
                    ),
                },
            ]}
        />
    );
}
