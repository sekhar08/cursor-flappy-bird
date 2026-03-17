"use strict";

export const STATE = Object.freeze({
  READY: "READY",
  PLAYING: "PLAYING",
  GAMEOVER: "GAMEOVER",
});

export function createConfig(canvas) {
  return Object.freeze({
    width: canvas.width,
    height: canvas.height,
    gravity: 1200, // px/s^2
    jumpVelocity: -350, // px/s
    maxDt: 0.05, // seconds
    birdRadius: 14,
    pipeWidth: 64,
    pipeGap: 160,
    pipeSpeed: 210, // px/s
    pipeSpawnEvery: 1.35, // seconds
    pipeMargin: 70,
    groundHeight: 0,
  });
}

