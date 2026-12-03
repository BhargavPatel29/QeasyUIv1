import React from "react";

export type GridDecorationPattern =
    | "shapes"
    | "blobs"
    | "aurora"
    | "bubbles"
    | "dots"
    | "grid"
    | "squares"
    | "diagonal"
    | "cross"
    | "checker"
    | "rings"
    | "waves"
    | "zigzag"
    | "hexagon"
    | "triangles";

interface GridDecorationProps {
    className?: string;
    opacity?: number;
    showOverlay?: boolean;
    color?: "red" | "blue" | "green" | "purple" | "orange";
    pattern?: GridDecorationPattern;
}

// Every design is drawn in red; other colors turn the hue
const hueRotations = { red: 0, blue: 215, green: 125, purple: 275, orange: 30 };

const red = (alpha: number) => `rgba(239, 68, 68, ${alpha})`;

// Small repeating picture as a background
const svgTile = (body: string, size: number) =>
    `url("data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}'>${body}</svg>`
    )}")`;

const stroke = `fill='none' stroke='${red(0.35)}' stroke-width='1.5'`;

const backgroundPatterns: Partial<Record<GridDecorationPattern, React.CSSProperties>> = {
    dots: { backgroundImage: `radial-gradient(${red(0.45)} 1.5px, transparent 1.5px)`, backgroundSize: "18px 18px" },
    grid: {
        backgroundImage: `linear-gradient(${red(0.2)} 1px, transparent 1px), linear-gradient(90deg, ${red(0.2)} 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
    },
    squares: {
        backgroundImage: `linear-gradient(${red(0.25)} 2px, transparent 2px), linear-gradient(90deg, ${red(0.25)} 2px, transparent 2px), linear-gradient(${red(0.1)} 1px, transparent 1px), linear-gradient(90deg, ${red(0.1)} 1px, transparent 1px)`,
        backgroundSize: "60px 60px, 60px 60px, 12px 12px, 12px 12px",
    },
    diagonal: {
        backgroundImage: `repeating-linear-gradient(45deg, ${red(0.18)} 0 2px, transparent 2px 14px)`,
    },
    cross: { backgroundImage: svgTile(`<path d='M12 7v10M7 12h10' ${stroke}/>`, 24) },
    checker: {
        backgroundImage: `conic-gradient(${red(0.12)} 25%, transparent 0 50%, ${red(0.12)} 0 75%, transparent 0)`,
        backgroundSize: "28px 28px",
    },
    rings: {
        backgroundImage: `repeating-radial-gradient(circle at 50% 50%, transparent 0 14px, ${red(0.2)} 14px 16px)`,
    },
    waves: { backgroundImage: svgTile(`<path d='M0 20 Q10 10 20 20 T40 20' ${stroke}/>`, 40) },
    zigzag: { backgroundImage: svgTile(`<path d='M0 25 L10 15 L20 25 L30 15 L40 25' ${stroke}/>`, 40) },
    hexagon: {
        backgroundImage: svgTile(`<path d='M14 2 L26 9 L26 23 L14 30 L2 23 L2 9 Z' ${stroke}/>`, 28),
    },
    triangles: { backgroundImage: svgTile(`<path d='M16 6 L28 26 L4 26 Z' ${stroke}/>`, 32) },
};

const bubbles = [
    "top-[8%] left-[6%] w-16 h-16",
    "top-[40%] left-[22%] w-8 h-8",
    "bottom-[10%] left-[8%] w-24 h-24",
    "top-[12%] left-[45%] w-10 h-10",
    "bottom-[20%] left-[48%] w-14 h-14",
    "top-[20%] right-[10%] w-20 h-20",
    "bottom-[8%] right-[22%] w-9 h-9",
    "top-[55%] right-[4%] w-12 h-12",
];

const GridDecoration: React.FC<GridDecorationProps> = ({
    className = "",
    opacity = 1,
    showOverlay = false,
    color = "red",
    pattern = "shapes",
}) => {
    const backgroundPattern = backgroundPatterns[pattern];

    return (
        <div className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${className}`} style={{ opacity, filter: hueRotations[color] ? `hue-rotate(${hueRotations[color]}deg)` : undefined }}>
            {pattern === "shapes" && (
                <>
                    {/* Vibrant Blobs - Larger and more layered */}
                    <div className="absolute top-[-15%] left-[-10%] w-[60%] h-[60%] bg-red-500/25 rounded-full blur-[110px] animate-pulse" />
                    <div className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] bg-red-600/25 rounded-full blur-[110px] animate-pulse" />
                    <div className="absolute top-[30%] left-[20%] w-96 h-96 bg-red-500/15 rounded-full blur-[100px]" />
                    <div className="absolute top-[50%] right-[10%] w-80 h-80 bg-red-400/15 rounded-full blur-[90px]" />

                    {/* Dense Floating Geometric Elements */}
                    {/* Left Side */}
                    <div className="absolute top-[10%] left-[5%] w-6 h-6 bg-red-500/40 rounded-full blur-[1px]" />
                    <div className="absolute top-[25%] left-[15%] w-3 h-3 bg-red-400/40 rounded-full" />
                    <div className="absolute top-[45%] left-[8%] w-8 h-8 border-[3px] border-red-500/20 rounded-full" />
                    <div className="absolute top-[60%] left-[12%] w-5 h-5 bg-red-500/30 rotate-45" />
                    <div className="absolute bottom-[15%] left-[10%] w-10 h-10 border-2 border-red-600/20 rounded-full" />
                    <div className="absolute bottom-[30%] left-[4%] w-4 h-4 bg-red-400/50 rounded-full blur-[2px]" />

                    {/* Right Side */}
                    <div className="absolute top-[15%] right-[8%] w-5 h-5 bg-red-600/40 rounded-full blur-[1px]" />
                    <div className="absolute top-[35%] right-[12%] w-10 h-10 border-[3px] border-red-500/20 rounded rotate-12" />
                    <div className="absolute top-[55%] right-[5%] w-4 h-4 bg-red-500/40 rounded-full" />
                    <div className="absolute bottom-[25%] right-[15%] w-12 h-12 border-2 border-red-500/20 rounded-full" />
                    <div className="absolute bottom-[10%] right-[5%] w-6 h-6 bg-red-600/40 rounded -rotate-12" />

                    {/* Center / Scattered Dots */}
                    <div className="absolute top-[50%] left-[40%] w-2 h-2 bg-red-500/40 rounded-full" />
                    <div className="absolute top-[20%] right-[30%] w-3 h-3 bg-red-500/40 rounded-full" />

                    {/* Subtle Grid Pattern Overlay */}
                    <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle, #000 1.5px, transparent 1.5px)", backgroundSize: "42px 42px" }} />

                    {/* Extra Texture: Diagonal Lines */}
                    <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid-decoration-line-pattern" width="100" height="100" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                                <line x1="0" y1="0" x2="0" y2="100" stroke="black" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid-decoration-line-pattern)" />
                    </svg>
                </>
            )}

            {pattern === "blobs" && (
                <>
                    <div className="absolute top-[-20%] left-[-10%] w-[55%] h-[90%] bg-red-500/30 rounded-full blur-[60px] animate-pulse" />
                    <div className="absolute bottom-[-25%] right-[-5%] w-[50%] h-[90%] bg-red-400/30 rounded-full blur-[60px] animate-pulse" />
                    <div className="absolute top-[20%] left-[40%] w-[25%] h-[60%] bg-red-600/20 rounded-full blur-[50px]" />
                </>
            )}

            {pattern === "aurora" && (
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `radial-gradient(at 15% 20%, ${red(0.35)} 0, transparent 50%), radial-gradient(at 85% 30%, rgba(251, 146, 60, 0.3) 0, transparent 50%), radial-gradient(at 50% 90%, rgba(236, 72, 153, 0.3) 0, transparent 50%)`,
                    }}
                />
            )}

            {pattern === "bubbles" &&
                bubbles.map((position) => (
                    <div key={position} className={`absolute ${position} rounded-full border-2 border-red-500/30 bg-red-500/10`} />
                ))}

            {backgroundPattern && <div className="absolute inset-0" style={backgroundPattern} />}

            {/* Fade overlays for depth */}
            {showOverlay && <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white opacity-50" />}
        </div>
    );
};

export default GridDecoration;
