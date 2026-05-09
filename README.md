# Multiplayer BINGO Arena

A frontend-focused real-time multiplayer BINGO game for up to 5 players using React, Tailwind CSS, Framer Motion, and Socket.IO.

## Features

- Create and join rooms with a room code or invite link
- Real-time synchronized BINGO gameplay for up to 5 players
- Host-selectable board sizes such as `5x5`, `6x6`, and `7x7`
- Unique boards using random numbers from `1..N²` with no repeats and no free cell
- Turn-based number calling with live board updates
- Round winner and multiple-winner support
- Match scoring across multiple rounds with final leaderboard at match end
- Opponent progress and live score panels
- Host transfer on disconnect
- Reconnecting state on connection drop
- Automatic next-round restart after each completed game

## Tech Stack

Frontend:

- React
- React Router
- Tailwind CSS
- Framer Motion
- Socket.IO Client
- React Hot Toast

Backend:

- Node.js
- Express
- Socket.IO

## Project Structure

```text
src/
├── components/
├── context/
├── hooks/
├── pages/
├── socket/
├── utils/
└── App.jsx

server/
├── rooms/
├── socket/
├── utils/
└── server.js
```

## Setup

### 1. Install frontend dependencies

```bash
npm install
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Run the backend

```bash
cd server
npm run dev
```

### 4. Run the frontend

```bash
npm run dev
```

The React app runs on `http://localhost:5173` by default.

The Socket.IO server runs on `http://localhost:4000` by default.

## Environment

You can override the socket URL in the frontend with a `.env` file:

```bash
VITE_SOCKET_URL=http://localhost:4000
```

## Socket Events

Client to server:

- `create_room`
- `join_room`
- `start_game`
- `mark_number`
- `player_ready`
- `disconnect`

Server to client:

- `room_created`
- `room_joined`
- `player_joined`
- `game_started`
- `board_updated`
- `bingo_progress`
- `player_won`
- `game_over`
- `error_message`

Additional server event:

- `host_transferred`

## Gameplay Notes

- Every player gets a unique shuffled board.
- Boards use unique random values from `1` through `boardSize * boardSize`.
- One called number marks matching tiles on every player board.
- The host can choose board size and total round count in the lobby.
- The game automatically starts the next round 10 seconds after a round winner appears.
- After the final round, the match shows the final score leaderboard.
