import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Pause, RotateCcw, Trophy, Target, Grid3X3 } from "lucide-react";
import {
  BOARD_WIDTH,
  BOARD_HEIGHT,
  CELL_SIZE,
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  createInitialSnake,
  createInitialFood,
  generateFood,
  moveSnake,
  checkFoodCollision,
  isValidDirectionChange,
  renderGame,
  drawObstacleIcon,
  loadSnakeSpriteSheet,
  Direction,
  type Position,
  type SnakeObstacle,
  type SnakeObstacleKind,
  type SnakeStance,
} from "@/games/multiplayer-games/snake/snake-game-multiplayer";
import { SnakePlayBackground } from "@/games/snake/SnakePlayBackground";

interface Snake {
  body: Position[];
  direction: Direction;
  alive: boolean;
}

interface Food {
  position: Position;
}

enum GameStatus {
  Waiting = "waiting",
  Playing = "playing",
  Paused = "paused",
  GameOver = "gameOver",
}

const arcadeFont = "'Press Start 2P', monospace";
const BOOST_MAX = 100;
const BOOST_DRAIN = 10;
const BOOST_REFILL = 5;
const STANCE_MOVES = 4;
const START_OBSTACLE_COUNT = 6;
const OBSTACLE_KINDS: SnakeObstacleKind[] = [
  "low-rock",
  "overhead-log",
  "stump",
];

function occupies(positions: Position[], cell: Position): boolean {
  return positions.some((pos) => pos.X === cell.X && pos.Y === cell.Y);
}

function spawnObstacles(
  count: number,
  blocked: Position[],
  existing: SnakeObstacle[] = [],
  kinds?: SnakeObstacleKind[],
): SnakeObstacle[] {
  const taken = [
    ...blocked,
    ...existing.map((obstacle) => obstacle.position),
  ];
  const next = [...existing];
  let attempts = 0;
  let added = 0;
  while (added < count && attempts < 400) {
    attempts++;
    const position = {
      X: Math.floor(Math.random() * BOARD_WIDTH),
      Y: Math.floor(Math.random() * BOARD_HEIGHT),
    };
    // Keep the top-left BOOST/stance HUD area clear
    if (position.Y === 0 && position.X <= 9) continue;
    if (occupies(taken, position)) continue;
    taken.push(position);
    const kind =
      kinds?.[added] ??
      OBSTACLE_KINDS[Math.floor(Math.random() * OBSTACLE_KINDS.length)];
    next.push({ position, kind });
    added++;
  }
  return next;
}

function createStartingObstacles(snake: Position[], food: Position) {
  const starterKinds: SnakeObstacleKind[] = [
    "low-rock",
    "low-rock",
    "overhead-log",
    "overhead-log",
    "stump",
    "stump",
  ];
  return spawnObstacles(START_OBSTACLE_COUNT, [...snake, food], [], starterKinds);
}

function stanceFromTimers(jumpMoves: number, digMoves: number): SnakeStance {
  if (jumpMoves > 0) return "jump";
  if (digMoves > 0) return "dig";
  return "ground";
}

function hitsObstacle(kind: SnakeObstacleKind, stance: SnakeStance): boolean {
  if (kind === "stump") return true;
  if (kind === "low-rock") return stance !== "jump";
  return stance !== "dig";
}

function ObstacleIconCanvas({
  kind,
  size = 22,
}: {
  kind: SnakeObstacleKind;
  size?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawObstacleIcon(ctx, 0, 0, canvas.width, kind);
  }, [kind]);

  return (
    <canvas
      ref={ref}
      width={32}
      height={32}
      className="shrink-0 rounded bg-black/80"
      style={{
        width: size,
        height: size,
        imageRendering: "pixelated",
      }}
      aria-hidden
    />
  );
}

