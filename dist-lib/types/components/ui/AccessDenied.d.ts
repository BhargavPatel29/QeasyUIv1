import React from "react";
interface AccessDeniedProps {
    title?: string;
    description?: string;
    variant?: "danger" | "warning" | "primary";
    showBack?: boolean;
}
declare const AccessDenied: React.FC<AccessDeniedProps>;
export default AccessDenied;
