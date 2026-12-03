// Color classes shared by the components that have color variants
export type ColorName = "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "dark";

export const solidColors: Record<ColorName, string> = {
    primary: "bg-[#155fb5] text-white border-[#155fb5]",
    secondary: "bg-[#5c6f82] text-white border-[#5c6f82]",
    success: "bg-[#18803a] text-white border-[#18803a]",
    warning: "bg-[#f5c518] text-[#3d2f00] border-[#f5c518]",
    danger: "bg-[#c5202b] text-white border-[#c5202b]",
    info: "bg-[#0e7490] text-white border-[#0e7490]",
    dark: "bg-[#1f2d3d] text-white border-[#1f2d3d]",
};

export const softColors: Record<ColorName, string> = {
    primary: "bg-[#e8f1fb] text-[#155fb5] border-[#b9d3f0]",
    secondary: "bg-[#eef3f8] text-[#516375] border-[#c3cfda]",
    success: "bg-[#e7f6ec] text-[#17753a] border-[#b9dfc5]",
    warning: "bg-[#fdf6e3] text-[#8a5e00] border-[#ecd9a8]",
    danger: "bg-[#fdeeee] text-[#b51d27] border-[#f0c4c7]",
    info: "bg-[#e3f5f9] text-[#0e7490] border-[#b5e0ea]",
    dark: "bg-[#e4e8ec] text-[#1f2d3d] border-[#c3cbd3]",
};

export const outlineColors: Record<ColorName, string> = {
    primary: "bg-white text-[#155fb5] border-[#155fb5]",
    secondary: "bg-white text-[#5c6f82] border-[#5c6f82]",
    success: "bg-white text-[#17753a] border-[#18803a]",
    warning: "bg-white text-[#8a5e00] border-[#d9a906]",
    danger: "bg-white text-[#b51d27] border-[#c5202b]",
    info: "bg-white text-[#0e7490] border-[#0e7490]",
    dark: "bg-white text-[#1f2d3d] border-[#1f2d3d]",
};

// Background only (switch, dot, line)
export const fillColors: Record<ColorName, string> = {
    primary: "bg-[#155fb5]",
    secondary: "bg-[#5c6f82]",
    success: "bg-[#18803a]",
    warning: "bg-[#f5c518]",
    danger: "bg-[#c5202b]",
    info: "bg-[#0e7490]",
    dark: "bg-[#1f2d3d]",
};
