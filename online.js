import { PartySocket } from "https://esm.sh/partysocket";

const PARTY_NAME = "game-server";
const RATE_CAPACITY = 12;
const RATE_REFILL_PER_SEC = 12;

function getHost(overrideHost) {
  return overrideHost || window.ASBGHM_PARTY_HOST || window.location.origin;
}

function getPlayerId() {
  let id = localStorage.getItem("asbghm_player_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("asbghm_player_id", id);
  }
  return id;
}

export function generateRoomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  let code = "";
  for (const b of bytes) code += alphabet[b % alphabet.length];
  return code;
}

export function normalizeRoomCode(code) {
  return String(code || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function getRoomFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return normalizeRoomCode(params.get("room") || "");
}

export function setRoomInUrl(code) {
  const url = new URL(window.location.href);
  url.searchParams.set("room", code);
  window.history.replaceState(null, "", url.toString());
}

/**
 * Connect to a PartyServer room.
 *
 * @param {object} options
 * @param {string} options.room       Room code, e.g. "ABC123"
 * @param {string} options.name       Player display name
 * @param {string} [options.host]     Worker URL; defaults to ASBGHM_PARTY_HOST or current origin
 * @param {(state: object) => void} [options.onState]
 * @param {(event: object) => void} [options.onEvent]
 * @param {(message: string) => void} [options.onError]
 * @param {() => void} [options.onOpen]
 */
export function connectOnlineRoom({
  room,
  name = "لاعب",
  host,
  onState,
  onEvent,
  onError,
  onOpen
}) {
  const roomCode = normalizeRoomCode(room);
  const socket = new PartySocket({
    host: getHost(host),
    party: PARTY_NAME,
    room: roomCode
  });

  let tokens = RATE_CAPACITY;
  let lastRefill = Date.now();

  function allowSend() {
    const now = Date.now();
    tokens = Math.min(
      RATE_CAPACITY,
      tokens + ((now - lastRefill) / 1000) * RATE_REFILL_PER_SEC
    );
    lastRefill = now;
    if (tokens < 1) return false;
    tokens -= 1;
    return true;
  }

  function send(message) {
    if (socket.readyState !== WebSocket.OPEN) return false;
    if (!allowSend()) return false;
    socket.send(JSON.stringify(message));
    return true;
  }

  function join(nextName = name) {
    send({
      type: "join",
      name: nextName,
      playerId: getPlayerId()
    });
  }

  socket.addEventListener("open", () => {
    join(name);
    if (onOpen) onOpen();
  });

  socket.addEventListener("message", (event) => {
    let msg;
    try {
      msg = JSON.parse(event.data);
    } catch {
      return;
    }

    if (msg.type === "state" && onState) onState(msg.state);
    else if (msg.type === "event" && onEvent) onEvent(msg);
    else if (msg.type === "error" && onError) onError(msg.message);
  });

  socket.addEventListener("error", (event) => {
    if (onError) onError("WebSocket error");
  });

  return {
    room: roomCode,
    socket,

    send,

    join,

    setGame(gameType) {
      return send({ type: "set_game", gameType });
    },

    startGame({ game = null, turnSeconds = null } = {}) {
      return send({
        type: "start_game",
        game,
        turnSeconds
      });
    },

    sync({ game, turnPlayerId, turnSeconds } = {}) {
      return send({
        type: "sync",
        game,
        turnPlayerId,
        turnSeconds
      });
    },

    action(action, payload = null) {
      return send({
        type: "action",
        action,
        payload
      });
    },

    endGame() {
      return send({ type: "end_game" });
    },

    close() {
      socket.close();
    }
  };
}

export function createRoom(options) {
  const code = options.room
    ? normalizeRoomCode(options.room)
    : generateRoomCode();

  setRoomInUrl(code);
  return connectOnlineRoom({ ...options, room: code });
}

export function joinRoom(code, options) {
  const roomCode = normalizeRoomCode(code);
  setRoomInUrl(roomCode);
  return connectOnlineRoom({ ...options, room: roomCode });
}

if (typeof window !== "undefined") {
  window.Online = {
    createRoom,
    joinRoom,
    connectOnlineRoom,
    getRoomFromUrl,
    generateRoomCode,
    normalizeRoomCode
  };
}