"use strict";

export function createInitialGameState(CONFIG, STATE) {
  return {
    state: STATE.READY,
    score: 0,
    lastTimeMs: 0,
    spawnTimer: 0,
    bird: {
      x: 120,
      y: CONFIG.height * 0.42,
      r: CONFIG.birdRadius,
      vy: 0,
    },
    pipes: [],
    restartButton: {
      x: 0,
      y: 0,
      w: 180,
      h: 48,
    },
  };
}

export function resetGame(game, CONFIG, STATE, { toReady = true } = {}) {
  game.score = 0;
  game.lastTimeMs = 0;
  game.spawnTimer = 0;
  game.bird.x = 120;
  game.bird.y = CONFIG.height * 0.42;
  game.bird.vy = 0;
  game.pipes = [];
  game.state = toReady ? STATE.READY : STATE.PLAYING;
}

