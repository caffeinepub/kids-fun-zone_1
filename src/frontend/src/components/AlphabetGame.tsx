import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Confetti } from "./Confetti";

const ALPHABET: { letter: string; word: string; emoji: string }[] = [
  { letter: "A", word: "Apple", emoji: "🍎" },
  { letter: "B", word: "Bear", emoji: "🐻" },
  { letter: "C", word: "Cat", emoji: "🐱" },
  { letter: "D", word: "Dog", emoji: "🐶" },
  { letter: "E", word: "Elephant", emoji: "🐘" },
  { letter: "F", word: "Fish", emoji: "🐟" },
  { letter: "G", word: "Giraffe", emoji: "🦒" },
  { letter: "H", word: "Horse", emoji: "🐴" },
  { letter: "I", word: "Ice Cream", emoji: "🍦" },
  { letter: "J", word: "Jellyfish", emoji: "🪼" },
  { letter: "K", word: "Koala", emoji: "🐨" },
  { letter: "L", word: "Lion", emoji: "🦁" },
  { letter: "M", word: "Monkey", emoji: "🐵" },
  { letter: "N", word: "Night Owl", emoji: "🦉" },
  { letter: "O", word: "Octopus", emoji: "🐙" },
  { letter: "P", word: "Penguin", emoji: "🐧" },
  { letter: "Q", word: "Queen", emoji: "👑" },
  { letter: "R", word: "Rabbit", emoji: "🐰" },
  { letter: "S", word: "Star", emoji: "⭐" },
  { letter: "T", word: "Tiger", emoji: "🐯" },
  { letter: "U", word: "Umbrella", emoji: "☂️" },
  { letter: "V", word: "Violet", emoji: "💜" },
  { letter: "W", word: "Whale", emoji: "🐳" },
  { letter: "X", word: "Xylophone", emoji: "🎵" },
  { letter: "Y", word: "Yak", emoji: "🐃" },
  { letter: "Z", word: "Zebra", emoji: "🦓" },
];

export function AlphabetGame() {
  const [index, setIndex] = useState(0);
  const [confetti, setConfetti] = useState(false);
  const [score, setScore] = useState(0);
  const entry = ALPHABET[index];

  function handleNext() {
    setConfetti(true);
    setScore((s) => s + 1);
    setTimeout(() => setConfetti(false), 1500);
    setIndex((i) => (i + 1) % ALPHABET.length);
  }

  function handlePrev() {
    setIndex((i) => (i - 1 + ALPHABET.length) % ALPHABET.length);
  }

  function speakLetter() {
    if ("speechSynthesis" in window) {
      const utt = new SpeechSynthesisUtterance(
        `${entry.letter} is for ${entry.word}`,
      );
      utt.rate = 0.8;
      window.speechSynthesis.speak(utt);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 p-2">
      <Confetti active={confetti} />
      <div className="flex items-center justify-between w-full">
        <span className="font-fredoka text-sm text-kids-blue">
          {index + 1} / {ALPHABET.length}
        </span>
        <span className="font-fredoka text-lg bg-kids-yellow text-gray-800 px-3 py-1 rounded-full">
          ⭐ {score}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={entry.letter}
          initial={{ rotateY: 90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: -90, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-2 bg-white/70 rounded-3xl p-6 w-full shadow-lg"
        >
          <div
            className="font-fredoka text-8xl text-kids-blue text-outline-sm"
            style={{ color: "oklch(0.60 0.19 230)" }}
          >
            {entry.letter}
          </div>
          <div className="text-6xl animate-float">{entry.emoji}</div>
          <div className="font-fredoka text-2xl text-gray-700">
            {entry.word}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-3 w-full">
        <button
          type="button"
          data-ocid="alphabet.button"
          className="game-btn flex-1 bg-gray-100 text-gray-600 text-xl"
          onClick={handlePrev}
        >
          ◀ Back
        </button>
        <button
          type="button"
          data-ocid="alphabet.primary_button"
          className="game-btn flex-1 bg-kids-blue text-white text-xl"
          style={{ background: "oklch(0.60 0.19 230)" }}
          onClick={speakLetter}
        >
          🔊 Hear it!
        </button>
        <button
          type="button"
          data-ocid="alphabet.secondary_button"
          className="game-btn flex-1 bg-kids-green text-white text-xl"
          style={{ background: "oklch(0.55 0.18 145)" }}
          onClick={handleNext}
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}
