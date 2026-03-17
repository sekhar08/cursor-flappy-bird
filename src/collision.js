"use strict";

import { clamp } from "./utils.js";

export function circleRectCollides(cx, cy, r, rx, ry, rw, rh) {
  const closestX = clamp(cx, rx, rx + rw);
  const closestY = clamp(cy, ry, ry + rh);
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy <= r * r;
}

export function checkPipeCollisions(game, CONFIG) {
  for (const pipe of game.pipes) {
    const gapTop = pipe.gapY - CONFIG.pipeGap / 2;
    const gapBottom = pipe.gapY + CONFIG.pipeGap / 2;

    const topRect = { x: pipe.x, y: 0, w: CONFIG.pipeWidth, h: gapTop };
    const bottomRect = {
      x: pipe.x,
      y: gapBottom,
      w: CONFIG.pipeWidth,
      h: CONFIG.height - CONFIG.groundHeight - gapBottom,
    };

    if (
      circleRectCollides(
        game.bird.x,
        game.bird.y,
        game.bird.r,
        topRect.x,
        topRect.y,
        topRect.w,
        topRect.h
      ) ||
      circleRectCollides(
        game.bird.x,
        game.bird.y,
        game.bird.r,
        bottomRect.x,
        bottomRect.y,
        bottomRect.w,
        bottomRect.h
      )
    ) {
      return true;
    }
  }
  return false;
}

