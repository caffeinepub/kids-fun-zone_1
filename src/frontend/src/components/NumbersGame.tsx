import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Confetti } from "./Confetti";

const FRUITS = ["🍎", "🍊", "🍋", "🍇", "🍓", "🫐", "🍑", "🥝"];
const POSITIONS = ["one", "two", "three", "four", "five"];

function generateQuestion() {
  const count = Math.floor(Math.random() * 5) + 1;
  const fruit = FRUITS[Math.floor(Math.random() * FRUITS.length)];
  return { count, fruit };
}

export function NumbersGame() {
  const [question, setQuestion] = useState(generateQuestion);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [confetti, setConfetti] = useState(false);

  const options = Array.from({ length: 5 }, (_, i) => i + 1);

  function handleAnswer(ans: number) {
    if (feedback) return;
    if (ans === question.count) {
      setFeedback("correct");
      setScore((s) => s + 1);
      setConfetti(true);
      setTimeout(() => {
        setConfetti(false);
        setFeedback(null);
        setQuestion(generateQuestion());
      }, 1500);
    } else {
      setFeedback("wrong");
      setTimeout(() => setFeedback(null), 800);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 p-2">
      <Confetti active={confetti} />
      <div className="flex items-center justify-between w-full">
        <span className="font-fredoka text-lg text-kids-blue">How many?</span>
        <span className="font-fredoka text-lg bg-kids-yellow text-gray-800 px-3 py-1 rounded-full">
          ⭐ {score}
        </span>
      </div>

      {/* Items to count */}
      <div className="min-h-[100px] flex flex-wrap gap-2 justify-center items-center bg-white/60 rounded-2xl p-4 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${question.fruit}-${question.count}`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="flex flex-wrap gap-2 justify-center"
          >
            {POSITIONS.slice(0, question.count).map((pos) => (
              <span
                key={pos}
                className="text-4xl select-none"
                style={{ filter: "drop-shadow(2px 2px 0 rgba(0,0,0,0.1))" }}
              >
                {question.fruit}
              </span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Answer buttons */}
      <div className="grid grid-cols-5 gap-2 w-full">
        {options.map((n) => (
          <button
            type="button"
            key={n}
            data-ocid={`numbers.button.${n}`}
            className="game-btn bg-white text-gray-800 hover:bg-kids-yellow font-fredoka text-2xl py-3 rounded-2xl border-3 border-gray-200 shadow-cartoon"
            onClick={() => handleAnswer(n)}
          >
            {n}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ scale: 0, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0 }}
            className={`font-fredoka text-2xl text-center ${
              feedback === "correct" ? "text-kids-green" : "text-kids-red"
            }`}
          >
            {feedback === "correct" ? "⭐ Great job!" : "Try again! 🤔"}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
