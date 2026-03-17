"use strict";

export function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function rand(min, max) {
  return min + Math.random() * (max - min);
}

