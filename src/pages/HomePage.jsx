import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import GlassCard from "../components/GlassCard";
import NeonButton from "../components/NeonButton";
import { useGame } from "../context/GameContext";

export default function HomePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { room, createRoom, joinRoom, playerId } = useGame();
  const [playerName, setPlayerName] = useState("");
  const [joinCode, setJoinCode] = useState(searchParams.get("room") || "");

  useEffect(() => {
    if (room?.code) {
      navigate(room.game?.status === "playing" ? `/game/${room.code}` : `/room/${room.code}`);
    }
  }, [room, navigate]);

  const validateName = () => {
    if (!playerName.trim()) {
      toast.error("Enter your player name.");
      return false;
    }
    return true;
  };

  const handleCreate = () => {
    if (!validateName()) return;
    createRoom({ name: playerName.trim() });
  };

  const handleJoin = () => {
    if (!validateName()) return;
    if (!joinCode.trim()) {
      toast.error("Enter a room code.");
      return;
    }
    joinRoom({
      roomCode: joinCode.trim().toUpperCase(),
      name: playerName.trim(),
      existingPlayerId: playerId
    });
  };

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8">
      <div className="absolute inset-0 grid-glow opacity-30" />
      <motion.div
        className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-16 right-0 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl"
        animate={{ y: [0, 25, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-6">
            <div className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-cyan-100">
              Multiplayer BINGO Arena
            </div>
            <div className="max-w-2xl space-y-4">
              <h1 className="title-font text-5xl leading-tight text-white sm:text-6xl lg:text-7xl">
                Neon rooms. Real-time calls. Instant BINGO glory.
              </h1>
              <p className="max-w-xl text-lg text-slate-300 sm:text-xl">
                Create a five-player lobby, share one invite link, and race through synchronized boards with live progress, winners, and automatic next rounds.
              </p>
            </div>
          </section>

          <GlassCard className="p-6 sm:p-8">
            <div className="space-y-5">
              <div>
                <p className="title-font text-2xl text-white">Enter The Arena</p>
                <p className="mt-2 text-slate-400">Pick a name, create a room, or join an existing match.</p>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm uppercase tracking-[0.3em] text-slate-400">Player Name</span>
                <input
                  value={playerName}
                  onChange={(event) => setPlayerName(event.target.value)}
                  placeholder="PixelRider"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-lg text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-cyan-300/40 focus:bg-cyan-400/5"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm uppercase tracking-[0.3em] text-slate-400">Room Code</span>
                <input
                  value={joinCode}
                  onChange={(event) => setJoinCode(event.target.value.toUpperCase())}
                  placeholder="AB12CD"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-lg uppercase text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-fuchsia-300/40 focus:bg-fuchsia-400/5"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <NeonButton onClick={handleCreate}>Create Room</NeonButton>
                <NeonButton onClick={handleJoin} variant="pink">
                  Join Room
                </NeonButton>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
