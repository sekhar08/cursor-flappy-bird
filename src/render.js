"use strict";

import { clamp } from "./utils.js";

function roundRect(ctx2d, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, Math.min(w, h) / 2));
  ctx2d.beginPath();
  ctx2d.moveTo(x + rr, y);
  ctx2d.arcTo(x + w, y, x + w, y + h, rr);
  ctx2d.arcTo(x + w, y + h, x, y + h, rr);
  ctx2d.arcTo(x, y + h, x, y, rr);
  ctx2d.arcTo(x, y, x + w, y, rr);
  ctx2d.closePath();
}

function drawBackground(ctx, CONFIG) {
  // Sky handled by CSS background; still clear each frame.
  ctx.clearRect(0, 0, CONFIG.width, CONFIG.height);

  if (CONFIG.groundHeight > 0) {
    ctx.fillStyle = "rgba(24, 55, 35, 0.55)";
    ctx.fillRect(
      0,
      CONFIG.height - CONFIG.groundHeight,
      CONFIG.width,
      CONFIG.groundHeight
    );

    ctx.fillStyle = "rgba(16, 38, 25, 0.65)";
    ctx.fillRect(0, CONFIG.height - CONFIG.groundHeight, CONFIG.width, 10);
  }
}

function drawPipes(ctx, game, CONFIG) {
  const playableH = CONFIG.height - CONFIG.groundHeight;
  for (const pipe of game.pipes) {
    const gapTop = pipe.gapY - CONFIG.pipeGap / 2;
    const gapBottom = pipe.gapY + CONFIG.pipeGap / 2;

    ctx.fillStyle = "#16a34a";
    ctx.fillRect(pipe.x, 0, CONFIG.pipeWidth, gapTop);
    ctx.fillRect(pipe.x, gapBottom, CONFIG.pipeWidth, playableH - gapBottom);

    ctx.fillStyle = "#15803d";
    const lipH = 12;
    ctx.fillRect(pipe.x - 2, gapTop - lipH, CONFIG.pipeWidth + 4, lipH);
    ctx.fillRect(pipe.x - 2, gapBottom, CONFIG.pipeWidth + 4, lipH);
  }
}

function drawBird(ctx, game) {
  const b = game.bird;
  const tilt = clamp(b.vy / 600, -0.55, 0.9);

  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(tilt);

  ctx.fillStyle = "#fbbf24";
  ctx.beginPath();
  ctx.arc(0, 0, b.r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.beginPath();
  ctx.ellipse(-2, 2, b.r * 0.55, b.r * 0.35, -0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(0,0,0,0.65)";
  ctx.beginPath();
  ctx.arc(b.r * 0.35, -b.r * 0.2, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f97316";
  ctx.beginPath();
  ctx.moveTo(b.r * 0.92, 0);
  ctx.lineTo(b.r * 1.55, 3);
  ctx.lineTo(b.r * 1.55, -3);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawScore(ctx, game, CONFIG) {
  ctx.save();
  ctx.font = "700 44px ui-sans-serif, system-ui, -apple-system, Segoe UI";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.lineWidth = 6;
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  const txt = String(game.score);
  ctx.strokeText(txt, CONFIG.width / 2, 18);
  ctx.fillText(txt, CONFIG.width / 2, 18);
  ctx.restore();
}

function drawReadyPrompt(ctx, CONFIG) {
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);

  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "800 34px ui-sans-serif, system-ui";
  ctx.fillText("Flappy Bird", CONFIG.width / 2, CONFIG.height * 0.34);

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = "600 18px ui-sans-serif, system-ui";
  ctx.fillText("Press Space to start", CONFIG.width / 2, CONFIG.height * 0.42);
  ctx.restore();
}

function drawGameOver(ctx, game, CONFIG) {
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);

  const cardW = 310;
  const cardH = 220;
  const cardX = (CONFIG.width - cardW) / 2;
  const cardY = (CONFIG.height - cardH) / 2 - 24;

  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1.2;
  roundRect(ctx, cardX, cardY, cardW, cardH, 18);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.font = "900 34px ui-sans-serif, system-ui";
  ctx.fillText("Game Over", CONFIG.width / 2, cardY + 52);

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = "700 18px ui-sans-serif, system-ui";
  ctx.fillText(`Score: ${game.score}`, CONFIG.width / 2, cardY + 96);

  const btnW = game.restartButton.w;
  const btnH = game.restartButton.h;
  const btnX = (CONFIG.width - btnW) / 2;
  const btnY = cardY + 134;
  game.restartButton.x = btnX;
  game.restartButton.y = btnY;

  ctx.fillStyle = "rgba(255,255,255,0.16)";
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  roundRect(ctx, btnX, btnY, btnW, btnH, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.font = "800 18px ui-sans-serif, system-ui";
  ctx.fillText("Restart", CONFIG.width / 2, btnY + btnH / 2);

  ctx.restore();
}

export function render(ctx, game, CONFIG, STATE) {
  drawBackground(ctx, CONFIG);
  drawPipes(ctx, game, CONFIG);
  drawBird(ctx, game);
  drawScore(ctx, game, CONFIG);

  if (game.state === STATE.READY) drawReadyPrompt(ctx, CONFIG);
  if (game.state === STATE.GAMEOVER) drawGameOver(ctx, game, CONFIG);
}

