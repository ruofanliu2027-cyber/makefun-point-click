// Story flags and the inventory model: one object, one job.
// The lamp needs oil before it can be lit; the oil is locked in the chest;
// the key opens the chest. The gull's memory is just the flags he reads.

export const ITEM_KEY = 'key';
export const ITEM_MATCHES = 'matches';
export const ITEM_OIL = 'oil';

export function freshState() {
  return {
    // story flags
    chestOpen: false,
    lampFilled: false,
    lampLit: false,
    radioOn: false,
    gullMet: false,
    gullSawChest: false,
    won: false,
    // inventory: two objects at the start, a third earned by the puzzle
    inventory: [ITEM_KEY, ITEM_MATCHES],
    selected: null,
    // dialogue line shown in the bar (speaker + text)
    speaker: 'Mira',
    line: "The lamp won't light itself tonight. One last night, then they automate her.",
    hoverLabel: '',
    hover: null,
    // a soft pulse for the hotspot rings, driven by the clock
    time: 0,
  };
}

/** Add an item once; returns true when it was new. */
export function giveItem(state, item) {
  if (state.inventory.includes(item)) return false;
  state.inventory.push(item);
  return true;
}

/** Take an item out of the inventory (used-up oil, spent matches stay). */
export function takeItem(state, item) {
  const at = state.inventory.indexOf(item);
  if (at === -1) return false;
  state.inventory.splice(at, 1);
  if (state.selected === item) state.selected = null;
  return true;
}
