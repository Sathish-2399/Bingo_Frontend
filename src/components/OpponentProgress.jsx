import { progressText } from "../utils/gameHelpers";

export default function OpponentProgress({ players = [], currentTurnPlayerId, boardSize }) {
  return (
    <div className="space-y-3">
      {players.map((player) => (
        <div
          key={player.id}
          className={`rounded-2xl border px-4 py-3 ${
            currentTurnPlayerId === player.id ? "border-cyan-300/40 bg-cyan-400/10" : "border-white/10 bg-white/5"
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="h-10 w-10 rounded-2xl border border-white/20"
                style={{ background: `linear-gradient(135deg, ${player.color}, rgba(255,255,255,0.12))` }}
              />
              <div>
                <p className="font-semibold text-white">{player.name}</p>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  {player.lines} lines
                </p>
              </div>
            </div>
            <div className="title-font text-xl text-cyan-200">{progressText(player.lines, boardSize)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
