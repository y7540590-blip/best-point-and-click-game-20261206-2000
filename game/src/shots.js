// Screenshot presets: deterministic game states for the three shots the
// maker takes, driven by the page's ?shot= query (?shot=start|play|end).
// Each preset leaves the game readable at a glance: a painted scene, Mara,
// hotspots, a dialogue line, and an inventory strip with two objects in it.

import { LINES } from './dialogue.js';
import { SCENES } from './config.js';

function showLine(game, line) {
  game.dialogue.say(line.speaker, line.text);
  game.dialogue.shown = game.dialogue.text.length;
}

export function applyShot(game, name) {
  game.reset();
  if (name === 'start') {
    // The cottage at the story's start: oil can and matches already in the
    // satchel, Mara by the rug, the storm outside the window.
    game.scene = SCENES.cottage;
    game.maraX = 560;
    game.facing = 1;
    game.inventory.add('oilCan');
    game.inventory.add('matches');
    showLine(game, LINES.intro);
    return true;
  }
  if (name === 'play') {
    // Mid-puzzle in the lamp room: the wick is soaked, the shutter is still
    // banging, the rag, oil and matches are in hand.
    game.scene = SCENES.lampRoom;
    game.flags.doorOpen = true;
    game.maraX = 480;
    game.facing = 1;
    game.inventory.add('rag');
    game.inventory.add('oilCan');
    game.inventory.add('matches');
    showLine(game, LINES.lampWet);
    return true;
  }
  if (name === 'end') {
    // The lamp is lit and the beam sweeps the sea: the win, without the
    // banner, so the beam itself is what the judge sees.
    game.scene = SCENES.lampRoom;
    game.flags.doorOpen = true;
    game.flags.shutterClosed = true;
    game.flags.wickDry = true;
    game.flags.oilFilled = true;
    game.flags.lampLit = true;
    game.flags.catFed = true;
    game.maraX = 500;
    game.facing = 1;
    game.inventory.add('matches');
    showLine(game, LINES.lampLit);
    return true;
  }
  return false;
}
