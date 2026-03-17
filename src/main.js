"use strict";

import { STATE, createConfig } from "./config.js";
import { createInitialGameState, resetGame } from "./state.js";
import { bindInput } from "./input.js";
import { onFlap, update } from "./game.js";
import { render } from "./render.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const CONFIG = createConfig(canvas);
const game = createInitialGameState(CONFIG, STATE);

function flap() {
  onFlap(game, CONFIG, STATE);
}

bindInput({
  canvas,
  CONFIG,
  game,
  flap,
  restart: () => resetGame(game, CONFIG, STATE, { toReady: true }),
});

function frame(timeMs) {
  if (!game.lastTimeMs) game.lastTimeMs = timeMs;
  let dt = (timeMs - game.lastTimeMs) / 1000;
  game.lastTimeMs = timeMs;
  dt = Math.min(CONFIG.maxDt, dt);

  update(game, CONFIG, STATE, dt);
  render(ctx, game, CONFIG, STATE);
  requestAnimationFrame(frame);
}

resetGame(game, CONFIG, STATE, { toReady: true });
requestAnimationFrame(frame);

