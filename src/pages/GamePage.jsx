import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import GlassCard from "../components/GlassCard";
import BoardGrid from "../components/BoardGrid";
import NeonButton from "../components/NeonButton";
import WinnerOverlay from "../components/WinnerOverlay";
import { useGame } from "../context/GameContext";
import { useSound } from "../hooks/useSound";
import { findMe, isMyTurn, progressText } from "../utils/gameHelpers";

export default function GamePage() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const { room, playerId, markNumber, winnerState, isReconnecting } = useGame();
  const { playClick, playWin } = useSound();
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (!room || room.code !== roomCode) {
      navigate("/");
      return;
    }
  }, [room, roomCode, navigate]);

  useEffect(() => {
    if (!winnerState.winners.length) return;
    playWin();
  }, [winnerState.winners, playWin]);

  useEffect(() => {
    if (!winnerState.restartAt) {
      setCountdown(0);
      return;
    }

    const update = () => {
      const seconds = Math.max(0, Math.ceil((winnerState.restartAt - Date.now()) / 1000));
      setCountdown(seconds);
    };

    update();
    const interval = window.setInterval(update, 250);
    return () => window.clearInterval(interval);
  }, [winnerState.restartAt]);

  const me = useMemo(() => findMe(room, playerId), [room, playerId]);

  if (!room || !me) return null;

  const sortedPlayers = [...room.players].sort((a, b) => b.score - a.score || b.lines - a.lines || a.joinedAt - b.joinedAt);
  const myTurn = isMyTurn(room, playerId);
  const turnPlayer = room.players.find((player) => player.id === room.game?.currentTurnPlayerId);

  const handleMark = async (value) => {
    if (!myTurn) {
      toast.error("Wait for your turn.");
      return;
    }
    await playClick();
    markNumber(value);
  };

  return (
    <main className="min-h-screen px-4 py-8">
      <WinnerOverlay
        open={winnerState.winners.length > 0}
        winners={winnerState.winners}
        countdown={countdown}
        finalStandings={winnerState.finalStandings}
        matchComplete={winnerState.matchComplete}
      />
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="title-font text-sm uppercase tracking-[0.35em] text-cyan-200">Live Match</p>
            <h1 className="title-font mt-2 text-4xl text-white">{room.code}</h1>
            <p className="mt-2 text-slate-400">
              {isReconnecting
                ? "Connection wobble detected. Rejoining room..."
                : turnPlayer
                  ? `${turnPlayer.name} is choosing the next number.`
                  : "Board loading..."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <NeonButton disabled>{myTurn ? "Your Turn" : "Stand By"}</NeonButton>
            <NeonButton variant="pink" disabled>
              {progressText(me.lines, room.game.boardSize)}
            </NeonButton>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <GlassCard className="p-5 sm:p-6">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="title-font text-2xl text-white">{me.name}'s Board</p>
                <p className="text-slate-400">
                  Click an unmarked number on your turn to sync it for everyone.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Called</p>
                  <p className="title-font text-2xl text-cyan-200">{room.game.calledNumbers.length}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Round</p>
                  <p className="title-font text-2xl text-cyan-200">
                    {room.game.round}/{room.game.totalRounds}
                  </p>
                </div>
              </div>
            </div>
            <BoardGrid
              board={me.board}
              calledNumbers={room.game.calledNumbers}
              onCellClick={handleMark}
              disabled={!myTurn || winnerState.winners.length > 0}
            />
          </GlassCard>

          <div className="space-y-6">
            <GlassCard className="p-6">
              <p className="title-font text-2xl text-white">Scores</p>
              <div className="mt-4 space-y-3">
                {sortedPlayers.map((player) => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="h-10 w-10 rounded-2xl border border-white/20"
                        style={{ background: `linear-gradient(135deg, ${player.color}, rgba(255,255,255,0.12))` }}
                      />
                      <div>
                        <p className="font-semibold text-white">{player.name}</p>
                      </div>
                    </div>
                    <div className="title-font text-xl text-fuchsia-200">{player.score} pts</div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </main>
  );
}
