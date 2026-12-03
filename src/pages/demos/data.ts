// Sample data and shared values of the demos
export const cities = ["Ahmedabad", "Rajkot", "Surat", "Vadodara"];

export const cityOptions = cities.map((city) => ({ id: city, label: city }));

export const colorNames = [
    { color: "primary", label: "Primary" },
    { color: "secondary", label: "Secondary" },
    { color: "success", label: "Success" },
    { color: "warning", label: "Warning" },
    { color: "danger", label: "Danger" },
    { color: "info", label: "Info" },
    { color: "dark", label: "Dark" },
] as const;

export const sizeNames = ["sm", "md", "lg"] as const;

export const rowClass = "flex flex-wrap items-center gap-2";

export const gridClass = "grid gap-4 md:grid-cols-3";
