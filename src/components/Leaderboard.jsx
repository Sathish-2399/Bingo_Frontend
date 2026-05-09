import { statusTextFromLines } from "../utils/gameHelpers";

export default function Leaderboard({ players = [] }) {
  return (
    <div className="space-y-3">
      {players.map((player, index) => (
        <div
          key={player.id}
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <span className="title-font text-lg text-slate-400">#{index + 1}</span>
            <div>
              <p className="font-semibold text-white">{player.name}</p>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                {player.lines} lines
              </p>
            </div>
          </div>
          <div className="title-font text-xl text-fuchsia-200">{statusTextFromLines(player.lines)}</div>
        </div>
      ))}
    </div>
  );
}
