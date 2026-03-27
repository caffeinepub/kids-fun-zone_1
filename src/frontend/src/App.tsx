import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { AlphabetGame } from "./components/AlphabetGame";
import { AnimalSounds } from "./components/AnimalSounds";
import { ColorMatch } from "./components/ColorMatch";
import { DrawingCanvas } from "./components/DrawingCanvas";
import { NumbersGame } from "./components/NumbersGame";
import { ShapeFinder } from "./components/ShapeFinder";

type ActivityKey = "numbers" | "alphabet" | "drawing" | null;
type GameKey = "color" | "shape" | "animal" | null;

export default function App() {
  const activitiesRef = useRef<HTMLElement>(null);
  const gamesRef = useRef<HTMLElement>(null);
  const [activeActivity, setActiveActivity] = useState<ActivityKey>(null);
  const [activeGame, setActiveGame] = useState<GameKey>(null);

  function scrollTo(ref: React.RefObject<HTMLElement | null>) {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen flex flex-col font-nunito">
      {/* ===== HEADER ===== */}
      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <img
              src="/assets/generated/star-mascot-transparent.dim_200x200.png"
              alt="Star mascot"
              className="h-10 w-10 object-contain animate-float"
            />
            <span
              className="font-fredoka text-xl md:text-2xl"
              style={{ color: "oklch(0.60 0.19 230)" }}
            >
              Kids Fun Zone
            </span>
          </div>

          {/* Nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {[
              {
                label: "Games",
                target: gamesRef,
                action: undefined as (() => void) | undefined,
              },
              {
                label: "Activities",
                target: activitiesRef,
                action: undefined as (() => void) | undefined,
              },
              {
                label: "Draw",
                target: undefined as
                  | React.RefObject<HTMLElement | null>
                  | undefined,
                action: () => {
                  setActiveActivity("drawing");
                  scrollTo(activitiesRef);
                },
              },
            ].map(({ label, target, action }) => (
              <button
                type="button"
                key={label}
                data-ocid={`nav.${label.toLowerCase()}.link`}
                className="font-fredoka text-lg text-gray-700 hover:text-kids-orange transition-colors"
                onClick={() => (action ? action() : target && scrollTo(target))}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <button
            type="button"
            data-ocid="nav.play_now.primary_button"
            className="game-btn px-5 py-2 text-white font-fredoka text-lg rounded-full"
            style={{ background: "oklch(0.55 0.18 145)", minHeight: 44 }}
            onClick={() => scrollTo(activitiesRef)}
          >
            PLAY NOW ▶
          </button>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.75 0.17 220) 0%, oklch(0.88 0.10 210) 100%)",
          minHeight: "520px",
        }}
      >
        {/* Rainbow SVG */}
        <svg
          className="absolute top-0 left-0 w-full"
          viewBox="0 0 1200 300"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[
            { r: 580, color: "oklch(0.62 0.22 25)", opacity: 0.9 },
            { r: 550, color: "oklch(0.72 0.20 50)", opacity: 0.9 },
            { r: 520, color: "oklch(0.90 0.18 95)", opacity: 0.9 },
            { r: 490, color: "oklch(0.60 0.18 145)", opacity: 0.9 },
            { r: 460, color: "oklch(0.60 0.19 230)", opacity: 0.9 },
            { r: 430, color: "oklch(0.65 0.25 300)", opacity: 0.85 },
          ].map(({ r, color, opacity }) => (
            <path
              key={r}
              d={`M -60 ${r} A ${r} ${r} 0 0 1 1260 ${r}`}
              stroke={color}
              strokeWidth="28"
              fill="none"
              opacity={opacity}
            />
          ))}
        </svg>

        {/* Clouds */}
        <svg
          className="absolute top-8 left-4 opacity-80"
          width="120"
          height="60"
          viewBox="0 0 120 60"
          aria-hidden="true"
        >
          <ellipse cx="60" cy="40" rx="55" ry="20" fill="white" />
          <ellipse cx="40" cy="32" rx="30" ry="20" fill="white" />
          <ellipse cx="75" cy="30" rx="28" ry="18" fill="white" />
        </svg>
        <svg
          className="absolute top-12 right-8 opacity-70"
          width="100"
          height="50"
          viewBox="0 0 100 50"
          aria-hidden="true"
        >
          <ellipse cx="50" cy="35" rx="44" ry="16" fill="white" />
          <ellipse cx="35" cy="28" rx="25" ry="16" fill="white" />
          <ellipse cx="62" cy="26" rx="22" ry="14" fill="white" />
        </svg>
        <svg
          className="absolute top-20 left-1/3 opacity-60"
          width="80"
          height="40"
          viewBox="0 0 80 40"
          aria-hidden="true"
        >
          <ellipse cx="40" cy="28" rx="36" ry="13" fill="white" />
          <ellipse cx="28" cy="22" rx="20" ry="13" fill="white" />
          <ellipse cx="52" cy="21" rx="18" ry="11" fill="white" />
        </svg>

        {/* Hero content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-28 pb-20 gap-5">
          <motion.h1
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="font-fredoka text-5xl md:text-7xl text-white text-outline"
            style={{ lineHeight: 1.1 }}
          >
            LEARN &amp; PLAY
            <br />
            EVERY DAY!
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-fredoka text-xl md:text-2xl text-white drop-shadow-lg max-w-lg"
          >
            Fun games and activities for curious kids 🌟
          </motion.p>

          <motion.button
            type="button"
            data-ocid="hero.primary_button"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
            className="game-btn px-10 py-4 text-white font-fredoka text-2xl rounded-full border-4 border-white"
            style={{ background: "oklch(0.72 0.20 50)", minHeight: 64 }}
            onClick={() => scrollTo(activitiesRef)}
          >
            🚀 Get Started!
          </motion.button>
        </div>

        {/* Hero image strip */}
        <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
          <img
            src="/assets/generated/hero-kids-scene.dim_1200x500.jpg"
            alt="Kids playing"
            className="w-full h-full object-cover object-bottom"
          />
        </div>
      </section>

      {/* ===== ACTIVITIES SECTION ===== */}
      <section
        ref={activitiesRef}
        id="activities"
        className="confetti-bg py-16 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-fredoka text-4xl md:text-5xl text-center mb-3"
            style={{ color: "oklch(0.35 0.10 260)" }}
          >
            EXPLORE FUN ACTIVITIES
          </motion.h2>
          <p className="font-nunito text-center text-gray-500 text-lg mb-10">
            Pick an activity and start learning!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ActivityCard
              color="oklch(0.90 0.18 95)"
              borderColor="oklch(0.72 0.20 50)"
              icon="🔢"
              title="Numbers Game"
              description="Count fruits and animals! Tap the right number to score points."
              isActive={activeActivity === "numbers"}
              ocid="activities.numbers.card"
              onOpen={() =>
                setActiveActivity(
                  activeActivity === "numbers" ? null : "numbers",
                )
              }
            >
              <NumbersGame />
            </ActivityCard>

            <ActivityCard
              color="oklch(0.72 0.18 230)"
              borderColor="oklch(0.50 0.20 240)"
              icon="🔤"
              title="Alphabet Explorer"
              description="Learn A to Z with fun words and sounds! Tap to hear each letter."
              isActive={activeActivity === "alphabet"}
              ocid="activities.alphabet.card"
              onOpen={() =>
                setActiveActivity(
                  activeActivity === "alphabet" ? null : "alphabet",
                )
              }
            >
              <AlphabetGame />
            </ActivityCard>

            <ActivityCard
              color="oklch(0.72 0.18 145)"
              borderColor="oklch(0.50 0.20 145)"
              icon="🎨"
              title="Drawing Canvas"
              description="Draw anything you imagine! Pick colors and brush sizes."
              isActive={activeActivity === "drawing"}
              ocid="activities.drawing.card"
              onOpen={() =>
                setActiveActivity(
                  activeActivity === "drawing" ? null : "drawing",
                )
              }
            >
              <DrawingCanvas />
            </ActivityCard>
          </div>
        </div>
      </section>

      {/* ===== MINI GAMES SECTION ===== */}
      <section ref={gamesRef} id="games" className="confetti-bg py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-fredoka text-4xl md:text-5xl text-center mb-3"
            style={{ color: "oklch(0.35 0.10 260)" }}
          >
            FEATURED MINI GAMES
          </motion.h2>
          <p className="font-nunito text-center text-gray-500 text-lg mb-10">
            Quick games for big fun!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MiniGameTile
              emoji="🎨"
              title="Color Match"
              description="Tap the matching color!"
              color="oklch(0.72 0.20 50)"
              isActive={activeGame === "color"}
              ocid="games.color.card"
              onToggle={() =>
                setActiveGame(activeGame === "color" ? null : "color")
              }
            >
              <ColorMatch />
            </MiniGameTile>

            <MiniGameTile
              emoji="🔷"
              title="Shape Finder"
              description="Find the right shape!"
              color="oklch(0.60 0.19 230)"
              isActive={activeGame === "shape"}
              ocid="games.shape.card"
              onToggle={() =>
                setActiveGame(activeGame === "shape" ? null : "shape")
              }
            >
              <ShapeFinder />
            </MiniGameTile>

            <MiniGameTile
              emoji="🐾"
              title="Animal Sounds"
              description="What sound does it make?"
              color="oklch(0.55 0.18 145)"
              isActive={activeGame === "animal"}
              ocid="games.animal.card"
              onToggle={() =>
                setActiveGame(activeGame === "animal" ? null : "animal")
              }
            >
              <AnimalSounds />
            </MiniGameTile>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="mt-auto">
        <div className="rainbow-strip" />
        <div className="bg-white py-8 px-4 text-center">
          <div className="text-4xl mb-3">⭐🌈🎉</div>
          <p className="font-fredoka text-2xl text-gray-700 mb-1">
            Made with ❤️ for little learners
          </p>
          <p className="font-nunito text-gray-400 text-sm">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline transition-colors"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

// ---- Sub-components ----

interface ActivityCardProps {
  color: string;
  borderColor: string;
  icon: string;
  title: string;
  description: string;
  isActive: boolean;
  ocid: string;
  onOpen: () => void;
  children: React.ReactNode;
}

function ActivityCard({
  color,
  borderColor,
  icon,
  title,
  description,
  isActive,
  ocid,
  onOpen,
  children,
}: ActivityCardProps) {
  return (
    <motion.div
      layout
      className="rounded-3xl overflow-hidden shadow-xl border-4 card-hover"
      style={{ borderColor, background: color }}
      data-ocid={ocid}
    >
      <button
        type="button"
        className="w-full p-5 flex items-center gap-3 text-left"
        onClick={onOpen}
        data-ocid={`${ocid.split(".")[1]}.open_modal_button`}
        aria-expanded={isActive}
      >
        <span className="text-5xl animate-float">{icon}</span>
        <div>
          <h3 className="font-fredoka text-2xl text-gray-800">{title}</h3>
          <p className="font-nunito text-gray-700 text-sm">{description}</p>
        </div>
        <span className="ml-auto font-fredoka text-2xl">
          {isActive ? "▲" : "▼"}
        </span>
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white/80 px-4 pb-4"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface MiniGameTileProps {
  emoji: string;
  title: string;
  description: string;
  color: string;
  isActive: boolean;
  ocid: string;
  onToggle: () => void;
  children: React.ReactNode;
}

function MiniGameTile({
  emoji,
  title,
  description,
  color,
  isActive,
  ocid,
  onToggle,
  children,
}: MiniGameTileProps) {
  return (
    <motion.div
      layout
      className="rounded-3xl overflow-hidden shadow-xl border-4 card-hover"
      style={{ borderColor: color, background: "white" }}
      data-ocid={ocid}
    >
      <button
        type="button"
        className="w-full p-5 flex items-center gap-3 text-left"
        onClick={onToggle}
        data-ocid={`${ocid.split(".")[1]}.open_modal_button`}
        aria-expanded={isActive}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0"
          style={{ background: color }}
        >
          {emoji}
        </div>
        <div>
          <h3 className="font-fredoka text-xl text-gray-800">{title}</h3>
          <p className="font-nunito text-gray-500 text-sm">{description}</p>
        </div>
        <span className="ml-auto font-fredoka text-xl text-gray-400">
          {isActive ? "▲" : "▼"}
        </span>
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="px-2 pb-4"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
