import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Confetti } from "./Confetti";

const COLORS = [
  { name: "Red", hex: "#FF4D4D" },
  { name: "Blue", hex: "#4D96FF" },
  { name: "Yellow", hex: "#FFD93D" },
  { name: "Green", hex: "#6BCB77" },
  { name: "Orange", hex: "#FF922B" },
  { name: "Purple", hex: "#CC5DE8" },
  { name: "Pink", hex: "#FF6B9D" },
  { name: "Teal", hex: "#20C997" },
];

function shuffle<T>(arr: T[]) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function newQuestion() {
  const correct = COLORS[Math.floor(Math.random() * COLORS.length)];
  const others = shuffle(COLORS.filter((c) => c.name !== correct.name)).slice(
    0,
    3,
  );
  const options = shuffle([correct, ...others]);
  return { correct, options };
}

export function ColorMatch() {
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
    <div className="flex flex-col gap-4 p-4 bg-white rounded-3xl shadow-xl border-4 border-yellow-200">
      <Confetti active={confetti} />
      <div className="flex justify-between items-center">
        <h3 className="font-fredoka text-xl text-gray-700">🎨 Color Match</h3>
        <span className="font-fredoka bg-kids-yellow text-gray-800 px-3 py-1 rounded-full">
          ⭐ {score}
        </span>
      </div>
      <p className="font-fredoka text-2xl text-center text-gray-800">
        Tap the color:{" "}
        <span className="font-fredoka" style={{ color: q.correct.hex }}>
          {q.correct.name}
        </span>
      </p>
      <div className="grid grid-cols-2 gap-3">
        {q.options.map((opt, i) => (
          <button
            type="button"
            key={opt.name}
            data-ocid={`color_match.button.${i + 1}`}
            className="game-btn h-16 rounded-2xl border-4 border-white shadow-cartoon transition-transform hover:scale-105"
            style={{ background: opt.hex }}
            onClick={() => handleAnswer(opt.name)}
            aria-label={opt.name}
          />
        ))}
      </div>
      <AnimatePresence>
        {feedback && (
          <motion.p
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className={`font-fredoka text-2xl text-center ${feedback === "correct" ? "text-kids-green" : "text-kids-red"}`}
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
