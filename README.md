[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ruofanliu2027-cyber/makefun-point-click/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ruofanliu2027-cyber/makefun-point-click/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# Mira and the Last Lamp

An original point-and-click adventure. Mira, keeper of the Grey Gull
lighthouse, has one last night before the light is automated. The lamp is
dry, the oil is locked in the sea chest, and a one-eyed gull named Captain
Biscuit remembers everything you do.

Click the hotspots to explore, talk to the gull, use the brass key on the
sea chest, fill the lamp with oil, and strike a match to light it before
dawn. The gull's lines change as the story moves: he notices the open
chest, the filled lamp, and the lit beam.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any
static server). No network, no build step, no libraries — plain canvas and
WebAudio, all drawn and sounded by the code in `game/src/`.

- Hover a hotspot to see what it is; the cursor tells you what answers.
- Click an inventory object to pick it up, then click a hotspot to use it.
- Talk to Captain Biscuit more than once — he remembers.

## Layout

- `game/index.html` — the page, canvas and dialogue bar.
- `game/src/main.js` — boot, game loop, mouse input.
- `game/src/state.js` — story flags and inventory model.
- `game/src/scene.js` — paints the cottage, sea and sky.
- `game/src/hotspots.js` — hotspot shapes, labels and clicks.
- `game/src/dialogue.js` — dialogue lines and the gull's memory.
- `game/src/inventory.js` — the inventory strip.
- `game/src/audio.js` — small original WebAudio sounds.
- `game/src/shots.js` — the `?shot=` scenes used for screenshots.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json`.

Run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` to build the
hand-in locally.
