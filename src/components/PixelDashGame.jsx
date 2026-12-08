import { useEffect, useRef, useState, useCallback } from 'react';
import { RotateCcw, Trophy, Coins, ArrowUp, Play } from 'lucide-react';
import './PixelDashGame.css';

const BEST_SCORE_KEY = 'pixel_dash_best_score';
const CANVAS_W = 840;
const CANVAS_H = 380;
const GROUND_Y = 312;

export default function PixelDashGame() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  const [gameState, setGameState] = useState('ready'); // 'ready' | 'playing' | 'gameover'
  const [score, setScore] = useState(0);
  const [coinsCount, setCoinsCount] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
    } catch {
      return 0;
    }
  });

  // Mutable simulation state inside ref for 60fps loop
  const simRef = useRef({
    status: 'ready',
    speed: 320,
    score: 0,
    coins: 0,
    distanceAcc: 0,
    spawnTimer: 1.1,
    coinTimer: 0.7,
    bgOffset1: 0,
    bgOffset2: 0,
    groundOffset: 0,
    animTime: 0,
    player: {
      x: 96,
      y: GROUND_Y - 44,
      w: 36,
      h: 44,
      vy: 0,
      onGround: true,
    },
    obstacles: [],
    collectibles: [],
    popups: [],
  });

  const resetSimulation = useCallback(() => {
    simRef.current = {
      status: 'playing',
      speed: 330,
      score: 0,
      coins: 0,
      distanceAcc: 0,
      spawnTimer: 1.0,
      coinTimer: 0.55,
      bgOffset1: 0,
      bgOffset2: 0,
      groundOffset: 0,
      animTime: 0,
      player: {
        x: 96,
        y: GROUND_Y - 44,
        w: 36,
        h: 44,
        vy: 0,
        onGround: true,
      },
      obstacles: [],
      collectibles: [],
      popups: [],
    };
    setScore(0);
    setCoinsCount(0);
    setGameState('playing');
  }, []);

  const triggerJump = useCallback(() => {
    const sim = simRef.current;
    if (sim.status === 'ready') {
      resetSimulation();
      simRef.current.player.vy = -640;
      simRef.current.player.onGround = false;
      return;
    }
    if (sim.status === 'gameover') {
      resetSimulation();
      return;
    }
    if (sim.status === 'playing' && sim.player.onGround) {
      sim.player.vy = -640;
      sim.player.onGround = false;
    }
  }, [resetSimulation]);

  // Keyboard controls (Spacebar & Up Arrow)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        triggerJump();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerJump]);

  // Main Canvas Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let lastTime = performance.now();

    const drawPixelCloud = (x, y, scale = 1) => {
      ctx.fillStyle = '#FFF8E7';
      ctx.strokeStyle = '#141B2D';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(x, y, 74 * scale, 24 * scale, 10 * scale);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(x + 16 * scale, y - 12 * scale, 36 * scale, 18 * scale, 8 * scale);
      ctx.fill();
      ctx.stroke();
    };

    const drawScene = () => {
      const sim = simRef.current;

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      sky.addColorStop(0, '#3B9AE1');
      sky.addColorStop(0.55, '#6EC6FF');
      sky.addColorStop(1, '#B8E6FE');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, CANVAS_W, GROUND_Y);

      // Sun
      ctx.fillStyle = '#FFD166';
      ctx.strokeStyle = '#141B2D';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(735, 68, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Parallax Clouds (Layer 1)
      for (let i = 0; i < 4; i++) {
        const cx = ((i * 250 - sim.bgOffset1) % (CANVAS_W + 180) + (CANVAS_W + 180)) % (CANVAS_W + 180) - 90;
        const cy = 48 + (i % 2) * 38;
        drawPixelCloud(cx, cy, i % 2 === 0 ? 1 : 0.8);
      }

      // Parallax Hills (Layer 2)
      for (let i = 0; i < 5; i++) {
        const hx = ((i * 230 - sim.bgOffset2) % (CANVAS_W + 230) + (CANVAS_W + 230)) % (CANVAS_W + 230) - 115;
        ctx.fillStyle = i % 2 === 0 ? '#8CE08A' : '#52C478';
        ctx.strokeStyle = '#141B2D';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(hx + 75, GROUND_Y, 78, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
      }

      // Ground Track
      ctx.fillStyle = '#8CE08A';
      ctx.fillRect(0, GROUND_Y, CANVAS_W, 14);
      ctx.fillStyle = '#A47148';
      ctx.fillRect(0, GROUND_Y + 14, CANVAS_W, CANVAS_H - (GROUND_Y + 14));

      // Ground top border
      ctx.fillStyle = '#141B2D';
      ctx.fillRect(0, GROUND_Y - 2, CANVAS_W, 4);

      // Ground pixel tiles
      ctx.fillStyle = '#825634';
      for (let x = -(sim.groundOffset % 48); x < CANVAS_W; x += 48) {
        ctx.fillRect(x, GROUND_Y + 24, 24, 10);
      }

      // Collectible Gold Coins
      sim.collectibles.forEach((coin) => {
        const bob = Math.sin(sim.animTime * 6 + coin.x * 0.05) * 4;
        const cy = coin.y + bob;
        ctx.fillStyle = '#FFD166';
        ctx.strokeStyle = '#141B2D';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(coin.x, cy, coin.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FF9F1C';
        ctx.fillRect(coin.x - 3, cy - 6, 6, 12);
      });

      // Obstacles (Pixel Crate / Spike Block)
      sim.obstacles.forEach((obs) => {
        if (obs.kind === 'spike') {
          ctx.fillStyle = '#FF5E7E';
          ctx.strokeStyle = '#141B2D';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(obs.x, obs.y + obs.h);
          ctx.lineTo(obs.x + obs.w / 2, obs.y);
          ctx.lineTo(obs.x + obs.w, obs.y + obs.h);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = '#FF7B38';
          ctx.strokeStyle = '#141B2D';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 6);
          ctx.fill();
          ctx.stroke();
          // Crate cross detail
          ctx.fillStyle = '#141B2D';
          ctx.fillRect(obs.x + 8, obs.y + 8, obs.w - 16, 4);
        }
      });

      // Player Pixel Character
      const p = sim.player;
      const legSwing = p.onGround ? Math.sin(sim.animTime * 16) * 5 : 4;

      // Shadow
      const shadowScale = Math.max(0.4, 1 - (GROUND_Y - (p.y + p.h)) / 180);
      ctx.fillStyle = 'rgba(20, 27, 45, 0.22)';
      ctx.beginPath();
      ctx.ellipse(p.x + p.w / 2, GROUND_Y + 4, 16 * shadowScale, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Legs
      ctx.fillStyle = '#1F2A44';
      ctx.strokeStyle = '#141B2D';
      ctx.lineWidth = 2.5;
      ctx.fillRect(p.x + 6, p.y + p.h - 10 + (p.onGround ? legSwing * 0.4 : 0), 9, 10);
      ctx.strokeRect(p.x + 6, p.y + p.h - 10 + (p.onGround ? legSwing * 0.4 : 0), 9, 10);
      ctx.fillRect(p.x + 21, p.y + p.h - 10 - (p.onGround ? legSwing * 0.4 : 0), 9, 10);
      ctx.strokeRect(p.x + 21, p.y + p.h - 10 - (p.onGround ? legSwing * 0.4 : 0), 9, 10);

      // Torso
      ctx.fillStyle = '#3B9AE1';
      ctx.beginPath();
      ctx.roundRect(p.x + 3, p.y + 16, p.w - 6, 20, 5);
      ctx.fill();
      ctx.stroke();

      // Head / Helmet
      ctx.fillStyle = '#FF7B38';
      ctx.beginPath();
      ctx.roundRect(p.x + 2, p.y, p.w - 4, 20, 6);
      ctx.fill();
      ctx.stroke();

      // Visor
      ctx.fillStyle = '#FFF8E7';
      ctx.fillRect(p.x + 16, p.y + 6, 14, 7);
      ctx.fillStyle = '#141B2D';
      ctx.fillRect(p.x + 24, p.y + 8, 4, 4);

      // Score Popups
      sim.popups.forEach((pop) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pop.life);
        ctx.font = '700 13px "Press Start 2P", monospace';
        ctx.fillStyle = '#141B2D';
        ctx.fillText(pop.text, pop.x + 2, pop.y + 2);
        ctx.fillStyle = '#FFD166';
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      });
    };

    const tick = (now) => {
      const dt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      const sim = simRef.current;
      sim.animTime += dt;

      if (sim.status === 'playing') {
        // Gradually increase speed
        sim.speed = Math.min(680, sim.speed + dt * 11);

        // Parallax scrolling
        sim.bgOffset1 += sim.speed * 0.14 * dt;
        sim.bgOffset2 += sim.speed * 0.35 * dt;
        sim.groundOffset += sim.speed * dt;

        // Player gravity
        sim.player.vy += 1850 * dt;
        sim.player.y += sim.player.vy * dt;
        if (sim.player.y >= GROUND_Y - sim.player.h) {
          sim.player.y = GROUND_Y - sim.player.h;
          sim.player.vy = 0;
          sim.player.onGround = true;
        }

        // Spawn obstacles
        sim.spawnTimer -= dt;
        if (sim.spawnTimer <= 0) {
          const isTall = Math.random() > 0.55;
          const isSpike = Math.random() > 0.5;
          const w = isSpike ? 34 : 36;
          const h = isTall ? 46 : 34;
          sim.obstacles.push({
            x: CANVAS_W + 30,
            y: GROUND_Y - h,
            w,
            h,
            kind: isSpike ? 'spike' : 'crate',
          });
          const minGap = Math.max(0.72, 1.35 - (sim.speed - 330) / 700);
          sim.spawnTimer = minGap + Math.random() * 0.65;
        }

        // Spawn collectible gold coins
        sim.coinTimer -= dt;
        if (sim.coinTimer <= 0) {
          const highArc = Math.random() > 0.45;
          sim.collectibles.push({
            x: CANVAS_W + 24,
            y: highArc ? GROUND_Y - 102 : GROUND_Y - 36,
            r: 13,
          });
          sim.coinTimer = 0.8 + Math.random() * 0.9;
        }

        // Move obstacles & check collision
        const pBox = {
          x: sim.player.x + 6,
          y: sim.player.y + 4,
          w: sim.player.w - 12,
          h: sim.player.h - 6,
        };

        for (let i = sim.obstacles.length - 1; i >= 0; i--) {
          const obs = sim.obstacles[i];
          obs.x -= sim.speed * dt;

          const oBox = {
            x: obs.x + 5,
            y: obs.y + 5,
            w: obs.w - 10,
            h: obs.h - 6,
          };

          const hit =
            pBox.x < oBox.x + oBox.w &&
            pBox.x + pBox.w > oBox.x &&
            pBox.y < oBox.y + oBox.h &&
            pBox.y + pBox.h > oBox.y;

          if (hit) {
            sim.status = 'gameover';
            setGameState('gameover');
            const finalScore = sim.score;
            setBestScore((prev) => {
              const nextBest = Math.max(prev, finalScore);
              try {
                localStorage.setItem(BEST_SCORE_KEY, String(nextBest));
              } catch {
                // ignore storage errors
              }
              return nextBest;
            });
            break;
          }

          if (obs.x + obs.w < -20) {
            sim.obstacles.splice(i, 1);
          }
        }

        // Move coins & check collection
        for (let i = sim.collectibles.length - 1; i >= 0; i--) {
          const coin = sim.collectibles[i];
          coin.x -= sim.speed * dt;

          const dx = sim.player.x + sim.player.w / 2 - coin.x;
          const dy = sim.player.y + sim.player.h / 2 - coin.y;
          if (Math.hypot(dx, dy) < coin.r + 20) {
            sim.coins += 1;
            sim.score += 10;
            setCoinsCount(sim.coins);
            setScore(sim.score);
            sim.popups.push({ x: coin.x - 12, y: coin.y - 12, text: '+10', life: 1 });
            sim.collectibles.splice(i, 1);
            continue;
          }

          if (coin.x < -25) {
            sim.collectibles.splice(i, 1);
          }
        }

        // Passive distance score
        sim.distanceAcc += dt * 5;
        if (sim.distanceAcc >= 1) {
          const pts = Math.floor(sim.distanceAcc);
          sim.distanceAcc -= pts;
          sim.score += pts;
          setScore(sim.score);
        }

        // Update popups
        for (let i = sim.popups.length - 1; i >= 0; i--) {
          sim.popups[i].y -= 36 * dt;
          sim.popups[i].life -= dt * 1.4;
          if (sim.popups[i].life <= 0) {
            sim.popups.splice(i, 1);
          }
        }
      }

      drawScene();
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="pixel-dash-shell">
      {/* Top Scoreboard HUD */}
      <div className="dash-hud">
        <div className="dash-stat">
          <span className="dash-stat__label">SCORE</span>
          <span className="dash-stat__value">{String(score).padStart(4, '0')}</span>
        </div>
        <div className="dash-stat dash-stat--coins">
          <Coins size={16} />
          <span className="dash-stat__label">COINS</span>
          <span className="dash-stat__value">{coinsCount}</span>
        </div>
        <div className="dash-stat dash-stat--best">
          <Trophy size={16} />
          <span className="dash-stat__label">BEST</span>
          <span className="dash-stat__value">{String(Math.max(bestScore, score)).padStart(4, '0')}</span>
        </div>
      </div>

      {/* Game Canvas Viewport */}
      <div className="dash-canvas-wrap">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="dash-canvas"
          onClick={triggerJump}
        />

        {gameState === 'ready' && (
          <div className="dash-overlay">
            <span className="dash-overlay__tag">PIXEL DASH // ARCADE</span>
            <h2>READY TO RUN?</h2>
            <p>Jump over obstacles, grab gold coins (+10), and beat your best score!</p>
            <button type="button" className="btn-arcade btn-arcade--orange" onClick={triggerJump}>
              <Play size={18} fill="currentColor" />
              <span>Start Game</span>
            </button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="dash-overlay dash-overlay--gameover">
            <span className="dash-overlay__tag dash-overlay__tag--red">GAME OVER</span>
            <h2>CRASHED!</h2>
            <div className="dash-final-scores">
              <div>
                <span>FINAL SCORE</span>
                <strong>{score}</strong>
              </div>
              <div>
                <span>BEST SCORE</span>
                <strong>{bestScore}</strong>
              </div>
            </div>
            <button
              type="button"
              className="btn-arcade btn-arcade--green"
              onClick={resetSimulation}
            >
              <RotateCcw size={18} />
              <span>Play Again</span>
            </button>
          </div>
        )}
      </div>

      {/* Controls Bar (Desktop Hint + Mobile Touch Jump Button) */}
      <div className="dash-controls-bar">
        <p className="dash-controls-hint">
          Desktop: Press <kbd>SPACE</kbd> or <kbd>↑</kbd> to Jump • Mobile: Tap screen or button
        </p>
        <button
          type="button"
          className="btn-arcade btn-arcade--orange dash-jump-btn"
          onPointerDown={(e) => {
            e.preventDefault();
            triggerJump();
          }}
        >
          <ArrowUp size={18} strokeWidth={3} />
          <span>JUMP</span>
        </button>
      </div>
    </div>
  );
}
