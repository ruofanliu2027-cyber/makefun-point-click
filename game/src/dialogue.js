// Dialogue: every line the game can say, and the gull's memory.
// Captain Biscuit is the NPC who remembers: what he says depends on which
// story flags are already set, so talking to him twice is never the same.

export const LINES = {
  intro: "The lamp won't light itself tonight. One last night, then they automate her.",
  lampDry: 'The lamp is dry as a bone. The oil can is in the sea chest, and the chest is locked.',
  lampNeedsKey: 'Locked tight. The brass key on my belt should turn it.',
  lampFilled: 'Oil in. Now a match, and she burns.',
  lampLit: 'There she is. The light is lit — Grey Gull shines one last night.',
  chestLocked: 'Locked. Forty years of tides in there, and the key in my pocket.',
  chestOpen: 'Open! The oil can — and a letter from my father, keeper before me.',
  chestEmpty: 'Just the letter now. "Keep the light, keep the gulls fed."',
  chart: 'Tide chart: high water at midnight. The ships will need the light by then.',
  radioOff: 'The old radio. One more song before the automation men come?',
  radioOn: '♪ …the gulls go home, the lamp goes on… ♪',
  keyOnChest: 'The key turns — smooth as the day my father gave it to me.',
  keyOnLamp: "A key won't light a lamp. Oil first, then a match.",
  matchesOnLampDry: 'No point striking a match for a dry lamp. Oil first.',
  matchesOnLamp: 'Strike… catch… yes! Burn, old girl, burn!',
  oilOnLamp: 'Glug, glug. Full to the brim.',
  oilOnChest: 'The chest has no thirst. The lamp does.',
  wrongUse: 'That does nothing here.',
  selectKey: 'The brass key — my father’s, worn smooth by forty years.',
  selectMatches: 'Matches. Dry, thank the sea.',
  selectOil: 'Oil can, heavy and full. Smells of storms.',
};

/** What the gull says. He remembers the chest, the lamp and the light. */
export function gullLine(state) {
  if (state.lampLit) return 'CAW! A fine light, keeper. I shall tell the other gulls. Farewell, Mira.';
  if (state.lampFilled) return 'The lamp smells of oil! Light her, keeper, before the ships come round the point.';
  if (state.chestOpen) return 'You opened the chest! I saw the key turn. I remember everything, keeper. Everything.';
  if (state.gullMet) return 'Still here, keeper? The chest, the key — you know the shape of it.';
  return 'CAW. I have watched this lamp for nine winters, keeper. I remember every night.';
}

/** Say a line: set speaker + text on the state, for the dialogue bar. */
export function say(state, speaker, text) {
  state.speaker = speaker;
  state.line = text;
}
