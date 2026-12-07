// Hotspots: the clickable things in the scene. Each one knows its shape,
// its label, and what happens when Mira clicks it — with or without the
// inventory object she has picked up. Puzzles come from the story, not
// from combining everything with everything: the key belongs to the chest,
// the oil and the matches belong to the lamp.

import { ITEM_KEY, ITEM_MATCHES, ITEM_OIL, giveItem, takeItem } from './state.js';
import { LINES, gullLine, say } from './dialogue.js';
import { chime, clunk, flutter, fanfare } from './audio.js';

export const HOTSPOTS = [
  {
    id: 'lamp',
    label: 'The great lamp',
    // circle: x, y, radius
    shape: { kind: 'circle', x: 640, y: 150, r: 78 },
  },
  {
    id: 'chest',
    label: 'The sea chest',
    shape: { kind: 'rect', x: 118, y: 470, w: 190, h: 120 },
  },
  {
    id: 'gull',
    label: 'Captain Biscuit, the gull',
    shape: { kind: 'circle', x: 1055, y: 205, r: 62 },
  },
  {
    id: 'chart',
    label: 'The tide chart',
    shape: { kind: 'rect', x: 880, y: 330, w: 130, h: 150 },
  },
  {
    id: 'radio',
    label: 'The old radio',
    shape: { kind: 'rect', x: 330, y: 500, w: 120, h: 80 },
  },
];

function inside(shape, x, y) {
  if (shape.kind === 'circle') {
    const dx = x - shape.x;
    const dy = y - shape.y;
    return dx * dx + dy * dy <= shape.r * shape.r;
  }
  return x >= shape.x && x <= shape.x + shape.w && y >= shape.y && y <= shape.y + shape.h;
}

/** The hotspot under the pointer, or null. */
export function hotspotAt(x, y) {
  for (const spot of HOTSPOTS) {
    if (inside(spot.shape, x, y)) return spot;
  }
  return null;
}

/** What happens when Mira clicks a hotspot. Returns nothing; it says lines and flips flags. */
export function clickHotspot(state, id) {
  const used = state.selected;
  state.selected = null;

  if (id === 'lamp') {
    if (state.lampLit) { say(state, 'Mira', LINES.lampLit); return; }
    if (used === ITEM_OIL) {
      state.lampFilled = true;
      takeItem(state, ITEM_OIL);
      chime();
      say(state, 'Mira', LINES.oilOnLamp);
      return;
    }
    if (used === ITEM_MATCHES) {
      if (!state.lampFilled) { say(state, 'Mira', LINES.matchesOnLampDry); return; }
      state.lampLit = true;
      state.won = true;
      fanfare();
      say(state, 'Mira', LINES.matchesOnLamp);
      return;
    }
    if (used === ITEM_KEY) { say(state, 'Mira', LINES.keyOnLamp); return; }
    if (used) { say(state, 'Mira', LINES.wrongUse); return; }
    say(state, 'Mira', state.lampFilled ? LINES.lampFilled : LINES.lampDry);
    return;
  }

  if (id === 'chest') {
    if (state.chestOpen) { say(state, 'Mira', LINES.chestEmpty); return; }
    if (used === ITEM_KEY) {
      state.chestOpen = true;
      giveItem(state, ITEM_OIL);
      clunk();
      say(state, 'Mira', LINES.chestOpen);
      return;
    }
    if (used) { say(state, 'Mira', LINES.wrongUse); return; }
    say(state, 'Mira', LINES.chestLocked);
    return;
  }

  if (id === 'gull') {
    flutter();
    // Work out his line BEFORE marking him met: his first greeting is
    // different from every later one, and that is how he remembers you.
    const line = gullLine(state);
    state.gullMet = true;
    if (state.chestOpen) state.gullSawChest = true;
    say(state, 'Captain Biscuit', line);
    return;
  }

  if (id === 'chart') {
    if (used) { say(state, 'Mira', LINES.wrongUse); return; }
    chime();
    say(state, 'Mira', LINES.chart);
    return;
  }

  if (id === 'radio') {
    if (used) { say(state, 'Mira', LINES.wrongUse); return; }
    state.radioOn = !state.radioOn;
    if (state.radioOn) chime();
    say(state, 'Mira', state.radioOn ? LINES.radioOn : LINES.radioOff);
    return;
  }
}
