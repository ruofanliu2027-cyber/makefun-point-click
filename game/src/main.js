// Boot and game loop: sizes the canvas, routes mouse movement and clicks
// to hotspots or inventory, and repaints the scene every frame.

import { freshState } from './state.js';
import { drawScene } from './scene.js';
import { hotspotAt, clickHotspot } from './hotspots.js';
import { slotAt, clickSlot } from './inventory.js';
import { stageShot } from './shots.js';
import { chime } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const state = freshState();
let mouse = { x: -100, y: -100 };

/** A shot scene (?shot=cover|chest|lit) plays the real game forward. */
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) stageShot(shot, state);

function toCanvas(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}

canvas.addEventListener('mousemove', (event) => {
  mouse = toCanvas(event);
  const spot = hotspotAt(mouse.x, mouse.y);
  const slot = spot ? -1 : slotAt(state, mouse.x, mouse.y);
  state.hover = spot;
  state.hoverLabel = spot
    ? spot.label
    : slot >= 0
      ? state.inventory[slot] === 'key'
        ? 'Brass key — click to pick up'
        : state.inventory[slot] === 'matches'
          ? 'Matches — click to pick up'
          : 'Oil can — click to pick up'
      : '';
  canvas.style.cursor = spot || slot >= 0 ? 'pointer' : 'default';
  status.textContent = state.hoverLabel || `${state.speaker}: ${state.line}`;
});

canvas.addEventListener('click', (event) => {
  const p = toCanvas(event);
  const slot = slotAt(state, p.x, p.y);
  if (slot >= 0) {
    chime();
    clickSlot(state, slot);
    return;
  }
  const spot = hotspotAt(p.x, p.y);
  if (spot) clickHotspot(state, spot.id);
});

function frame(now) {
  state.time = now / 1000;
  drawScene(ctx, state, mouse.x, mouse.y);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
