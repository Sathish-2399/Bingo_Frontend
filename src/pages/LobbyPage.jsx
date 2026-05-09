import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import GlassCard from "../components/GlassCard";
import NeonButton from "../components/NeonButton";
import PlayerBadge from "../components/PlayerBadge";
import { useGame } from "../context/GameContext";
import { BOARD_SIZE_OPTIONS, MAX_PLAYERS, ROUND_OPTIONS } from "../utils/constants";
import { buildInviteLink } from "../utils/gameHelpers";

export default function LobbyPage() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const { room, playerId, startGame, signalReady, isReconnecting, updateRoomSettings } = useGame();

  useEffect(() => {
    if (!room || room.code !== roomCode) {
      navigate("/");
      return;
    }
    if (room.game?.status === "playing") {
      navigate(`/game/${room.code}`);
    }
  }, [room, roomCode, navigate]);

  if (!room) return null;

  const me = room.players.find((player) => player.id === playerId);
  const isHost = room.hostId === playerId;

  const copyInvite = async () => {
    await navigator.clipboard.writeText(buildInviteLink(room.code));
    toast.success("Invite link copied.");
  };

  return (
    <main className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="title-font text-sm uppercase tracking-[0.35em] text-cyan-200">Lobby Room</p>
            <h1 className="title-font mt-2 text-4xl text-white">{room.code}</h1>
            <p className="mt-2 text-slate-400">
              {isReconnecting ? "Reconnecting to the arena..." : "Waiting for the squad to lock in."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <NeonButton onClick={copyInvite}>Copy Invite</NeonButton>
            {isHost ? (
              <NeonButton onClick={startGame} variant="pink" disabled={room.players.length < 2}>
                Start Game
              </NeonButton>
            ) : (
              <NeonButton onClick={signalReady} variant="pink">
                Ready Up
              </NeonButton>
            )}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <p className="title-font text-2xl text-white">Players</p>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                {room.players.length}/{MAX_PLAYERS}
              </p>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {room.players.map((player) => (
                <PlayerBadge key={player.id} player={player} isHost={room.hostId === player.id} />
              ))}
              {Array.from({ length: MAX_PLAYERS - room.players.length }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-dashed border-white/10 bg-white/[0.03] px-4 py-6 text-center text-slate-500"
                >
                  Open slot
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <motion.div
              className="rounded-[28px] border border-cyan-300/10 bg-cyan-400/5 p-6"
              animate={{ boxShadow: ["0 0 0 rgba(34,211,238,0.05)", "0 0 40px rgba(34,211,238,0.18)", "0 0 0 rgba(34,211,238,0.05)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <p className="title-font text-2xl text-white">Match Briefing</p>
              <ul className="mt-4 space-y-3 text-slate-300">
                <li>Your board is unique, but every called number syncs for everyone.</li>
                <li>Turns rotate between players to keep the pace fair.</li>
                <li>After a winner is declared, the next round starts automatically.</li>
              </ul>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">You are</p>
                <p className="mt-2 text-2xl font-semibold text-white">{me?.name}</p>
                <p className="text-slate-400">{isHost ? "Room host" : "Lobby player"}</p>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm uppercase tracking-[0.3em] text-slate-400">Matrix Size</span>
                  <select
                    value={room.settings.boardSize}
                    disabled={!isHost}
                    onChange={(event) =>
                      updateRoomSettings({
                        boardSize: Number(event.target.value),
                        totalRounds: room.settings.totalRounds
                      })
                    }
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none disabled:opacity-60"
                  >
                    {BOARD_SIZE_OPTIONS.map((size) => (
                      <option key={size} value={size}>
                        {size} x {size}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm uppercase tracking-[0.3em] text-slate-400">Rounds</span>
                  <select
                    value={room.settings.totalRounds}
                    disabled={!isHost}
                    onChange={(event) =>
                      updateRoomSettings({
                        boardSize: room.settings.boardSize,
                        totalRounds: Number(event.target.value)
                      })
                    }
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none disabled:opacity-60"
                  >
                    {ROUND_OPTIONS.map((rounds) => (
                      <option key={rounds} value={rounds}>
                        {rounds} rounds
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </motion.div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
