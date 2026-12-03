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
    danger: "bg-[#fdeeee] text-[#c5202b]",
    warning: "bg-[#fdf6e3] text-[#8a5e00]",
    primary: "bg-[#e8f1fb] text-[#155fb5]",
};

const AccessDenied: React.FC<AccessDeniedProps> = ({
    title = "Access Denied",
    description = "You do not have the necessary permissions to access this page. Please contact your administrator if you believe this is an error.",
    variant = "danger",
    showBack = true,
}) => {
    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#f6f9fb]">
            <div className={`w-16 h-16 ${iconColors[variant]} rounded-full flex items-center justify-center mb-6`}>
                <ShieldAlert size={32} />
            </div>
            <h1 className="text-[20px] font-semibold text-[#1f2d3d] mb-2">{title}</h1>
            <p className="text-[13px] text-[#5c6f82] max-w-md mx-auto mb-8">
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

