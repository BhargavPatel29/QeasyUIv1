import React from "react";
import { ShieldAlert } from "lucide-react";
import Button from "./Button";

interface AccessDeniedProps {
    title?: string;
    description?: string;
    variant?: "danger" | "warning" | "primary";
    showBack?: boolean;
}

const iconColors = {
    danger: "bg-danger-soft text-danger",
    warning: "bg-warning-soft text-warning-text",
    primary: "bg-primary-soft text-primary",
};

const AccessDenied: React.FC<AccessDeniedProps> = ({
    title = "Access Denied",
    description = "You do not have the necessary permissions to access this page. Please contact your administrator if you believe this is an error.",
    variant = "danger",
    showBack = true,
}) => {
    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-surface-subtle">
            <div className={`w-16 h-16 ${iconColors[variant]} rounded-full flex items-center justify-center mb-6`}>
                <ShieldAlert size={32} />
            </div>
            <h1 className="text-[length:var(--font-size-title)] font-semibold text-ink mb-2">{title}</h1>
            <p className="text-[length:var(--font-size-base)] text-ink-muted max-w-md mx-auto mb-8">
                {description}
            </p>
            {showBack && (
                <Button variant="secondary" onClick={() => window.history.back()}>
                    Go Back
                </Button>
            )}
        </div>
    );
};

export default AccessDenied;

