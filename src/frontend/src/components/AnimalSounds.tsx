import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Confetti } from "./Confetti";

const ANIMALS = [
  {
    emoji: "🐄",
    name: "Cow",
    sound: "Moo",
    options: ["Moo", "Woof", "Meow", "Oink"],
  },
  {
    emoji: "🐶",
    name: "Dog",
    sound: "Woof",
    options: ["Moo", "Woof", "Meow", "Oink"],
  },
  {
    emoji: "🐱",
    name: "Cat",
    sound: "Meow",
    options: ["Moo", "Woof", "Meow", "Oink"],
  },
  {
    emoji: "🐷",
    name: "Pig",
    sound: "Oink",
    options: ["Moo", "Woof", "Meow", "Oink"],
  },
  {
    emoji: "🐸",
    name: "Frog",
    sound: "Ribbit",
    options: ["Ribbit", "Roar", "Quack", "Baa"],
  },
  {
    emoji: "🦁",
    name: "Lion",
    sound: "Roar",
    options: ["Ribbit", "Roar", "Quack", "Baa"],
  },
  {
    emoji: "🦆",
    name: "Duck",
    sound: "Quack",
    options: ["Ribbit", "Roar", "Quack", "Baa"],
  },
  {
    emoji: "🐑",
    name: "Sheep",
    sound: "Baa",
    options: ["Ribbit", "Roar", "Quack", "Baa"],
  },
  {
    emoji: "🐝",
    name: "Bee",
    sound: "Buzz",
    options: ["Buzz", "Hoot", "Neigh", "Moo"],
  },
  {
    emoji: "🦉",
    name: "Owl",
    sound: "Hoot",
    options: ["Buzz", "Hoot", "Neigh", "Moo"],
  },
  {
    emoji: "🐴",
    name: "Horse",
    sound: "Neigh",
    options: ["Buzz", "Hoot", "Neigh", "Moo"],
  },
];

function newQuestion() {
  return ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
}

export function AnimalSounds() {
  const [q, setQ] = useState(newQuestion);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [confetti, setConfetti] = useState(false);

  function handleAnswer(sound: string) {
    if (feedback) return;
    if (sound === q.sound) {
      setFeedback("correct");
      setScore((s) => s + 1);
      setConfetti(true);
      if ("speechSynthesis" in window) {
        const utt = new SpeechSynthesisUtterance(`${sound}!`);
        utt.rate = 0.7;
        window.speechSynthesis.speak(utt);
      }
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
    <div className="flex flex-col gap-4 p-4 bg-white rounded-3xl shadow-xl border-4 border-green-200">
      <Confetti active={confetti} />
      <div className="flex justify-between items-center">
        <h3 className="font-fredoka text-xl text-gray-700">🎵 Animal Sounds</h3>
        <span className="font-fredoka bg-kids-yellow text-gray-800 px-3 py-1 rounded-full">
          ⭐ {score}
        </span>
      </div>
      <p className="font-fredoka text-lg text-center text-gray-700">
        What sound does a
      </p>
      <AnimatePresence mode="wait">
        <motion.div
          key={q.emoji}
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 10 }}
          className="text-7xl text-center animate-float"
        >
          {q.emoji}
        </motion.div>
      </AnimatePresence>
      <p className="font-fredoka text-2xl text-center text-gray-800">
        {q.name} make?
      </p>
      <div className="grid grid-cols-2 gap-3">
        {q.options.map((opt, i) => (
          <button
            type="button"
            key={opt}
            data-ocid={`animal_sounds.button.${i + 1}`}
            className="game-btn py-3 text-lg rounded-2xl font-fredoka"
            style={{
              background: ["#FF6B6B", "#4D96FF", "#FFD93D", "#6BCB77"][i],
              color: i === 2 ? "#1a1a1a" : "white",
            }}
            onClick={() => handleAnswer(opt)}
          >
            {opt}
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
