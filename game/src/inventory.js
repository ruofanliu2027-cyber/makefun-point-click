// The inventory strip: the row of objects Mira carries, drawn along the
// bottom of the scene. Click an object to pick it up (it lifts and glows),
// click it again to put it down. Two objects at the start, a third earned.

import { ITEM_KEY, ITEM_MATCHES, ITEM_OIL } from './state.js';
import { LINES, say } from './dialogue.js';

export const STRIP = { x: 380, y: 644, w: 520, h: 64, slot: 64 };

const NAMES = {
  [ITEM_KEY]: 'Brass key',
  [ITEM_MATCHES]: 'Matches',
  [ITEM_OIL]: 'Oil can',
};

const PICK_LINES = {
  [ITEM_KEY]: LINES.selectKey,
  [ITEM_MATCHES]: LINES.selectMatches,
  [ITEM_OIL]: LINES.selectOil,
};

/** Pixel rect of inventory slot `i`. */
export function slotRect(i) {
  return {
    x: STRIP.x + 14 + i * STRIP.slot,
    y: STRIP.y + 6,
    w: 52,
    h: 36,
  };
}

/** Which inventory slot (index) sits under the pointer, or -1. */
export function slotAt(state, x, y) {
  for (let i = 0; i < state.inventory.length; i += 1) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

/** Click an inventory slot: select the object (and say what it is). */
export function clickSlot(state, i) {
  const item = state.inventory[i];
  if (!item) return;
  if (state.selected === item) {
    state.selected = null;
    return;
  }
  state.selected = item;
  say(state, 'Mira', PICK_LINES[item]);
}

function drawKey(ctx, x, y, s) {
  ctx.strokeStyle = '#d9a441';
  ctx.fillStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 7 * s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 6 * s, y);
  ctx.lineTo(x + 22 * s, y);
  ctx.moveTo(x + 17 * s, y);
  ctx.lineTo(x + 17 * s, y + 7 * s);
  ctx.moveTo(x + 22 * s, y);
  ctx.lineTo(x + 22 * s, y + 7 * s);
  ctx.stroke();
}

function drawMatches(ctx, x, y, s) {
  ctx.fillStyle = '#b8452e';
  ctx.fillRect(x - 12 * s, y - 8 * s, 24 * s, 16 * s);
  ctx.fillStyle = '#f4e3c2';
  ctx.fillRect(x - 12 * s, y - 8 * s, 24 * s, 5 * s);
  ctx.strokeStyle = '#e8c96a';
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(x - 6 * s, y + 2 * s);
  ctx.lineTo(x + 8 * s, y + 2 * s);
  ctx.stroke();
  ctx.fillStyle = '#e8c96a';
  ctx.beginPath();
  ctx.arc(x + 9 * s, y + 2 * s, 2.5 * s, 0, Math.PI * 2);
  ctx.fill();
}

function drawOilCan(ctx, x, y, s) {
  ctx.fillStyle = '#5d7d8c';
  ctx.beginPath();
  ctx.roundRect(x - 12 * s, y - 8 * s, 24 * s, 18 * s, 4 * s);
  ctx.fill();
  ctx.strokeStyle = '#3d5a68';
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(x + 10 * s, y - 4 * s);
  ctx.lineTo(x + 20 * s, y - 12 * s);
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(x - 4 * s, y - 13 * s, 8 * s, 5 * s);
}

/** Draw one object icon inside a slot. */
export function drawItemIcon(ctx, item, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (item === ITEM_KEY) drawKey(ctx, 0, 0, 1);
  else if (item === ITEM_MATCHES) drawMatches(ctx, 0, 0, 1);
  else if (item === ITEM_OIL) drawOilCan(ctx, 0, 0, 1);
  ctx.restore();
}

/** Draw the whole strip: panel, slots, icons and names. */
export function drawInventory(ctx, state) {
  const { x, y, w, h } = STRIP;
  ctx.save();
  ctx.fillStyle = 'rgba(16, 24, 38, 0.88)';
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e8c96a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('Satchel', x + w - 12, y + h / 2);
  for (let i = 0; i < state.inventory.length; i += 1) {
    const item = state.inventory[i];
    const r = slotRect(i);
    const lifted = state.selected === item;
    ctx.fillStyle = lifted ? 'rgba(217, 164, 65, 0.45)' : 'rgba(244, 227, 194, 0.14)';
    ctx.strokeStyle = lifted ? '#ffd970' : '#8a7a52';
    ctx.lineWidth = lifted ? 3 : 1.5;
    ctx.beginPath();
    ctx.roundRect(r.x, r.y + (lifted ? -6 : 0), r.w, r.h, 6);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, item, r.x + r.w / 2, r.y + r.h / 2 + (lifted ? -6 : 0));
    ctx.fillStyle = lifted ? '#ffd970' : '#cbbd93';
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(NAMES[item], r.x + r.w / 2, y + h - 10);
  }
  ctx.restore();
}
