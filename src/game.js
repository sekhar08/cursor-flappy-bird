"use strict";

import { updatePipes, updateScore } from "./pipes.js";
import { checkPipeCollisions } from "./collision.js";

function setGameOver(game, STATE) {
  if (game.state !== STATE.GAMEOVER) game.state = STATE.GAMEOVER;
}

export function onFlap(game, CONFIG, STATE) {
  if (game.state === STATE.GAMEOVER) return;

  if (game.state === STATE.READY) {
    game.state = STATE.PLAYING;
    game.spawnTimer = CONFIG.pipeSpawnEvery; // spawn first pipe quickly
  }

  game.bird.vy = CONFIG.jumpVelocity;
}

export function update(game, CONFIG, STATE, dt) {
  if (game.state !== STATE.PLAYING) return;

  game.bird.vy += CONFIG.gravity * dt;
  game.bird.y += game.bird.vy * dt;

  // Screen edges
  if (game.bird.y - game.bird.r <= 0) setGameOver(game, STATE);
  if (game.bird.y + game.bird.r >= CONFIG.height) setGameOver(game, STATE);

  updatePipes(game, CONFIG, dt);

  if (checkPipeCollisions(game, CONFIG)) {
    setGameOver(game, STATE);
    return;
  }

  updateScore(game, CONFIG);
}

