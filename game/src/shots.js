// Screenshot scenes for ?shot=cover|chest|lit. Each one plays the real
// game forward from a fresh state with the real click handlers, so every
// screenshot is a frame the game itself can reach — no staged pixels.

import { clickHotspot } from './hotspots.js';
import { ITEM_KEY, ITEM_MATCHES, ITEM_OIL, giveItem } from './state.js';
import { say } from './dialogue.js';

/** Put `state` into the named scene and leave its dialogue line set. */
export function stageShot(name, state) {
  if (name === 'chest') {
    // Mira used the brass key on the sea chest; the oil can is hers now,
    // and the gull has something to say about it.
    state.selected = ITEM_KEY;
    clickHotspot(state, 'chest');
    state.selected = null;
    say(state, 'Captain Biscuit', 'You opened the chest! I saw the key turn. I remember everything, keeper. Everything.');
    return;
  }
  if (name === 'lit') {
    // The whole chain, played through: key, chest, oil, lamp, match.
    state.selected = ITEM_KEY;
    clickHotspot(state, 'chest');
    state.selected = ITEM_OIL;
    clickHotspot(state, 'lamp');
    state.selected = ITEM_MATCHES;
    clickHotspot(state, 'lamp');
    state.selected = null;
    say(state, 'Mira', 'There she is. The light is lit — Grey Gull shines one last night.');
    return;
  }
  // 'cover' and anything else: the opening frame, as the player finds it.
  void giveItem;
}
