export default function PlayerBadge({ player, isHost = false, isCurrentTurn = false }) {
  return (
    <div
      className={`rounded-2xl border px-4 py-3 transition ${
        isCurrentTurn ? "border-cyan-300 bg-cyan-400/10" : "border-white/10 bg-white/5"
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className="h-10 w-10 rounded-2xl border border-white/20"
          style={{ background: `linear-gradient(135deg, ${player.color}, rgba(255,255,255,0.15))` }}
        />
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-white">{player.name}</p>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
            {isHost ? "Host" : "Player"}
            {isCurrentTurn ? " • Picking now" : ""}
            {!player.connected ? " • Reconnecting" : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
