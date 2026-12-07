[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![make.fun rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/y7540590-blip/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![make.fun reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/y7540590-blip/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# EMBERWICK — The Keeper's Last Night

A point-and-click adventure in a lighthouse keeper's cottage on the last night
before the light is automated. You are Mara, keeper of Emberwick Light for
thirty years. The storm is coming in off the sea, the automation crew arrives
at dawn, and tonight the great lamp is still yours to light.

Click to walk. Click a hotspot to look at it, open it, or pick it up. Click an
item in the satchel, then a hotspot, to use it. Barnaby the one-eyed cat
remembers whether you fed him.

The chain: read the letter, find the brass key in the desk drawer, take the
oil can, the matches and — if you like — the smoked fish. Climb the
ninety-seven steps. Shut the storm shutter, dry the wick with the rag, fill
the lamp with oil, and strike a match. The light is lit. One last night, done
right. Press R to play the night again.

## Play

Serve `game/` with any static server — `node serve.ts` opens it at
http://localhost:8080 — and open `game/index.html` in a desktop browser. No
network, no build step, no libraries: every line of art is drawn in code.

## Layout

- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library.
- `game/index.html` — the page; loads `game/src/main.js`.
- `game/src/main.js` — boot and frame loop.
- `game/src/engine.js` — game state, walking, and every hotspot's answer.
- `game/src/scenes.js` — the two scenes and their hotspots.
- `game/src/art.js` — all the painting: cottage, lamp room, Mara, Barnaby.
- `game/src/dialogue.js` — the dialogue lines and the cat's memory.
- `game/src/items.js` — the satchel and its strip.
- `game/src/input.js` — pointer input in canvas coordinates.
- `game/src/shots.js` — the three staged screenshot states.
- `game/src/config.js` — sizes, palette, item catalogue.
- `game/src/rng.js` — seeded random for deterministic flicker and rain.
- `screenshots/` — three renders of the game itself; the first is the cover.
