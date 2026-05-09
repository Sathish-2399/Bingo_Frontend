import { createContext, useContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { socket } from "../socket/socket";
import { AUTO_RESTART_MS, STORAGE_KEY } from "../utils/constants";

const GameContext = createContext(null);

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

export function GameProvider({ children }) {
  const [room, setRoom] = useState(null);
  const [playerId, setPlayerId] = useState(readSession()?.playerId || null);
  const [playerName, setPlayerName] = useState(readSession()?.playerName || "");
  const [status, setStatus] = useState("idle");
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [winnerState, setWinnerState] = useState({
    winners: [],
    restartAt: null,
    finalStandings: [],
    matchComplete: false
  });
  const reconnectPayloadRef = useRef(readSession());

  useEffect(() => {
    const session = playerId && room?.code ? { playerId, playerName, roomCode: room.code } : null;
    if (session) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      reconnectPayloadRef.current = session;
    }
  }, [playerId, playerName, room?.code]);

  useEffect(() => {
    const handleConnect = () => {
      setIsReconnecting(false);
      const session = reconnectPayloadRef.current;
      if (session?.roomCode && session?.playerId && session?.playerName) {
        socket.emit("join_room", {
          roomCode: session.roomCode,
          playerName: session.playerName,
          playerId: session.playerId,
          reconnecting: true
        });
      }
    };

    const handleDisconnect = () => {
      setIsReconnecting(true);
    };

    const handleRoomPayload = (payload) => {
      setRoom(payload.room);
      setPlayerId(payload.playerId);
      if (payload.playerName) {
        setPlayerName(payload.playerName);
      }
      setStatus("connected");
    };

    const handleBoardUpdate = (payload) => {
      setRoom(payload.room);
    };

    const handleBingoProgress = (payload) => {
      setRoom(payload.room);
      if (payload.message) {
        toast(payload.message);
      }
    };

    const handleWin = (payload) => {
      setRoom(payload.room);
      setWinnerState({
        winners: payload.winners,
        restartAt: payload.restartInMs ? Date.now() + payload.restartInMs : null,
        finalStandings: payload.finalStandings || [],
        matchComplete: Boolean(payload.matchComplete)
      });
      toast.success(payload.winners.length > 1 ? "Multiple winners!" : `${payload.winners[0].name} won!`);
    };

    const handleGameOver = (payload) => {
      setRoom(payload.room);
      setWinnerState({
        winners: payload.winners,
        restartAt: payload.restartAt,
        finalStandings: payload.finalStandings || [],
        matchComplete: Boolean(payload.matchComplete)
      });
    };

    const handleGameStarted = (payload) => {
      setWinnerState({ winners: [], restartAt: null, finalStandings: [], matchComplete: false });
      setRoom(payload.room);
      toast.success(payload.isRestart ? "New round started automatically." : "Game started!");
    };

    const handleError = (payload) => {
      if (payload.message === "Room not found.") {
        leaveSession();
      }
      toast.error(payload.message);
    };

    const handleHostChanged = (payload) => {
      setRoom(payload.room);
      toast(payload.message || "Host updated.");
    };

    const handleSettingsUpdated = ({ room: nextRoom }) => {
      setRoom(nextRoom);
      toast.success("Match settings updated.");
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("room_created", handleRoomPayload);
    socket.on("room_joined", handleRoomPayload);
    socket.on("player_joined", ({ room: nextRoom, message }) => {
      setRoom(nextRoom);
      if (message) toast(message);
    });
    socket.on("game_started", handleGameStarted);
    socket.on("board_updated", handleBoardUpdate);
    socket.on("bingo_progress", handleBingoProgress);
    socket.on("player_won", handleWin);
    socket.on("game_over", handleGameOver);
    socket.on("room_settings_updated", handleSettingsUpdated);
    socket.on("host_transferred", handleHostChanged);
    socket.on("error_message", handleError);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("room_created", handleRoomPayload);
      socket.off("room_joined", handleRoomPayload);
      socket.off("player_joined");
      socket.off("game_started", handleGameStarted);
      socket.off("board_updated", handleBoardUpdate);
      socket.off("bingo_progress", handleBingoProgress);
      socket.off("player_won", handleWin);
      socket.off("game_over", handleGameOver);
      socket.off("room_settings_updated", handleSettingsUpdated);
      socket.off("host_transferred", handleHostChanged);
      socket.off("error_message", handleError);
    };
  }, []);

  const ensureConnection = () => {
    if (!socket.connected) {
      socket.connect();
    }
  };

  const createRoom = ({ name }) => {
    ensureConnection();
    setPlayerName(name);
    socket.emit("create_room", { playerName: name });
  };

  const joinRoom = ({ roomCode, name, existingPlayerId }) => {
    ensureConnection();
    setPlayerName(name);
    socket.emit("join_room", {
      roomCode,
      playerName: name,
      playerId: existingPlayerId || playerId
    });
  };

  const startGame = () => socket.emit("start_game");
  const markNumber = (value) => socket.emit("mark_number", { value });
  const signalReady = () => socket.emit("player_ready");
  const updateRoomSettings = (settings) => socket.emit("update_room_settings", settings);

  const leaveSession = () => {
    localStorage.removeItem(STORAGE_KEY);
    reconnectPayloadRef.current = null;
    setRoom(null);
    setPlayerId(null);
    setPlayerName("");
  };

  return (
    <GameContext.Provider
      value={{
        room,
        playerId,
        playerName,
        status,
        isReconnecting,
        winnerState,
        createRoom,
        joinRoom,
        startGame,
        markNumber,
        signalReady,
        updateRoomSettings,
        leaveSession
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
