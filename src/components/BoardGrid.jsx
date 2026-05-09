import { motion } from "framer-motion";

export default function BoardGrid({ board = [], calledNumbers = [], onCellClick, disabled = false }) {
  const gridStyle = {
    gridTemplateColumns: `repeat(${Math.sqrt(board.length) || 5}, minmax(0, 1fr))`
  };

  return (
    <div className="grid gap-2 sm:gap-3" style={gridStyle}>
      {board.map((cell, index) => {
        const isMarked = calledNumbers.includes(cell.value);
        return (
          <motion.button
            key={`${cell.value}-${index}`}
            whileHover={disabled ? undefined : { scale: 1.03 }}
            whileTap={disabled ? undefined : { scale: 0.97 }}
            onClick={() => !disabled && !isMarked && onCellClick?.(cell.value)}
            disabled={disabled || isMarked}
            className={`aspect-square rounded-2xl border text-center transition ${
              isMarked
                ? "border-emerald-300/40 bg-emerald-400/20 text-emerald-100 shadow-neon"
                : "border-white/10 bg-white/5 text-white hover:border-cyan-300/40 hover:bg-cyan-400/10"
            }`}
          >
            <div className="flex h-full flex-col items-center justify-center">
              <span className="title-font text-lg sm:text-2xl">{cell.value}</span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
