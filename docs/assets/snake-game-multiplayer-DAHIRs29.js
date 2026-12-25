var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
import { g as O, a as S } from "./gin-DHzzR3IR.js";
const p = 32, I = 3, b = 0, _ = 1, P = 2, C = 3, v = 4, X = 8;
function L(t) {
  const r = t % I, o = Math.floor(t / I), n = r * p, e = o * p;
  return { sx: n, sy: e, sw: p, sh: p };
}
function k(t, r, o, n) {
  let e = r.X - t.X, i = r.Y - t.Y;
  return e > o / 2 ? e -= o : e < -o / 2 && (e += o), i > n / 2 ? i -= n : i < -n / 2 && (i += n), { dx: e, dy: i };
}
const M = Math.PI;
function T(t, r) {
  let o = 0;
  t === 1 && r === 0 ? o = Math.PI / 2 : t === -1 && r === 0 ? o = 3 * Math.PI / 2 : t === 0 && r === 1 ? o = 0 : t === 0 && r === -1 && (o = Math.PI);
  const n = t === 0 && r !== 0;
  return o + M + (n ? Math.PI : 0);
}
function W(t, r) {
  const o = (i, a) => `${i},${a}`, n = /* @__PURE__ */ new Set([o(t.dx, t.dy), o(r.dx, r.dy)]), e = [[[0, -1], [1, 0]], [[1, 0], [0, 1]], [[0, 1], [-1, 0]], [[-1, 0], [0, -1]]];
  for (let i = 0; i < 4; i++) {
    const a = new Set(e[i].map(([s, d]) => o(s, d)));
    if (n.size === 2 && [...n].every((s) => a.has(s))) return i * Math.PI / 2;
  }
  return 0;
}
function G(t, r, o, n, e, i) {
  const a = t.length;
  if (a === 0) return { tileIndex: b, rotation: 0 };
  const s = (i == null ? void 0 : i.food) ?? null;
  if (r === 0) {
    let f = 0, c = 0;
    if (a >= 2) {
      const h = k(t[0], t[1], n, e);
      f = h.dx, c = h.dy;
    } else {
      const h = o;
      f = h === 3 ? 1 : h === 2 ? -1 : 0, c = h === 1 ? 1 : h === 0 ? -1 : 0;
    }
    return { tileIndex: s !== null && t[0].X === s.X && t[0].Y === s.Y ? _ : b, rotation: T(f, c) };
  }
  if (r === a - 1) {
    const f = k(t[a - 1], t[a - 2], n, e);
    return { tileIndex: v, rotation: T(f.dx, f.dy) };
  }
  const d = k(t[r], t[r - 1], n, e), l = k(t[r], t[r + 1], n, e);
  return d.dx === -l.dx && d.dy === -l.dy ? d.dx === 0 ? { tileIndex: C, rotation: Math.PI / 2 } : { tileIndex: C, rotation: 0 } : { tileIndex: P, rotation: W(d, l) };
}
function H(t, r, o, n, e, i, a) {
  const { sx: s, sy: d, sw: l, sh: f } = L(i), c = o + e / 2, u = n + e / 2;
  t.save(), t.imageSmoothingEnabled = false, t.translate(c, u), t.rotate(a), t.drawImage(r, s, d, l, f, -e / 2, -e / 2, e, e), t.restore();
}
function $(t, r, o, n, e) {
  t.save(), t.globalCompositeOperation = "multiply", t.fillStyle = e, t.globalAlpha = 0.45, t.fillRect(r, o, n, n), t.restore();
}
async function F(t, r, o, n, e) {
  const i = new URLSearchParams({ userId: r, username: encodeURIComponent(o) });
  return n !== void 0 && Number.isFinite(n) && i.set("tickMs", String(Math.round(n))), e !== void 0 && e.length > 0 && i.set("password", e), `${S()}/api/snake/ws/${t}?${i.toString()}`;
}
async function Z() {
  try {
    const t = await fetch(`${O()}/api/snake/active-rooms`);
    if (!t.ok) throw new Error("Failed to fetch active rooms");
    return (await t.json()).rooms || [];
  } catch (t) {
    return console.error("Error fetching active rooms:", t), [];
  }
}
function w(t) {
  const r = "/", o = t.replace(/^\//, "");
  return `${r}${o}`;
}
const Q = w("games/snake/snake-promo.png"), z = w("games/snake/snake-background-1.png"), D = w("games/snake/snake-spritesheet-iii.png");
let E = null, y = null;
function K() {
  return E ? Promise.resolve(E) : (y || (y = new Promise((t, r) => {
    const o = new Image();
    o.onload = () => {
      E = o, t(o);
    }, o.onerror = () => r(new Error("Failed to load snake sprite sheet")), o.src = D;
  })), y);
}
K().catch(() => {
});
function x(t) {
  return /^[a-zA-Z0-9_-]+$/.test(t) && t.length > 0 && t.length <= 50;
}
function tt() {
  return `snake_${Math.random().toString(36).substr(2, 9)}`;
}
var B = ((t) => (t[t.Up = 0] = "Up", t[t.Down = 1] = "Down", t[t.Left = 2] = "Left", t[t.Right = 3] = "Right", t))(B || {});
const U = 32, J = 21, R = 32, ot = U * R, rt = J * R;
function et() {
  return [{ X: 12, Y: 10 }, { X: 11, Y: 10 }, { X: 10, Y: 10 }];
}
function nt() {
  return { X: 20, Y: 10 };
}
function st(t, r, o) {
  let n, e = 0;
  const i = 100;
  do
    n = { X: Math.floor(Math.random() * t), Y: Math.floor(Math.random() * r) }, e++;
  while (e < i && o.some((a) => a.X === n.X && a.Y === n.Y));
  return n;
}
function it(t, r, o, n) {
  const e = { ...t[0] };
  switch (r) {
    case 0:
      e.Y -= 1;
      break;
    case 1:
      e.Y += 1;
      break;
    case 2:
      e.X -= 1;
      break;
    case 3:
      e.X += 1;
      break;
  }
  e.X < 0 ? e.X = o - 1 : e.X >= o && (e.X = 0), e.Y < 0 ? e.Y = n - 1 : e.Y >= n && (e.Y = 0);
  const i = t.some((s) => s.X === e.X && s.Y === e.Y);
  return { newSnake: [e, ...t], collided: i };
}
function at(t, r) {
  return t.X === r.X && t.Y === r.Y;
}
function ct(t, r) {
  return { 0: 1, 1: 0, 2: 3, 3: 2 }[t] !== r;
}
const j = { c: "#38bdf8", C: "#e0f2fe", b: "#0e7490", w: "#f1f5f9", s: "#cbd5e1", m: "#94a3b8", d: "#475569", k: "#1e293b", Y: "#fef08a", y: "#f59e0b", o: "#b45309", u: "#78350f", p: "#5c2a0e", a: "#fb923c", A: "#ffedd5", R: "#fca5a5", r: "#ef4444", z: "#601418", t: "#925c2e" }, V = { "low-rock": [".......CC.......", "......CccC......", ".....CccccC.....", "....bccccccb....", "......bccb......", "......bccb......", "................", ".....kkkkkk.....", "...kkwwsssskk...", "..kwwssmmmmddk..", ".kwssmmmsmmdddk.", ".kssmmmmmmddddk.", "kssmmmsmmmmddddk", "ksmmmmmmmmdddddk", "kddddddddddddddk", ".kkkkkkkkkkkkkk."], "overhead-log": [".uuuuuuuuuuuuuu.", "uYYYYYYYYYYYYYYu", "uyyyyyyyyyyyyyyu", "uyyooyyyyooyyyyu", "uoooooooooooooou", "upuuuuuuuuuuuupu", ".pu..........up.", ".pu....aa....up.", ".pu....aa....up.", ".pu..aaaaaa..up.", ".pu...aAAa...up.", ".pu....AA....up.", ".pu....AA....up.", ".pu..........up.", ".pp..........pp.", "................"], stump: [".r............r.", "..rrrrrrrrrrrr..", ".rzzzzzzzzzzzzr.", ".rzRrrrrrrrrRzr.", ".rzrRttttttRrzr.", ".rztrRttttRrtzr.", ".rzttrRttRrttzr.", ".rztttrRRrtttzr.", ".rztttrRRrtttzr.", ".rzttrRttRrttzr.", ".rztrRttttRrtzr.", ".rzrRttttttRrzr.", ".rzRrrrrrrrrRzr.", ".rzzzzzzzzzzzzr.", "..rrrrrrrrrrrr..", ".r............r."] };
function Y(t, r, o, n, e) {
  const i = V[e], a = n / 16;
  t.save(), t.imageSmoothingEnabled = false;
  for (let s = 0; s < 16; s++) {
    const d = i[s];
    for (let l = 0; l < 16; l++) {
      const f = d[l];
      if (f === ".") continue;
      const c = j[f];
      c && (t.fillStyle = c, t.fillRect(Math.round(r + l * a), Math.round(o + s * a), Math.ceil(a), Math.ceil(a)));
    }
  }
  t.restore();
}
function ft(t, r, o = R, n = true) {
  const e = r.boardWidth * o, i = r.boardHeight * o;
  if (t.imageSmoothingEnabled = false, t.fillStyle = "#000000", t.fillRect(0, 0, e, i), n) {
    t.strokeStyle = "#333333", t.lineWidth = 1;
    for (let s = 0; s <= r.boardWidth; s++) t.beginPath(), t.moveTo(s * o, 0), t.lineTo(s * o, i), t.stroke();
    for (let s = 0; s <= r.boardHeight; s++) t.beginPath(), t.moveTo(0, s * o), t.lineTo(e, s * o), t.stroke();
  }
  const a = E;
  if (r.obstacles) for (const s of r.obstacles) Y(t, s.position.X * o, s.position.Y * o, o, s.kind);
  if (r.food) {
    const s = r.food.position.X * o, d = r.food.position.Y * o;
    a ? H(t, a, s, d, o, X, 0) : (t.fillStyle = "#ff0000", t.fillRect(s, d, o, o));
  }
  if (r.snakes.forEach((s) => {
    if (!s.alive) return;
    const d = s.color.toLowerCase() !== "#00ff00";
    s.body.forEach((l, f) => {
      var _a;
      const c = l.X * o, u = l.Y * o;
      let m = u;
      const h = f === 0 && r.stance === "jump", N = f === 1 && r.stance === "jump", A = f === 0 && r.stance === "dig";
      if (h ? (m -= o * 0.16, t.save(), t.fillStyle = "rgba(56, 189, 248, 0.32)", t.beginPath(), t.ellipse(c + o * 0.5, u + o * 0.84, o * 0.42, o * 0.18, 0, 0, Math.PI * 2), t.fill(), t.restore()) : N && (m -= o * 0.06), a) {
        const g = G(s.body, f, s.direction, r.boardWidth, r.boardHeight, { food: ((_a = r.food) == null ? void 0 : _a.position) ?? null });
        t.save(), A && (t.globalAlpha = 0.65), H(t, a, c, m, o, g.tileIndex, g.rotation), t.restore(), d && $(t, c, m, o, s.color);
      } else t.fillStyle = f === 0 ? s.color : s.color + "80", t.fillRect(c, m, o, o), n || (t.strokeStyle = "#ffffff", t.lineWidth = 1, t.strokeRect(c, m, o, o));
      A && (t.save(), t.strokeStyle = "#fb923c", t.lineWidth = 2, t.strokeRect(c + 2, u + 2, o - 4, o - 4), t.fillStyle = "#b45309", t.fillRect(c + o * 0.12, u + o * 0.72, o * 0.22, o * 0.18), t.fillRect(c + o * 0.66, u + o * 0.72, o * 0.22, o * 0.18), t.fillStyle = "#f59e0b", t.fillRect(c + o * 0.36, u + o * 0.78, o * 0.28, o * 0.14), t.restore());
    });
  }), r.stance === "dig" && r.obstacles) for (const s of r.obstacles) s.kind === "overhead-log" && Y(t, s.position.X * o, s.position.Y * o, o, s.kind);
  r.status === "waiting" ? (t.fillStyle = "rgba(0, 0, 0, 0.7)", t.fillRect(0, 0, e, i), t.fillStyle = "#ffffff", t.font = "24px Arial", t.textAlign = "center", t.fillText("Waiting for another player...", e / 2, i / 2)) : r.status === "finished" && (t.fillStyle = "rgba(0, 0, 0, 0.7)", t.fillRect(0, 0, e, i), t.fillStyle = "#ffffff", t.font = "24px Arial", t.textAlign = "center", t.fillText("Game Over!", e / 2, i / 2 - 20), r.winner && t.fillText(`Winner: ${r.winner}`, e / 2, i / 2 + 20));
}
class dt {
  constructor(r, o, n, e, i) {
    __publicField(this, "ws", null);
    __publicField(this, "roomId");
    __publicField(this, "userId");
    __publicField(this, "username");
    __publicField(this, "tickMs");
    __publicField(this, "roomPassword");
    __publicField(this, "reconnectAttempts", 0);
    __publicField(this, "maxReconnectAttempts", 5);
    __publicField(this, "reconnectInterval", 5e3);
    __publicField(this, "gameStateHandlers", []);
    __publicField(this, "connectionHandlers", []);
    __publicField(this, "errorHandlers", []);
    this.roomId = r, this.userId = o, this.username = n, this.tickMs = e, this.roomPassword = i;
  }
  async connect() {
    return new Promise(async (r, o) => {
      try {
        const n = await F(this.roomId, this.userId, this.username, this.tickMs, this.roomPassword);
        console.log("Connecting to snake game:", n), this.ws = new WebSocket(n), this.ws.onopen = () => {
          console.log(`Connected to snake game ${this.roomId} as ${this.username}`), this.reconnectAttempts = 0, this.notifyConnectionHandlers(true), r();
        }, this.ws.onmessage = (e) => {
          try {
            const i = JSON.parse(e.data);
            this.notifyGameStateHandlers(i);
          } catch (i) {
            console.error("Failed to parse WebSocket message:", i);
          }
        }, this.ws.onclose = (e) => {
          console.log(`Disconnected from snake game ${this.roomId}:`, e.code, e.reason), this.notifyConnectionHandlers(false), e.code !== 1e3 && this.reconnectAttempts < this.maxReconnectAttempts && this.attemptReconnect();
        }, this.ws.onerror = (e) => {
          console.error("WebSocket error:", e), this.notifyErrorHandlers(new Error("WebSocket connection error")), o(e);
        };
      } catch (n) {
        console.error("Failed to create WebSocket connection:", n), o(n);
      }
    });
  }
  attemptReconnect() {
    this.reconnectAttempts++;
    const r = this.reconnectInterval * Math.pow(2, this.reconnectAttempts - 1);
    console.log(`Attempting to reconnect to snake game ${this.roomId} in ${r}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`), setTimeout(() => {
      this.connect().catch((o) => {
        console.error("Reconnection failed:", o), this.notifyErrorHandlers(new Error("Failed to reconnect"));
      });
    }, r);
  }
  sendDirection(r) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.error("WebSocket is not connected"), this.notifyErrorHandlers(new Error("WebSocket is not connected"));
      return;
    }
    const n = { direction: { 0: "up", 1: "down", 2: "left", 3: "right" }[r] };
    try {
      this.ws.send(JSON.stringify(n));
    } catch (e) {
      console.error("Failed to send direction:", e), this.notifyErrorHandlers(new Error("Failed to send direction"));
    }
  }
  restartGame() {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.error("WebSocket is not connected"), this.notifyErrorHandlers(new Error("WebSocket is not connected"));
      return;
    }
    const r = { action: "restart" };
    try {
      this.ws.send(JSON.stringify(r));
    } catch (o) {
      console.error("Failed to send restart request:", o), this.notifyErrorHandlers(new Error("Failed to send restart request"));
    }
  }
  disconnect() {
    this.ws && (this.ws.close(1e3, "Client disconnecting"), this.ws = null), this.notifyConnectionHandlers(false);
  }
  isConnected() {
    var _a;
    return ((_a = this.ws) == null ? void 0 : _a.readyState) === WebSocket.OPEN;
  }
  onGameState(r) {
    this.gameStateHandlers.push(r);
  }
  removeGameStateHandler(r) {
    const o = this.gameStateHandlers.indexOf(r);
    o > -1 && this.gameStateHandlers.splice(o, 1);
  }
  onConnection(r) {
    this.connectionHandlers.push(r);
  }
  removeConnectionHandler(r) {
    const o = this.connectionHandlers.indexOf(r);
    o > -1 && this.connectionHandlers.splice(o, 1);
  }
  onError(r) {
    this.errorHandlers.push(r);
  }
  removeErrorHandler(r) {
    const o = this.errorHandlers.indexOf(r);
    o > -1 && this.errorHandlers.splice(o, 1);
  }
  notifyGameStateHandlers(r) {
    this.gameStateHandlers.forEach((o) => {
      try {
        o(r);
      } catch (n) {
        console.error("Error in game state handler:", n);
      }
    });
  }
  notifyConnectionHandlers(r) {
    this.connectionHandlers.forEach((o) => {
      try {
        o(r);
      } catch (n) {
        console.error("Error in connection handler:", n);
      }
    });
  }
  notifyErrorHandlers(r) {
    this.errorHandlers.forEach((o) => {
      try {
        o(r);
      } catch (n) {
        console.error("Error in error handler:", n);
      }
    });
  }
  getConnectionState() {
    if (!this.ws) return "CLOSED";
    switch (this.ws.readyState) {
      case WebSocket.CONNECTING:
        return "CONNECTING";
      case WebSocket.OPEN:
        return "OPEN";
      case WebSocket.CLOSING:
        return "CLOSING";
      case WebSocket.CLOSED:
        return "CLOSED";
      default:
        return "UNKNOWN";
    }
  }
}
export {
  J as B,
  ot as C,
  B as D,
  Q as S,
  nt as a,
  at as b,
  et as c,
  rt as d,
  U as e,
  R as f,
  st as g,
  Y as h,
  ct as i,
  Z as j,
  tt as k,
  K as l,
  it as m,
  dt as n,
  z as o,
  ft as r,
  x as v
};
