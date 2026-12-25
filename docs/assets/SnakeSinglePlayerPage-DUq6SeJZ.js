import { u as Pe, r, j as e } from "./index-DH9hnmVJ.js";
import { B as K } from "./button-CwpozqyT.js";
import { B as De } from "./badge-QywTVXCg.js";
import { D as C, c as le, a as ce, l as Ie, g as Le, m as ze, b as He, i as Fe, r as Ge, C as h, d as m, B as $, e as X, f as Be, h as _e } from "./snake-game-multiplayer-DAHIRs29.js";
import { S as Ke } from "./SnakePlayBackground-DD9cCTAP.js";
import { c as q } from "./createLucideIcon-CDd__9vR.js";
import { R as Ue } from "./rotate-ccw-BXVyDGRk.js";
import { G as We } from "./grid-3x3-DyX_pML-.js";
import "./utils-C7WZTbYS.js";
import "./gin-DHzzR3IR.js";
/**
* @license lucide-react v1.8.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const Ve = [["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }], ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]], Ye = q("pause", Ve);
/**
* @license lucide-react v1.8.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const Je = [["path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z", key: "10ikf1" }]], je = q("play", Je);
/**
* @license lucide-react v1.8.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const $e = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }], ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]], Xe = q("target", $e);
/**
* @license lucide-react v1.8.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
const qe = [["path", { d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978", key: "1n3hpd" }], ["path", { d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978", key: "rfe1zi" }], ["path", { d: "M18 9h1.5a1 1 0 0 0 0-5H18", key: "7xy6bh" }], ["path", { d: "M4 22h16", key: "57wxv0" }], ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }], ["path", { d: "M6 9H4.5a1 1 0 0 1 0-5H6", key: "tex48p" }]], ke = q("trophy", qe), y = "'Press Start 2P', monospace", T = 100, Ze = 10, Qe = 5, ie = 4, et = 6, Re = ["low-rock", "overhead-log", "stump"];
function tt(c, a) {
  return c.some((l) => l.X === a.X && l.Y === a.Y);
}
function Ne(c, a, l = [], f) {
  const g = [...a, ...l.map((i) => i.position)], S = [...l];
  let P = 0, n = 0;
  for (; n < c && P < 400; ) {
    P++;
    const i = { X: Math.floor(Math.random() * X), Y: Math.floor(Math.random() * $) };
    if (i.Y === 0 && i.X <= 9 || tt(g, i)) continue;
    g.push(i);
    const w = (f == null ? void 0 : f[n]) ?? Re[Math.floor(Math.random() * Re.length)];
    S.push({ position: i, kind: w }), n++;
  }
  return S;
}
function ve(c, a) {
  const l = ["low-rock", "low-rock", "overhead-log", "overhead-log", "stump", "stump"];
  return Ne(et, [...c, a], [], l);
}
function st(c, a) {
  return c > 0 ? "jump" : a > 0 ? "dig" : "ground";
}
function rt(c, a) {
  return c === "stump" ? true : c === "low-rock" ? a !== "jump" : a !== "dig";
}
function M({ kind: c, size: a = 22 }) {
  const l = r.useRef(null);
  return r.useEffect(() => {
    const f = l.current;
    if (!f) return;
    const g = f.getContext("2d");
    g && (g.clearRect(0, 0, f.width, f.height), _e(g, 0, 0, f.width, c));
  }, [c]), e.jsx("canvas", { ref: l, width: 32, height: 32, className: "shrink-0 rounded bg-black/80", style: { width: a, height: a, imageRendering: "pixelated" }, "aria-hidden": true });
}
function ht() {
  const c = Pe(), [a, l] = r.useState(() => ({ body: le(), direction: C.Right, alive: true })), [f, g] = r.useState(() => ({ position: ce() })), [S, P] = r.useState(() => ve(le(), ce())), [n, i] = r.useState("waiting"), [w, oe] = r.useState(0), [U, de] = r.useState(0), [Z, fe] = r.useState(150), [D, Ae] = r.useState(false), [A, Ee] = r.useState(false), [I, ue] = r.useState(T), [Oe, W] = r.useState(false), [L, z] = r.useState("ground"), [Ce, xe] = r.useState(0), [Te, Me] = r.useState(false), pe = r.useRef(null), E = r.useRef(null), b = r.useRef(a), H = r.useRef(f), F = r.useRef(S), Q = r.useRef(U), V = r.useRef(w), ee = r.useRef(0), G = r.useRef(false), j = r.useRef(T), k = r.useRef(false), R = r.useRef(false), x = r.useRef(0), p = r.useRef(0);
  b.current = a, H.current = f, F.current = S, Q.current = U, V.current = w, r.useEffect(() => {
    Ie().then(() => Me(true)).catch(() => {
    });
  }, []), r.useEffect(() => {
    const s = localStorage.getItem("snake-high-score");
    s && de(parseInt(s, 10));
  }, []);
  const he = r.useCallback((s) => Le(X, $, s), []), me = r.useCallback(() => {
    if (n !== "playing") return;
    G.current && j.current > 0 ? j.current = Math.max(0, j.current - Ze) : j.current = Math.min(T, j.current + Qe), ue(j.current);
    let t;
    k.current ? (t = "jump", x.current = Math.max(x.current, 1), p.current = 0) : R.current ? (t = "dig", p.current = Math.max(p.current, 1), x.current = 0) : (t = st(x.current, p.current), x.current > 0 && (x.current -= 1), p.current > 0 && (p.current -= 1)), z(t);
    const d = b.current, { newSnake: o, collided: v } = ze(d.body, d.direction, X, $), N = o[0], O = F.current.find((u) => u.position.X === N.X && u.position.Y === N.Y);
    if (v || O && rt(O.kind, t)) {
      const u = { ...d, alive: false };
      b.current = u, l(u), i("gameOver");
      return;
    }
    if (He(N, H.current.position)) {
      const u = V.current + 10;
      V.current = u, oe(u), u > Q.current && (Q.current = u, de(u), localStorage.setItem("snake-high-score", u.toString()));
      const ne = ee.current + 1;
      ee.current = ne, xe(ne);
      let _ = F.current;
      ne % 3 === 0 && (_ = Ne(1, [...o, H.current.position], _), F.current = _, P(_));
      const Se = he([...o, ..._.map((ae) => ae.position)]);
      H.current = { position: Se }, g({ position: Se }), fe((ae) => Math.max(80, ae - 5));
      const we = { ...d, body: o };
      b.current = we, l(we);
      return;
    }
    const B = [...o];
    B.pop();
    const be = { ...d, body: B };
    b.current = be, l(be);
  }, [n, he]), ye = n === "playing" && Oe && I > 0 ? Math.max(40, Z / 2) : Z;
  r.useEffect(() => (n === "playing" ? E.current = setInterval(me, ye) : E.current && (clearInterval(E.current), E.current = null), () => {
    E.current && clearInterval(E.current);
  }), [n, me, ye]);
  const Y = r.useCallback(() => {
    i("playing");
  }, []), J = r.useCallback(() => {
    n === "playing" ? i("paused") : n === "paused" && i("playing");
  }, [n]), te = r.useCallback(() => {
    const s = le(), t = ce(), d = ve(s, t), o = { body: s, direction: C.Right, alive: true };
    b.current = o, l(o), g({ position: t }), P(d), H.current = { position: t }, F.current = d, V.current = 0, oe(0), fe(150), ue(T), j.current = T, G.current = false, W(false), k.current = false, R.current = false, x.current = 0, p.current = 0, ee.current = 0, xe(0), z("ground"), i("waiting");
  }, []), se = r.useCallback((s) => {
    if (s.key === "Shift") {
      G.current = true, W(true);
      return;
    }
    if (n === "gameOver") return;
    let t = null;
    if (s.code === "Space" || s.key === " ") {
      s.preventDefault(), n === "waiting" ? Y() : n === "paused" ? i("playing") : n === "playing" && (k.current = true, R.current = false, x.current = ie, p.current = 0, z("jump"));
      return;
    }
    if (s.code === "KeyJ" || s.key === "j" || s.key === "J") {
      s.preventDefault(), n === "playing" && (k.current = true, R.current = false, x.current = ie, p.current = 0, z("jump"));
      return;
    }
    if (s.code === "KeyK" || s.key === "k" || s.key === "K" || s.key === "Control" || s.code === "ControlLeft" || s.code === "ControlRight") {
      s.preventDefault(), n === "playing" && (R.current = true, k.current = false, p.current = ie, x.current = 0, z("dig"));
      return;
    }
    switch (s.key) {
      case "ArrowUp":
      case "w":
      case "W":
        s.preventDefault(), t = C.Up;
        break;
      case "ArrowDown":
      case "s":
      case "S":
        s.preventDefault(), t = C.Down;
        break;
      case "ArrowLeft":
      case "a":
      case "A":
        s.preventDefault(), t = C.Left;
        break;
      case "ArrowRight":
      case "d":
      case "D":
        s.preventDefault(), t = C.Right;
        break;
      case "p":
      case "P":
        s.preventDefault(), J();
        break;
    }
    if (t !== null && Fe(b.current.direction, t)) {
      const d = { ...b.current, direction: t };
      b.current = d, l(d);
    }
  }, [n, Y, J]), re = r.useCallback((s) => {
    s.key === "Shift" && (G.current = false, W(false)), (s.code === "Space" || s.key === " " || s.code === "KeyJ" || s.key === "j" || s.key === "J") && (k.current = false), (s.code === "KeyK" || s.key === "k" || s.key === "K" || s.key === "Control" || s.code === "ControlLeft" || s.code === "ControlRight") && (R.current = false);
  }, []);
  r.useEffect(() => {
    const s = () => {
      G.current = false, W(false), k.current = false, R.current = false;
    };
    return window.addEventListener("keydown", se), window.addEventListener("keyup", re), window.addEventListener("blur", s), () => {
      window.removeEventListener("keydown", se), window.removeEventListener("keyup", re), window.removeEventListener("blur", s);
    };
  }, [se, re]);
  const ge = r.useCallback(() => {
    const s = pe.current;
    if (!s) return;
    const t = s.getContext("2d");
    if (!t) return;
    const d = { snakes: [{ id: "single-player", body: a.body, direction: a.direction, alive: a.alive, color: "#00ff00" }], food: { position: f.position }, boardWidth: X, boardHeight: $, status: "playing", obstacles: S, stance: L };
    Ge(t, d, Be, D);
    const o = 148, v = 12, N = 68, O = 12;
    if (t.fillStyle = "rgba(0,0,0,0.72)", t.fillRect(8, 6, o + 68, v + 12), t.strokeStyle = "rgba(250,204,21,0.5)", t.lineWidth = 1, t.strokeRect(8.5, 6.5, o + 67, v + 11), t.fillStyle = "#fde047", t.font = "bold 10px monospace", t.textAlign = "left", t.textBaseline = "middle", t.fillText("BOOST", 15, O + v / 2 + 0.5), t.fillStyle = "#262626", t.fillRect(N, O, o, v), t.fillStyle = I > 20 ? "#f5d142" : "#e07030", t.fillRect(N, O, o * (I / T), v), L !== "ground") {
      const B = N + o + 16;
      t.fillStyle = L === "jump" ? "rgba(56,189,248,0.9)" : "rgba(251,146,60,0.9)", t.fillRect(B, 8, 56, 20), t.fillStyle = "#000000", t.font = "bold 11px monospace", t.textAlign = "center", t.textBaseline = "middle", t.fillText(L === "jump" ? "JUMP" : "DIG", B + 28, 18.5);
    }
    t.textBaseline = "alphabetic", n === "paused" ? (t.fillStyle = "rgba(0, 0, 0, 0.7)", t.fillRect(0, 0, h, m), t.fillStyle = "#ffffff", t.font = "24px Arial", t.textAlign = "center", t.fillText("PAUSED", h / 2, m / 2 - 20), t.fillText("Press P to Resume", h / 2, m / 2 + 20)) : n === "gameOver" && (t.fillStyle = "rgba(0, 0, 0, 0.8)", t.fillRect(0, 0, h, m), t.fillStyle = "#ffffff", t.font = "24px Arial", t.textAlign = "center", t.fillText("GAME OVER", h / 2, m / 2 - 40), t.font = "16px Arial", t.fillText(`Final Score: ${w}`, h / 2, m / 2 - 10), t.fillText("Press R to Restart", h / 2, m / 2 + 20));
  }, [a, f, S, L, n, w, D, I, Te]);
  return r.useEffect(() => {
    const s = requestAnimationFrame(ge);
    return () => cancelAnimationFrame(s);
  }, [ge]), r.useEffect(() => {
    const s = (t) => {
      (t.key === "r" || t.key === "R") && n === "gameOver" && te();
    };
    return window.addEventListener("keydown", s), () => window.removeEventListener("keydown", s);
  }, [n, te]), e.jsxs("div", { className: "relative h-screen w-full flex flex-col overflow-hidden bg-black text-white", style: { fontFamily: y }, children: [e.jsx(Ke, {}), e.jsxs("div", { className: "fixed top-4 right-4 z-[100] flex flex-wrap justify-end gap-2", children: [e.jsx("button", { type: "button", onClick: (s) => {
    s.currentTarget.blur(), Ee((t) => !t);
  }, className: "bg-gray-700 border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black text-yellow-400 px-4 py-2 transition-colors", style: { fontSize: "8px", fontFamily: y, boxShadow: "0 0 0 2px #000, inset 0 0 0 1px #000" }, "aria-pressed": A, "aria-label": A ? "Hide panel" : "Show panel", children: A ? "HIDE PANEL" : "SHOW PANEL" }), e.jsx("button", { type: "button", onClick: () => c("/"), className: "bg-red-600 border-2 border-red-400 hover:bg-red-500 text-white px-4 py-2 transition-colors", style: { fontSize: "8px", fontFamily: y, boxShadow: "0 0 0 2px #000, inset 0 0 0 1px #000" }, "aria-label": "Back to games", children: "BACK" })] }), e.jsxs("div", { className: `relative z-10 flex flex-1 min-h-0 pt-14 ${A ? "lg:flex-row lg:items-stretch lg:gap-0" : "flex-col items-stretch"}`, children: [e.jsxs("div", { className: `flex min-h-0 flex-1 flex-col px-3 pb-3 ${A ? "lg:min-w-0 lg:flex-1" : ""}`, children: [e.jsxs("div", { className: "mb-2 flex shrink-0 flex-wrap items-center justify-between gap-3 pl-16 pr-1", children: [e.jsxs("div", { className: "flex flex-wrap items-center gap-3 rounded border border-yellow-400/40 bg-black/75 px-2.5 py-1 text-gray-200", style: { fontSize: "8px" }, children: [e.jsxs("span", { className: "flex items-center gap-1.5 text-sky-300", children: [e.jsx(M, { kind: "low-rock", size: 18 }), e.jsx("span", { children: "JUMP (J/SPC)" })] }), e.jsxs("span", { className: "flex items-center gap-1.5 text-amber-300", children: [e.jsx(M, { kind: "overhead-log", size: 18 }), e.jsx("span", { children: "DIG (K/CTRL)" })] }), e.jsxs("span", { className: "flex items-center gap-1.5 text-red-400", children: [e.jsx(M, { kind: "stump", size: 18 }), e.jsx("span", { children: "AVOID" })] })] }), e.jsxs("div", { className: "flex items-center gap-2 text-yellow-400", style: { fontSize: "10px", textShadow: "2px 2px 0 #000" }, children: [e.jsx(ke, { className: "h-4 w-4 shrink-0 text-yellow-500" }), e.jsxs("span", { children: ["HIGH ", U] })] })] }), e.jsx("div", { className: "relative flex min-h-0 flex-1 items-center justify-center overflow-hidden", children: e.jsxs("div", { className: "relative mx-auto w-full max-w-full overflow-hidden rounded-lg border-4 border-yellow-400 bg-black/90", style: { boxShadow: "0 0 0 4px rgba(0,0,0,0.5), inset 0 0 0 2px rgba(0,0,0,0.8)", width: `min(100%, calc((100vh - 8rem) * ${h} / ${m}))`, aspectRatio: `${h} / ${m}` }, children: [e.jsx("canvas", { ref: pe, width: h, height: m, className: "block h-full w-full", style: { imageRendering: "pixelated" } }), n === "waiting" && e.jsxs("div", { className: "pointer-events-auto absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/70 px-4", children: [e.jsx("p", { className: "text-center text-yellow-300", style: { fontSize: "10px", textShadow: "2px 2px 0 #000" }, children: "READY" }), e.jsx("button", { type: "button", onClick: Y, className: "border-4 border-yellow-400 bg-green-600 px-10 py-5 text-black transition-colors hover:bg-green-500", style: { fontSize: "14px", fontFamily: y, boxShadow: "0 0 0 4px #000, inset 0 0 0 2px #000" }, children: "START" }), e.jsx("p", { className: "text-center text-gray-400", style: { fontSize: "8px" }, children: "OR PRESS SPACE" })] })] }) })] }), A && e.jsx("aside", { className: "w-full shrink-0 overflow-y-auto border-t-4 border-yellow-400 bg-black p-4 lg:w-96 lg:border-l-4 lg:border-t-0", style: { boxShadow: "inset 4px 0 8px rgba(0,0,0,0.5)" }, children: e.jsxs("div", { className: "mb-4 border-4 border-yellow-400 bg-gray-900", style: { boxShadow: "0 4px 12px rgba(0,0,0,0.8)" }, children: [e.jsx("div", { className: "border-b-4 border-yellow-400 bg-yellow-400 px-3 py-2", children: e.jsx("h2", { className: "font-bold text-black", style: { fontSize: "10px", fontFamily: y }, children: "SNAKE \u2014 SINGLE" }) }), e.jsxs("div", { className: "space-y-3 p-3", children: [e.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [e.jsx(De, { variant: n === "playing" ? "default" : n === "paused" ? "secondary" : n === "gameOver" ? "destructive" : "outline", className: "shrink-0 text-xs", children: n === "playing" ? "PLAYING" : n === "paused" ? "PAUSED" : n === "gameOver" ? "GAME OVER" : "READY" }), e.jsxs("div", { className: "flex flex-wrap gap-1", children: [n === "waiting" && e.jsxs(K, { onClick: Y, size: "sm", className: "border-2 border-yellow-400 bg-green-600 text-white hover:bg-green-500", style: { fontSize: "8px", fontFamily: y }, children: [e.jsx(je, { className: "mr-1 h-3 w-3" }), "START"] }), n === "playing" && e.jsxs(K, { onClick: J, variant: "secondary", size: "sm", style: { fontSize: "8px", fontFamily: y }, children: [e.jsx(Ye, { className: "mr-1 h-3 w-3" }), "PAUSE"] }), n === "paused" && e.jsxs(K, { onClick: J, size: "sm", className: "border-2 border-yellow-400", style: { fontSize: "8px", fontFamily: y }, children: [e.jsx(je, { className: "mr-1 h-3 w-3" }), "RESUME"] }), n === "gameOver" && e.jsxs(K, { onClick: te, size: "sm", style: { fontSize: "8px", fontFamily: y }, children: [e.jsx(Ue, { className: "mr-1 h-3 w-3" }), "RESTART"] })] })] }), e.jsx("div", { className: "border-2 border-gray-600 bg-black/80 p-3", style: { boxShadow: "0 0 0 2px #000" }, children: e.jsxs("div", { className: "mb-2 flex items-center justify-between gap-2", children: [e.jsxs("div", { className: "flex items-center gap-2 text-yellow-200", children: [e.jsx(We, { className: "h-3 w-3" }), e.jsx("span", { style: { fontSize: "8px" }, children: "GRID" })] }), e.jsx(K, { variant: D ? "default" : "outline", size: "sm", onClick: () => Ae(!D), className: "h-7 px-2", style: { fontSize: "8px", fontFamily: y }, children: D ? "ON" : "OFF" })] }) }), e.jsxs("div", { className: "border-2 border-gray-600 bg-black/80 p-3", style: { boxShadow: "0 0 0 2px #000" }, children: [e.jsx("div", { className: "mb-2 text-yellow-400", style: { fontSize: "8px" }, children: "STATS" }), e.jsxs("div", { className: "space-y-1", style: { fontSize: "8px" }, children: [e.jsxs("div", { className: "flex justify-between gap-2 text-gray-300", children: [e.jsxs("span", { className: "flex items-center gap-1", children: [e.jsx(Xe, { className: "h-3 w-3 text-green-400" }), "SCORE"] }), e.jsx("span", { className: "font-bold text-green-400", children: w })] }), e.jsxs("div", { className: "flex justify-between gap-2 text-gray-300", children: [e.jsxs("span", { className: "flex items-center gap-1", children: [e.jsx(ke, { className: "h-3 w-3 text-yellow-500" }), "HIGH"] }), e.jsx("span", { className: "font-bold text-yellow-400", children: U })] }), e.jsxs("div", { className: "flex justify-between", children: [e.jsx("span", { children: "LEN" }), e.jsx("span", { children: a.body.length })] }), e.jsxs("div", { className: "flex justify-between", children: [e.jsx("span", { children: "SPD" }), e.jsxs("span", { children: [Math.round((150 - Z) / 7), "/10"] })] }), e.jsxs("div", { className: "flex justify-between", children: [e.jsx("span", { children: "BOOST" }), e.jsx("span", { children: Math.round(I) })] }), e.jsxs("div", { className: "flex justify-between", children: [e.jsx("span", { children: "APPLES" }), e.jsx("span", { children: Ce })] })] })] }), e.jsxs("div", { className: "border-2 border-gray-600 bg-black/80 p-3", style: { boxShadow: "0 0 0 2px #000" }, children: [e.jsx("div", { className: "mb-2 text-yellow-400", style: { fontSize: "8px" }, children: "HOW TO PLAY" }), e.jsxs("div", { className: "space-y-1 text-gray-300", style: { fontSize: "8px" }, children: [e.jsx("p", { children: "ARROWS / WASD \u2014 MOVE" }), e.jsx("p", { children: "SHIFT \u2014 BOOST" }), e.jsx("p", { children: "J / SPACE \u2014 JUMP" }), e.jsx("p", { children: "K / CTRL \u2014 DIG" }), e.jsx("p", { children: "EAT APPLES \u2014 GROW" }), e.jsx("p", { children: "WALLS WRAP" }), e.jsx("p", { children: "P \u2014 PAUSE" }), e.jsx("p", { children: "R \u2014 RESTART (GAME OVER)" }), e.jsxs("div", { className: "mt-2 space-y-1.5 border-t border-gray-700 pt-2", children: [e.jsxs("div", { className: "flex items-center gap-2 text-sky-300", children: [e.jsx(M, { kind: "low-rock", size: 22 }), e.jsx("span", { children: "ROCK \u2014 JUMP OVER" })] }), e.jsxs("div", { className: "flex items-center gap-2 text-amber-300", children: [e.jsx(M, { kind: "overhead-log", size: 22 }), e.jsx("span", { children: "LOG \u2014 DIG UNDER" })] }), e.jsxs("div", { className: "flex items-center gap-2 text-red-400", children: [e.jsx(M, { kind: "stump", size: 22 }), e.jsx("span", { children: "STUMP \u2014 AVOID" })] })] })] })] })] })] }) })] })] });
}
export {
  ht as default
};
