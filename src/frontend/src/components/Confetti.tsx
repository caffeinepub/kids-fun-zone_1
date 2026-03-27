import { useEffect, useRef } from "react";

const COLORS = [
  "#FF6B6B",
  "#FFD93D",
  "#6BCB77",
  "#4D96FF",
  "#FF922B",
  "#CC5DE8",
  "#FF4D4D",
  "#20C997",
  "#FFA94D",
  "#74C0FC",
];

interface ConfettiProps {
  active: boolean;
}

export function Confetti({ active }: ConfettiProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || !containerRef.current) return;
    const container = containerRef.current;

    // Clear old pieces
    container.innerHTML = "";

    const pieces = 60;
    for (let i = 0; i < pieces; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const left = Math.random() * 100;
      const delay = Math.random() * 0.8;
      const size = 6 + Math.random() * 10;
      const isCircle = Math.random() > 0.5;

      piece.style.cssText = `
        left: ${left}vw;
        top: -20px;
        background: ${color};
        width: ${size}px;
        height: ${size}px;
        border-radius: ${isCircle ? "50%" : "2px"};
        animation-delay: ${delay}s;
        animation-duration: ${1.5 + Math.random()}s;
      `;
      container.appendChild(piece);
    }

    const timeout = setTimeout(() => {
      if (container) container.innerHTML = "";
    }, 3000);

    return () => clearTimeout(timeout);
  }, [active]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
}
