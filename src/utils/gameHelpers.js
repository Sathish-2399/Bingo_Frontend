export function buildInviteLink(roomCode) {
  return `${window.location.origin}/?room=${roomCode}`;
}

export function statusTextFromLines(lines) {
  const map = ["", "B", "BI", "BIN", "BING", "BINGO"];
  return map[Math.max(0, Math.min(5, lines))];
}

export function progressText(lines, boardSize) {
  if (lines >= boardSize) {
    return "BINGO";
  }
  if (boardSize === 5) {
    return statusTextFromLines(lines);
  }
  return `${lines}/${boardSize}`;
}

export function isMyTurn(room, playerId) {
  return room?.game?.currentTurnPlayerId === playerId;
}

export function findMe(room, playerId) {
  return room?.players?.find((player) => player.id === playerId) || null;
}