export default function SnakeSinglePlayerPage() {
  const navigate = useNavigate();

  const [snake, setSnake] = useState<Snake>(() => ({
    body: createInitialSnake(),
    direction: Direction.Right,
    alive: true,
  }));
  const [food, setFood] = useState<Food>(() => ({
    position: createInitialFood(),
  }));
  const [obstacles, setObstacles] = useState<SnakeObstacle[]>(() =>
    createStartingObstacles(createInitialSnake(), createInitialFood()),
  );
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.Waiting);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameSpeed, setGameSpeed] = useState(150);
  const [showGrid, setShowGrid] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [boostMeter, setBoostMeter] = useState(BOOST_MAX);
  const [boostHeld, setBoostHeld] = useState(false);
  const [stance, setStance] = useState<SnakeStance>("ground");
  const [applesEaten, setApplesEaten] = useState(0);
  const [spriteReady, setSpriteReady] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const snakeRef = useRef(snake);
  const foodRef = useRef(food);
  const obstaclesRef = useRef(obstacles);
  const highScoreRef = useRef(highScore);
  const scoreRef = useRef(score);
  const applesEatenRef = useRef(0);
  const boostHeldRef = useRef(false);
  const boostMeterRef = useRef(BOOST_MAX);
  const jumpHeldRef = useRef(false);
  const digHeldRef = useRef(false);
  const jumpMovesRef = useRef(0);
  const digMovesRef = useRef(0);

  snakeRef.current = snake;
  foodRef.current = food;
  obstaclesRef.current = obstacles;
  highScoreRef.current = highScore;
  scoreRef.current = score;

  useEffect(() => {
    void loadSnakeSpriteSheet()
      .then(() => setSpriteReady(true))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const savedHighScore = localStorage.getItem("snake-high-score");
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  const generateFoodPosition = useCallback(
    (occupied: Position[]): Position => {
      return generateFood(BOARD_WIDTH, BOARD_HEIGHT, occupied);
    },
    [],
  );

  const moveSnakeLogic = useCallback(() => {
    if (gameStatus !== GameStatus.Playing) return;

    const boosting = boostHeldRef.current && boostMeterRef.current > 0;
    if (boosting) {
      boostMeterRef.current = Math.max(0, boostMeterRef.current - BOOST_DRAIN);
    } else {
      boostMeterRef.current = Math.min(
        BOOST_MAX,
        boostMeterRef.current + BOOST_REFILL,
      );
    }
    setBoostMeter(boostMeterRef.current);

    let activeStance: SnakeStance;
    if (jumpHeldRef.current) {
      activeStance = "jump";
      jumpMovesRef.current = Math.max(jumpMovesRef.current, 1);
      digMovesRef.current = 0;
    } else if (digHeldRef.current) {
      activeStance = "dig";
      digMovesRef.current = Math.max(digMovesRef.current, 1);
      jumpMovesRef.current = 0;
    } else {
      activeStance = stanceFromTimers(
        jumpMovesRef.current,
        digMovesRef.current,
      );
      if (jumpMovesRef.current > 0) jumpMovesRef.current -= 1;
      if (digMovesRef.current > 0) digMovesRef.current -= 1;
    }
    setStance(activeStance);

    const prevSnake = snakeRef.current;
    const { newSnake, collided } = moveSnake(
      prevSnake.body,
      prevSnake.direction,
      BOARD_WIDTH,
      BOARD_HEIGHT,
    );

    const head = newSnake[0];
    const obstacle = obstaclesRef.current.find(
      (item) => item.position.X === head.X && item.position.Y === head.Y,
    );

    if (collided || (obstacle && hitsObstacle(obstacle.kind, activeStance))) {
      const deadSnake = { ...prevSnake, alive: false };
      snakeRef.current = deadSnake;
      setSnake(deadSnake);
      setGameStatus(GameStatus.GameOver);
      return;
    }

    if (checkFoodCollision(head, foodRef.current.position)) {
      const newScore = scoreRef.current + 10;
      scoreRef.current = newScore;
      setScore(newScore);
      if (newScore > highScoreRef.current) {
        highScoreRef.current = newScore;
        setHighScore(newScore);
        localStorage.setItem("snake-high-score", newScore.toString());
      }

      const nextApples = applesEatenRef.current + 1;
      applesEatenRef.current = nextApples;
      setApplesEaten(nextApples);

      let nextObstacles = obstaclesRef.current;
      if (nextApples % 3 === 0) {
        nextObstacles = spawnObstacles(
          1,
          [...newSnake, foodRef.current.position],
          nextObstacles,
        );
        obstaclesRef.current = nextObstacles;
        setObstacles(nextObstacles);
      }

      const nextFood = generateFoodPosition([
        ...newSnake,
        ...nextObstacles.map((item) => item.position),
      ]);
      foodRef.current = { position: nextFood };
      setFood({ position: nextFood });
      setGameSpeed((prev) => Math.max(80, prev - 5));

      const grownSnake = { ...prevSnake, body: newSnake };
      snakeRef.current = grownSnake;
      setSnake(grownSnake);
      return;
    }

    const newBody = [...newSnake];
    newBody.pop();
    const movedSnake = { ...prevSnake, body: newBody };
    snakeRef.current = movedSnake;
    setSnake(movedSnake);
  }, [gameStatus, generateFoodPosition]);

  const boostingNow =
    gameStatus === GameStatus.Playing && boostHeld && boostMeter > 0;
  const tickMs = boostingNow ? Math.max(40, gameSpeed / 2) : gameSpeed;

  useEffect(() => {
    if (gameStatus === GameStatus.Playing) {
      gameLoopRef.current = setInterval(moveSnakeLogic, tickMs);
    } else if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
      gameLoopRef.current = null;
    }

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [gameStatus, moveSnakeLogic, tickMs]);

  const startGame = useCallback(() => {
    setGameStatus(GameStatus.Playing);
  }, []);

  const togglePause = useCallback(() => {
    if (gameStatus === GameStatus.Playing) {
      setGameStatus(GameStatus.Paused);
    } else if (gameStatus === GameStatus.Paused) {
      setGameStatus(GameStatus.Playing);
    }
  }, [gameStatus]);

  const restartGame = useCallback(() => {
    const body = createInitialSnake();
    const nextFood = createInitialFood();
    const nextObstacles = createStartingObstacles(body, nextFood);
    const freshSnake = {
      body,
      direction: Direction.Right,
      alive: true,
    };
    snakeRef.current = freshSnake;
    setSnake(freshSnake);
    setFood({ position: nextFood });
    setObstacles(nextObstacles);
    foodRef.current = { position: nextFood };
    obstaclesRef.current = nextObstacles;
    scoreRef.current = 0;
    setScore(0);
    setGameSpeed(150);
    setBoostMeter(BOOST_MAX);
    boostMeterRef.current = BOOST_MAX;
    boostHeldRef.current = false;
    setBoostHeld(false);
    jumpHeldRef.current = false;
    digHeldRef.current = false;
    jumpMovesRef.current = 0;
    digMovesRef.current = 0;
    applesEatenRef.current = 0;
    setApplesEaten(0);
    setStance("ground");
    setGameStatus(GameStatus.Waiting);
  }, []);

  const handleKeyPress = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Shift") {
        boostHeldRef.current = true;
        setBoostHeld(true);
        return;
      }

      if (gameStatus === GameStatus.GameOver) return;

      let newDirection: Direction | null = null;

      if (event.code === "Space" || event.key === " ") {
        event.preventDefault();
        if (gameStatus === GameStatus.Waiting) {
          startGame();
        } else if (gameStatus === GameStatus.Paused) {
          setGameStatus(GameStatus.Playing);
        } else if (gameStatus === GameStatus.Playing) {
          jumpHeldRef.current = true;
          digHeldRef.current = false;
          jumpMovesRef.current = STANCE_MOVES;
          digMovesRef.current = 0;
          setStance("jump");
        }
        return;
      }

      if (event.code === "KeyJ" || event.key === "j" || event.key === "J") {
        event.preventDefault();
        if (gameStatus === GameStatus.Playing) {
          jumpHeldRef.current = true;
          digHeldRef.current = false;
          jumpMovesRef.current = STANCE_MOVES;
          digMovesRef.current = 0;
          setStance("jump");
        }
        return;
      }

      if (
        event.code === "KeyK" ||
        event.key === "k" ||
        event.key === "K" ||
        event.key === "Control" ||
        event.code === "ControlLeft" ||
        event.code === "ControlRight"
      ) {
        event.preventDefault();
        if (gameStatus === GameStatus.Playing) {
          digHeldRef.current = true;
          jumpHeldRef.current = false;
          digMovesRef.current = STANCE_MOVES;
          jumpMovesRef.current = 0;
          setStance("dig");
        }
        return;
      }

      switch (event.key) {
        case "ArrowUp":
        case "w":
        case "W":
          event.preventDefault();
          newDirection = Direction.Up;
          break;
        case "ArrowDown":
        case "s":
        case "S":
          event.preventDefault();
          newDirection = Direction.Down;
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          event.preventDefault();
          newDirection = Direction.Left;
          break;
        case "ArrowRight":
        case "d":
        case "D":
          event.preventDefault();
          newDirection = Direction.Right;
          break;
        case "p":
        case "P":
          event.preventDefault();
          togglePause();
          break;
      }

      if (
        newDirection !== null &&
        isValidDirectionChange(snakeRef.current.direction, newDirection)
      ) {
        const updated = { ...snakeRef.current, direction: newDirection };
        snakeRef.current = updated;
        setSnake(updated);
      }
    },
    [gameStatus, startGame, togglePause],
  );

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    if (event.key === "Shift") {
      boostHeldRef.current = false;
      setBoostHeld(false);
    }
    if (
      event.code === "Space" ||
      event.key === " " ||
      event.code === "KeyJ" ||
      event.key === "j" ||
      event.key === "J"
    ) {
      jumpHeldRef.current = false;
    }
    if (
      event.code === "KeyK" ||
      event.key === "k" ||
      event.key === "K" ||
      event.key === "Control" ||
      event.code === "ControlLeft" ||
      event.code === "ControlRight"
    ) {
      digHeldRef.current = false;
    }
  }, []);

  useEffect(() => {
    const handleBlur = () => {
      boostHeldRef.current = false;
      setBoostHeld(false);
      jumpHeldRef.current = false;
      digHeldRef.current = false;
    };
    window.addEventListener("keydown", handleKeyPress);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [handleKeyPress, handleKeyUp]);

  /** Always `"playing"` for renderGame so multiplayer waiting/finished overlays never draw. */
  const renderGameCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const gameState = {
      snakes: [
        {
          id: "single-player",
          body: snake.body,
          direction: snake.direction,
          alive: snake.alive,
          color: "#00ff00",
        },
      ],
      food: { position: food.position },
      boardWidth: BOARD_WIDTH,
      boardHeight: BOARD_HEIGHT,
      status: "playing" as const,
      obstacles,
      stance,
    };

    renderGame(ctx, gameState, CELL_SIZE, showGrid);

    const meterWidth = 148;
    const meterHeight = 12;
    const meterX = 68;
    const meterY = 12;
    ctx.fillStyle = "rgba(0,0,0,0.72)";
    ctx.fillRect(8, 6, meterWidth + 68, meterHeight + 12);
    ctx.strokeStyle = "rgba(250,204,21,0.5)";
    ctx.lineWidth = 1;
    ctx.strokeRect(8.5, 6.5, meterWidth + 67, meterHeight + 11);
    ctx.fillStyle = "#fde047";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("BOOST", 15, meterY + meterHeight / 2 + 0.5);
    ctx.fillStyle = "#262626";
    ctx.fillRect(meterX, meterY, meterWidth, meterHeight);
    ctx.fillStyle = boostMeter > 20 ? "#f5d142" : "#e07030";
    ctx.fillRect(
      meterX,
      meterY,
      meterWidth * (boostMeter / BOOST_MAX),
      meterHeight,
    );

    if (stance !== "ground") {
      const badgeX = meterX + meterWidth + 16;
      ctx.fillStyle =
        stance === "jump" ? "rgba(56,189,248,0.9)" : "rgba(251,146,60,0.9)";
      ctx.fillRect(badgeX, 8, 56, 20);
      ctx.fillStyle = "#000000";
      ctx.font = "bold 11px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(stance === "jump" ? "JUMP" : "DIG", badgeX + 28, 18.5);
    }
    ctx.textBaseline = "alphabetic";

    if (gameStatus === GameStatus.Paused) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      ctx.fillStyle = "#ffffff";
      ctx.font = "24px Arial";
      ctx.textAlign = "center";
      ctx.fillText("PAUSED", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 20);
      ctx.fillText(
        "Press P to Resume",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 + 20,
      );
    } else if (gameStatus === GameStatus.GameOver) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      ctx.fillStyle = "#ffffff";
      ctx.font = "24px Arial";
      ctx.textAlign = "center";
      ctx.fillText("GAME OVER", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 40);
      ctx.font = "16px Arial";
      ctx.fillText(
        `Final Score: ${score}`,
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 - 10,
      );
      ctx.fillText(
        "Press R to Restart",
        CANVAS_WIDTH / 2,
        CANVAS_HEIGHT / 2 + 20,
      );
    }
  }, [
    snake,
    food,
    obstacles,
    stance,
    gameStatus,
    score,
    showGrid,
    boostMeter,
    spriteReady,
  ]);

  useEffect(() => {
    const rafId = requestAnimationFrame(renderGameCanvas);
    return () => cancelAnimationFrame(rafId);
  }, [renderGameCanvas]);

  useEffect(() => {
    const handleRestartKey = (event: KeyboardEvent) => {
      if (event.key === "r" || event.key === "R") {
        if (gameStatus === GameStatus.GameOver) {
          restartGame();
        }
      }
    };

    window.addEventListener("keydown", handleRestartKey);
    return () => window.removeEventListener("keydown", handleRestartKey);
  }, [gameStatus, restartGame]);

  return (
    <div
      className="relative h-screen w-full flex flex-col overflow-hidden bg-black text-white"
      style={{ fontFamily: arcadeFont }}
    >
      <SnakePlayBackground />

      <div className="fixed top-4 right-4 z-[100] flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.currentTarget.blur();
            setIsSidebarOpen((o) => !o);
          }}
          className="bg-gray-700 border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black text-yellow-400 px-4 py-2 transition-colors"
          style={{
            fontSize: "8px",
            fontFamily: arcadeFont,
            boxShadow: "0 0 0 2px #000, inset 0 0 0 1px #000",
          }}
          aria-pressed={isSidebarOpen}
          aria-label={isSidebarOpen ? "Hide panel" : "Show panel"}
        >
          {isSidebarOpen ? "HIDE PANEL" : "SHOW PANEL"}
        </button>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="bg-red-600 border-2 border-red-400 hover:bg-red-500 text-white px-4 py-2 transition-colors"
          style={{
            fontSize: "8px",
            fontFamily: arcadeFont,
            boxShadow: "0 0 0 2px #000, inset 0 0 0 1px #000",
          }}
          aria-label="Back to games"
        >
          BACK
        </button>
      </div>

      <div
        className={`relative z-10 flex flex-1 min-h-0 pt-14 ${isSidebarOpen ? "lg:flex-row lg:items-stretch lg:gap-0" : "flex-col items-stretch"}`}
      >
        <div
          className={`flex min-h-0 flex-1 flex-col px-3 pb-3 ${isSidebarOpen ? "lg:min-w-0 lg:flex-1" : ""}`}
        >
          <div className="mb-2 flex shrink-0 flex-wrap items-center justify-between gap-3 pl-16 pr-1">
            <div
              className="flex flex-wrap items-center gap-3 rounded border border-yellow-400/40 bg-black/75 px-2.5 py-1 text-gray-200"
              style={{ fontSize: "8px" }}
            >
              <span className="flex items-center gap-1.5 text-sky-300">
                <ObstacleIconCanvas kind="low-rock" size={18} />
                <span>JUMP (J/SPC)</span>
              </span>
              <span className="flex items-center gap-1.5 text-amber-300">
                <ObstacleIconCanvas kind="overhead-log" size={18} />
                <span>DIG (K/CTRL)</span>
              </span>
              <span className="flex items-center gap-1.5 text-red-400">
                <ObstacleIconCanvas kind="stump" size={18} />
                <span>AVOID</span>
              </span>
            </div>
            <div
              className="flex items-center gap-2 text-yellow-400"
              style={{ fontSize: "10px", textShadow: "2px 2px 0 #000" }}
            >
              <Trophy className="h-4 w-4 shrink-0 text-yellow-500" />
              <span>HIGH {highScore}</span>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
            <div
              className="relative mx-auto w-full max-w-full overflow-hidden rounded-lg border-4 border-yellow-400 bg-black/90"
              style={{
                boxShadow:
                  "0 0 0 4px rgba(0,0,0,0.5), inset 0 0 0 2px rgba(0,0,0,0.8)",
                width: `min(100%, calc((100vh - 8rem) * ${CANVAS_WIDTH} / ${CANVAS_HEIGHT}))`,
                aspectRatio: `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}`,
              }}
            >
              <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                className="block h-full w-full"
                style={{
                  imageRendering: "pixelated",
                }}
              />

              {gameStatus === GameStatus.Waiting && (
                <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/70 px-4">
                  <p
                    className="text-center text-yellow-300"
                    style={{ fontSize: "10px", textShadow: "2px 2px 0 #000" }}
                  >
                    READY
                  </p>
                  <button
                    type="button"
                    onClick={startGame}
                    className="border-4 border-yellow-400 bg-green-600 px-10 py-5 text-black transition-colors hover:bg-green-500"
                    style={{
                      fontSize: "14px",
                      fontFamily: arcadeFont,
                      boxShadow: "0 0 0 4px #000, inset 0 0 0 2px #000",
                    }}
                  >
                    START
                  </button>
                  <p
                    className="text-center text-gray-400"
                    style={{ fontSize: "8px" }}
                  >
                    OR PRESS SPACE
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {isSidebarOpen && (
          <aside
            className="w-full shrink-0 overflow-y-auto border-t-4 border-yellow-400 bg-black p-4 lg:w-96 lg:border-l-4 lg:border-t-0"
            style={{ boxShadow: "inset 4px 0 8px rgba(0,0,0,0.5)" }}
          >
            <div
              className="mb-4 border-4 border-yellow-400 bg-gray-900"
              style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.8)" }}
            >
              <div className="border-b-4 border-yellow-400 bg-yellow-400 px-3 py-2">
                <h2
                  className="font-bold text-black"
                  style={{ fontSize: "10px", fontFamily: arcadeFont }}
                >
                  SNAKE — SINGLE
                </h2>
              </div>

              <div className="space-y-3 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge
                    variant={
                      gameStatus === GameStatus.Playing
                        ? "default"
                        : gameStatus === GameStatus.Paused
                          ? "secondary"
                          : gameStatus === GameStatus.GameOver
                            ? "destructive"
                            : "outline"
                    }
                    className="shrink-0 text-xs"
                  >
                    {gameStatus === GameStatus.Playing
                      ? "PLAYING"
                      : gameStatus === GameStatus.Paused
                        ? "PAUSED"
                        : gameStatus === GameStatus.GameOver
                          ? "GAME OVER"
                          : "READY"}
                  </Badge>
                  <div className="flex flex-wrap gap-1">
                    {gameStatus === GameStatus.Waiting && (
                      <Button
                        onClick={startGame}
                        size="sm"
                        className="border-2 border-yellow-400 bg-green-600 text-white hover:bg-green-500"
                        style={{ fontSize: "8px", fontFamily: arcadeFont }}
                      >
                        <Play className="mr-1 h-3 w-3" />
                        START
                      </Button>
                    )}
                    {gameStatus === GameStatus.Playing && (
                      <Button
                        onClick={togglePause}
                        variant="secondary"
                        size="sm"
                        style={{ fontSize: "8px", fontFamily: arcadeFont }}
                      >
                        <Pause className="mr-1 h-3 w-3" />
                        PAUSE
                      </Button>
                    )}
                    {gameStatus === GameStatus.Paused && (
                      <Button
                        onClick={togglePause}
                        size="sm"
                        className="border-2 border-yellow-400"
                        style={{ fontSize: "8px", fontFamily: arcadeFont }}
                      >
                        <Play className="mr-1 h-3 w-3" />
                        RESUME
                      </Button>
                    )}
                    {gameStatus === GameStatus.GameOver && (
                      <Button
                        onClick={restartGame}
                        size="sm"
                        style={{ fontSize: "8px", fontFamily: arcadeFont }}
                      >
                        <RotateCcw className="mr-1 h-3 w-3" />
                        RESTART
                      </Button>
                    )}
                  </div>
                </div>

                <div
                  className="border-2 border-gray-600 bg-black/80 p-3"
                  style={{ boxShadow: "0 0 0 2px #000" }}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-yellow-200">
                      <Grid3X3 className="h-3 w-3" />
                      <span style={{ fontSize: "8px" }}>GRID</span>
                    </div>
                    <Button
                      variant={showGrid ? "default" : "outline"}
                      size="sm"
                      onClick={() => setShowGrid(!showGrid)}
                      className="h-7 px-2"
                      style={{ fontSize: "8px", fontFamily: arcadeFont }}
                    >
                      {showGrid ? "ON" : "OFF"}
                    </Button>
                  </div>
                </div>

                <div
                  className="border-2 border-gray-600 bg-black/80 p-3"
                  style={{ boxShadow: "0 0 0 2px #000" }}
                >
                  <div
                    className="mb-2 text-yellow-400"
                    style={{ fontSize: "8px" }}
                  >
                    STATS
                  </div>
                  <div className="space-y-1" style={{ fontSize: "8px" }}>
                    <div className="flex justify-between gap-2 text-gray-300">
                      <span className="flex items-center gap-1">
                        <Target className="h-3 w-3 text-green-400" />
                        SCORE
                      </span>
                      <span className="font-bold text-green-400">{score}</span>
                    </div>
                    <div className="flex justify-between gap-2 text-gray-300">
                      <span className="flex items-center gap-1">
                        <Trophy className="h-3 w-3 text-yellow-500" />
                        HIGH
                      </span>
                      <span className="font-bold text-yellow-400">
                        {highScore}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>LEN</span>
                      <span>{snake.body.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>SPD</span>
                      <span>{Math.round((150 - gameSpeed) / 7)}/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span>BOOST</span>
                      <span>{Math.round(boostMeter)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>APPLES</span>
                      <span>{applesEaten}</span>
                    </div>
                  </div>
                </div>

                <div
                  className="border-2 border-gray-600 bg-black/80 p-3"
                  style={{ boxShadow: "0 0 0 2px #000" }}
                >
                  <div
                    className="mb-2 text-yellow-400"
                    style={{ fontSize: "8px" }}
                  >
                    HOW TO PLAY
                  </div>
                  <div className="space-y-1 text-gray-300" style={{ fontSize: "8px" }}>
                    <p>ARROWS / WASD — MOVE</p>
                    <p>SHIFT — BOOST</p>
                    <p>J / SPACE — JUMP</p>
                    <p>K / CTRL — DIG</p>
                    <p>EAT APPLES — GROW</p>
                    <p>WALLS WRAP</p>
                    <p>P — PAUSE</p>
                    <p>R — RESTART (GAME OVER)</p>
                    <div className="mt-2 space-y-1.5 border-t border-gray-700 pt-2">
                      <div className="flex items-center gap-2 text-sky-300">
                        <ObstacleIconCanvas kind="low-rock" size={22} />
                        <span>ROCK — JUMP OVER</span>
                      </div>
                      <div className="flex items-center gap-2 text-amber-300">
                        <ObstacleIconCanvas kind="overhead-log" size={22} />
                        <span>LOG — DIG UNDER</span>
                      </div>
                      <div className="flex items-center gap-2 text-red-400">
                        <ObstacleIconCanvas kind="stump" size={22} />
                        <span>STUMP — AVOID</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
