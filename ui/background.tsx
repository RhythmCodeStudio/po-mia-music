"use client";
import React, { useEffect, useState, useMemo } from "react";

const SPECTRUM_COLORS = [
  "#FF0000", "#FF7F00", "#FFFF00", "#00FF00",
  "#0000FF", "#4B0082", "#8B00FF",
];
const BAND_COUNT = SPECTRUM_COLORS.length * 2;
const STAR_GRID = 16;
const DIAGONAL_ANGLE = 45;
const BAND_CORE = 0.85;

const Star = ({
  size, color, left, top, isBig, sparkleDuration,
}: {
  size: number;
  color: string;
  left: number;
  top: number;
  isBig?: boolean;
  sparkleDuration: number;
}) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      width: size,
      height: size,
      borderRadius: "50%",
      background: isBig
        ? `radial-gradient(circle at 50% 50%, #fff 0%, ${color} 60%, transparent 100%)`
        : color,
      boxShadow: isBig
        ? `0 0 ${size * 2}px 2px #fff, 0 0 ${size * 4}px 0px ${color}`
        : `0 0 ${size / 2}px ${color}`,
      opacity: 0.85,
      animation: `sparkle ${sparkleDuration}s infinite`,
      pointerEvents: "none",
    }}
  />
);

// Add sparkle animation to the page (only once)
if (typeof window !== "undefined" && !document.getElementById("sparkle-style")) {
  const style = document.createElement("style");
  style.id = "sparkle-style";
  style.innerHTML = `
    @keyframes sparkle {
      0%, 100% { filter: brightness(1); }
      50% { filter: brightness(1.7); }
    }
  `;
  document.head.appendChild(style);
}

function getBandIndexAndFrac(x: number, y: number, bandCount: number, angle: number, grid: number, aspect: number) {
  const angleRad = (angle * Math.PI) / 180;
  const px = (x - grid / 2);
  const py = (y - grid / 2) * aspect;
  const proj = px * Math.cos(angleRad) + py * Math.sin(angleRad);
  const norm = (proj + (Math.sqrt(2) / 2) * grid) / (Math.sqrt(2) * grid);
  const band = Math.floor(norm * bandCount) % bandCount;
  const bandFrac = (norm * bandCount) - band;
  return { band, bandFrac, norm };
}

const Background: React.FC = () => {
  const [size, setSize] = useState({ w: 1920, h: 1080 });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    const update = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Only render stars on the client after hydration
  const stars = useMemo(() => {
    if (!hydrated) return [];
    const aspect = size.h / size.w;
    const grid = STAR_GRID * 2;
    const out: React.ReactNode[] = [];
    for (let row = 0; row < grid; row++) {
      for (let col = 0; col < grid; col++) {
        const leftPx = (col / (grid - 1)) * size.w;
        const topPx = (row / (grid - 1)) * size.h;
        const x = col;
        const y = row;
        const { band, bandFrac } = getBandIndexAndFrac(x, y, BAND_COUNT, DIAGONAL_ANGLE, grid, aspect);

        if (
          Math.abs(bandFrac - 0.5) < BAND_CORE / 2 &&
          leftPx >= 0 && leftPx <= size.w &&
          topPx >= 0 && topPx <= size.h
        ) {
          const color = SPECTRUM_COLORS[band % SPECTRUM_COLORS.length];
          const isBig = ((row * 13 + col * 17) % 11) < 2;
          const baseSize = isBig ? 16 : 6;
          // Use a deterministic "random" for SSR safety
          const seed = Math.abs(Math.sin(row * 1234.567 + col * 7654.321));
          const sizePx = baseSize * (0.8 + seed * 0.4);
          const jitterX = Math.sin(row * 4321.123 + col * 8765.321) * (size.w / grid) * 0.35;
          const jitterY = Math.cos(row * 4321.123 + col * 8765.321) * (size.h / grid) * 0.35;
          const sparkleDuration = 1.2 + (seed * 1.5);

          out.push(
            <Star
              key={`${row}-${col}`}
              size={sizePx}
              color={color}
              left={leftPx + jitterX}
              top={topPx + jitterY}
              isBig={isBig}
              sparkleDuration={sparkleDuration}
            />
          );
        }
      }
    }
    return out;
  }, [size, hydrated]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
      aria-hidden="true"
    >
      {stars}
    </div>
  );
};

export default Background;