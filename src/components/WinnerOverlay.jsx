import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "./GlassCard";

const palette = ["#22d3ee", "#f472b6", "#facc15", "#4ade80", "#c084fc"];

export default function WinnerOverlay({
  open,
  winners = [],
  countdown = 0,
  finalStandings = [],
  matchComplete = false
}) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 35 }, (_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        duration: `${4 + Math.random() * 3}s`,
        delay: `${Math.random() * 0.8}s`,
        color: palette[index % palette.length]
      })),
    []
  );

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-slate-950/70 px-4 backdrop-blur-md"
        >
          {confetti.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece"
              style={{
                left: piece.left,
                animationDuration: piece.duration,
                animationDelay: piece.delay,
                background: piece.color
              }}
            />
          ))}
          <GlassCard className="relative w-full max-w-2xl border border-cyan-300/20 p-8 text-center">
            <p className="title-font text-sm uppercase tracking-[0.4em] text-cyan-200">Victory Pulse</p>
            <h2 className="title-font mt-4 text-4xl text-white sm:text-5xl">
              {matchComplete ? "Match Complete" : winners.length > 1 ? "Multiple Winners!" : "BINGO!"}
            </h2>
            <p className="mt-4 text-xl text-slate-200">
              {matchComplete
                ? `${finalStandings[0]?.name || "A player"} finished on top.`
                : `${winners.map((winner) => winner.name).join(" & ")} reached full BINGO.`}
            </p>
            {matchComplete ? (
              <div className="mt-6 space-y-3 text-left">
                {finalStandings.map((player, index) => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="title-font text-lg text-slate-400">#{index + 1}</span>
                      <span className="font-semibold text-white">{player.name}</span>
                    </div>
                    <span className="title-font text-cyan-200">{player.score} pts</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm uppercase tracking-[0.35em] text-slate-400">
                Next round begins in {countdown}s
              </p>
            )}
          </GlassCard>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
