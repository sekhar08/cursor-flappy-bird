"use strict";

export function bindInput({ canvas, CONFIG, game, flap, restart }) {
  window.addEventListener("keydown", (e) => {
    if (e.code !== "Space") return;
    if (e.repeat) return;
    e.preventDefault();
    flap();
  });

  canvas.addEventListener("click", (e) => {
    if (game.state !== "GAMEOVER") return;

    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * CONFIG.width;
    const my = ((e.clientY - rect.top) / rect.height) * CONFIG.height;

    const b = game.restartButton;
    const inside = mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h;
    if (inside) restart();
  });
}

