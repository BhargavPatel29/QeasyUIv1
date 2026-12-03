/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                brand: "var(--brand-primary)",
                "brand-secondary": "var(--brand-secondary)",
            },
            boxShadow: {
                sm: "0 1px 2px 0 rgb(0 0 0 / 0.03), 0 1px 3px 0 rgb(0 0 0 / 0.05)",
            },
        },
    },
    plugins: [],
};
