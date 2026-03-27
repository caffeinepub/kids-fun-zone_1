import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Confetti } from "./Confetti";

const SHAPES = [
  { name: "Circle", svg: <circle cx="30" cy="30" r="28" /> },
  { name: "Square", svg: <rect x="2" y="2" width="56" height="56" rx="4" /> },
  { name: "Triangle", svg: <polygon points="30,2 58,58 2,58" /> },
  {
    name: "Star",
    svg: (
      <polygon points="30,2 37,22 58,22 41,35 48,56 30,43 12,56 19,35 2,22 23,22" />
    ),
  },
  {
    name: "Heart",
    svg: (
      <path d="M30,52 C10,36 2,24 2,16 C2,8 8,2 16,2 C22,2 28,6 30,10 C32,6 38,2 44,2 C52,2 58,8 58,16 C58,24 50,36 30,52 Z" />
    ),
  },
  { name: "Diamond", svg: <polygon points="30,2 58,30 30,58 2,30" /> },
];

const COLORS_SVG = [
  "#FF6B6B",
  "#4D96FF",
  "#FFD93D",
  "#6BCB77",
  "#CC5DE8",
  "#FF922B",
];

function shuffle<T>(arr: T[]) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function newQuestion() {
  const correct = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  const others = shuffle(SHAPES.filter((s) => s.name !== correct.name)).slice(
    0,
    3,
  );
  const options = shuffle([correct, ...others]);
  return { correct, options };
}

export function ShapeFinder() {
  const [q, setQ] = useState(newQuestion);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [confetti, setConfetti] = useState(false);

  function handleAnswer(name: string) {
    if (feedback) return;
    if (name === q.correct.name) {
      setFeedback("correct");
      setScore((s) => s + 1);
      setConfetti(true);
      setTimeout(() => {
        setConfetti(false);
        setFeedback(null);
        setQ(newQuestion());
      }, 1400);
    } else {
      setFeedback("wrong");
      setTimeout(() => setFeedback(null), 700);
    }
  }

  return (
    <div className="flex flex-col gap-4 p-4 bg-white rounded-3xl shadow-xl border-4 border-blue-200">
      <Confetti active={confetti} />
      <div className="flex justify-between items-center">
        <h3 className="font-fredoka text-xl text-gray-700">🔷 Shape Finder</h3>
        <span className="font-fredoka bg-kids-yellow text-gray-800 px-3 py-1 rounded-full">
          ⭐ {score}
        </span>
      </div>
      <p className="font-fredoka text-2xl text-center text-gray-800">
        Find the:{" "}
        <span
          className="text-kids-blue"
          style={{ color: "oklch(0.60 0.19 230)" }}
        >
          {q.correct.name}
        </span>
      </p>
      <div className="grid grid-cols-2 gap-3">
        {q.options.map((opt, i) => (
          <button
            type="button"
            key={opt.name}
            data-ocid={`shape_finder.button.${i + 1}`}
            className="game-btn h-20 flex items-center justify-center bg-white rounded-2xl border-4 border-gray-100 hover:border-kids-blue"
            onClick={() => handleAnswer(opt.name)}
            aria-label={opt.name}
          >
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill={COLORS_SVG[SHAPES.indexOf(opt)]}
              stroke="rgba(0,0,0,0.15)"
              strokeWidth="1"
              role="img"
              aria-label={opt.name}
            >
              <title>{opt.name}</title>
              {opt.svg}
            </svg>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {feedback && (
          <motion.p
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="font-fredoka text-2xl text-center"
            style={{
              color:
                feedback === "correct"
                  ? "oklch(0.55 0.18 145)"
                  : "oklch(0.62 0.22 25)",
            }}
          >
            {feedback === "correct" ? "⭐ Great job!" : "Try again! 🤔"}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
