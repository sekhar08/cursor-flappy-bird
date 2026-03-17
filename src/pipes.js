"use strict";

import { rand } from "./utils.js";

export function spawnPipe(game, CONFIG) {
  const minGapY = CONFIG.pipeMargin + CONFIG.pipeGap / 2;
  const maxGapY =
    CONFIG.height - CONFIG.groundHeight - CONFIG.pipeMargin - CONFIG.pipeGap / 2;
  const gapY = rand(minGapY, maxGapY);
  game.pipes.push({
    x: CONFIG.width + CONFIG.pipeWidth,
    gapY,
    passed: false,
  });
}

export function updatePipes(game, CONFIG, dt) {
  game.spawnTimer += dt;
  if (game.spawnTimer >= CONFIG.pipeSpawnEvery) {
    game.spawnTimer = 0;
    spawnPipe(game, CONFIG);
  }

  for (const pipe of game.pipes) pipe.x -= CONFIG.pipeSpeed * dt;
  while (game.pipes.length && game.pipes[0].x + CONFIG.pipeWidth < -10) {
    game.pipes.shift();
  }
}

export function updateScore(game, CONFIG) {
  for (const pipe of game.pipes) {
    if (!pipe.passed && pipe.x + CONFIG.pipeWidth < game.bird.x) {
      pipe.passed = true;
      game.score += 1;
    }
  }
}

