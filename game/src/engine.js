// The game itself: state, the walk-to-then-act loop, and every hotspot's
// answer. Puzzles run from the story, not from combining everything with
// everything: read the letter, find the key, feed the cat if you like, climb
// the stairs, stop the leak, dry the wick, fill the oil, strike the match.

import {
  FLOOR_Y,
  SCENES,
  VIEW_H,
  VIEW_W,
  WALK_SPEED,
} from './config.js';
import { Dialogue, LINES } from './dialogue.js';
import { Inventory, drawInventory } from './items.js';
import { SCENE_DEFS, hotspotAt } from './scenes.js';
import {
  drawDialogueBar,
  drawHotspotMarks,
  drawMara,
  drawWinBanner,
  paintCottage,
  paintLampRoom,
} from './art.js';

export class Game {
  constructor() {
    this.dialogue = new Dialogue();
    this.inventory = new Inventory();
    this.reset();
  }

  reset() {
    this.scene = SCENES.cottage;
    this.maraX = 640;
    this.facing = 1;
    this.walking = false;
    this.targetX = null;
    this.pending = null; // hotspot to act on when Mara arrives
    this.hoverId = null;
    this.won = false;
    this.t = 0;
    this.flags = {
      letterTaken: false,
      drawerOpen: false,
      keyTaken: false,
      oilTaken: false,
      matchesTaken: false,
      fishTaken: false,
      catFed: false,
      doorOpen: false,
      shutterClosed: false,
      ragTaken: false,
      wickDry: false,
      oilFilled: false,
      lampLit: false,
      cabinetOpen: false,
      wickTaken: false,
    };
    this.inventory.clear();
    this.dialogue.say(LINES.intro.speaker, LINES.intro.text);
  }

  update(dt) {
    this.t += dt;
    this.dialogue.tick(dt);
    if (this.walking && this.targetX !== null) {
      const dx = this.targetX - this.maraX;
      const step = WALK_SPEED * dt;
      if (Math.abs(dx) <= step) {
        this.maraX = this.targetX;
        this.walking = false;
        this.targetX = null;
        if (this.pending) {
          const hot = this.pending;
          this.pending = null;
          this.actOn(hot);
        }
      } else {
        this.maraX += Math.sign(dx) * step;
        this.facing = Math.sign(dx);
      }
    }
  }

  // A click at canvas coordinates.
  click(x, y) {
    if (this.won) return;
    if (!this.dialogue.done) {
      this.dialogue.advance();
      return;
    }
    const slot = this.inventory.slotAt(x, y);
    if (slot) {
      this.inventory.toggleSelect(slot.id);
      return;
    }
    const hot = hotspotAt(this.scene, x, y);
    if (hot) {
      this.walkTo(hot.walkX, hot);
      return;
    }
    // Empty floor: just walk there.
    if (y < FLOOR_Y + 20) {
      this.walkTo(Math.min(Math.max(x, 60), VIEW_W - 60), null);
    }
  }

  walkTo(x, hot) {
    this.targetX = x;
    this.walking = true;
    this.pending = hot;
  }

  hover(x, y) {
    const slot = this.inventory.slotAt(x, y);
    if (slot) {
      this.hoverId = null;
      return 'pointer';
    }
    const hot = hotspotAt(this.scene, x, y);
    this.hoverId = hot ? hot.id : null;
    return hot ? 'pointer' : 'default';
  }

  // Run when Mara reaches a hotspot. With an item selected, try to use it;
  // otherwise look at / pick up / open it.
  actOn(hot) {
    const item = this.inventory.selected;
    if (item) {
      this.useItem(item, hot);
      return;
    }
    this.lookAt(hot);
  }

  useItem(item, hot) {
    const f = this.flags;
    const say = (line) => this.dialogue.say(line.speaker, line.text);
    const wrong = () => say(LINES.wrongItem);
    switch (hot.id) {
      case 'door':
        if (item === 'brassKey' && !f.doorOpen) {
          f.doorOpen = true;
          this.inventory.remove('brassKey');
          say(LINES.doorOpen);
          this.scene = SCENES.lampRoom;
          this.maraX = SCENE_DEFS.lampRoom.startX;
          this.dialogue.then(LINES.lampRoom.speaker, LINES.lampRoom.text);
        } else wrong();
        break;
      case 'lamp':
        if (item === 'rag' && !f.wickDry) {
          if (!f.shutterClosed) say(LINES.ragEarly);
          else {
            f.wickDry = true;
            say(LINES.ragDry);
          }
        } else if (item === 'oilCan' && !f.oilFilled) {
          if (!f.wickDry) say(LINES.oilEarly);
          else {
            f.oilFilled = true;
            this.inventory.remove('oilCan');
            say(LINES.oilFill);
          }
        } else if (item === 'matches' && !f.lampLit) {
          if (!f.wickDry) say(LINES.matchWet);
          else if (!f.oilFilled) say(LINES.matchNoOil);
          else {
            f.lampLit = true;
            this.lightTheLamp();
          }
        } else wrong();
        break;
      case 'cat':
        if (item === 'fish' && !f.catFed) {
          f.catFed = true;
          this.inventory.remove('fish');
          say(LINES.catFed);
        } else if (item === 'fish') say(LINES.catFedAgain);
        else wrong();
        break;
      default:
        wrong();
    }
    this.inventory.selected = null;
  }

  lookAt(hot) {
    const f = this.flags;
    const say = (line) => this.dialogue.say(line.speaker, line.text);
    switch (hot.id) {
      case 'letter':
        if (!f.letterTaken) {
          f.letterTaken = true;
          say(LINES.letter);
          this.dialogue.then(LINES.letterAfter.speaker, LINES.letterAfter.text);
        } else say(LINES.letterAfter);
        break;
      case 'drawer':
        if (!f.drawerOpen) {
          f.drawerOpen = true;
          say(LINES.drawerLocked);
          this.dialogue.then(LINES.drawerOpen.speaker, LINES.drawerOpen.text);
        } else if (!f.keyTaken) {
          f.keyTaken = true;
          this.inventory.add('brassKey');
          say(LINES.drawerOpen);
        } else say(LINES.drawerOpen);
        break;
      case 'oilShelf':
        if (!f.oilTaken) {
          f.oilTaken = true;
          this.inventory.add('oilCan');
          say(LINES.oilCan);
        } else say(LINES.oilCan);
        break;
      case 'coat':
        if (!f.matchesTaken) {
          f.matchesTaken = true;
          this.inventory.add('matches');
          say(LINES.matches);
        } else say(LINES.matches);
        break;
      case 'pantry':
        if (!f.fishTaken) {
          f.fishTaken = true;
          this.inventory.add('fish');
          say(LINES.fish);
        } else say(LINES.fish);
        break;
      case 'cat':
        say(f.catFed ? LINES.catFed : LINES.catHungry);
        break;
      case 'door':
        if (f.doorOpen) {
          say(LINES.doorOpen);
          this.scene = SCENES.lampRoom;
          this.maraX = SCENE_DEFS.lampRoom.startX;
          this.dialogue.then(LINES.lampRoom.speaker, LINES.lampRoom.text);
        } else say(LINES.doorLocked);
        break;
      case 'fireplace':
        say(LINES.fireplace);
        break;
      case 'window':
        say(LINES.window);
        break;
      case 'lamp':
        say(f.lampLit ? LINES.lampLit : LINES.lampWet);
        break;
      case 'shutter':
        if (!f.shutterClosed) {
          f.shutterClosed = true;
          say(LINES.shutter);
        } else say(LINES.shutterAgain);
        break;
      case 'ragHook':
        if (!f.ragTaken) {
          f.ragTaken = true;
          this.inventory.add('rag');
          say(LINES.ragTaken);
        } else say(LINES.ragTaken);
        break;
      case 'cabinet':
        if (!f.cabinetOpen) {
          f.cabinetOpen = true;
          say(LINES.cabinet);
        } else if (!f.wickTaken) {
          f.wickTaken = true;
          this.inventory.add('spareWick');
          say(LINES.cabinetWick);
        } else say(LINES.cabinetWick);
        break;
      case 'logbook':
        say(LINES.logbook);
        break;
      case 'stairs':
        this.scene = SCENES.cottage;
        this.maraX = 1120;
        say(LINES.stairsDown);
        break;
      default:
        break;
    }
  }

  lightTheLamp() {
    const f = this.flags;
    this.dialogue.say(LINES.lampLit.speaker, LINES.lampLit.text);
    this.dialogue.then(
      f.catFed ? LINES.winFed.speaker : LINES.winHungry.speaker,
      f.catFed ? LINES.winFed.text : LINES.winHungry.text,
    );
    this.dialogue.then(LINES.winDawn.speaker, LINES.winDawn.text);
    this.won = true;
  }

  render(ctx) {
    ctx.save();
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    if (this.scene === SCENES.cottage) paintCottage(ctx, this, this.t);
    else paintLampRoom(ctx, this, this.t);
    const scene = SCENE_DEFS[this.scene];
    drawHotspotMarks(ctx, scene.hotspots, this.hoverId, this.t);
    drawMara(ctx, this.maraX, FLOOR_Y, this.facing, this.walking, this.t);
    drawInventory(ctx, this.inventory);
    drawDialogueBar(ctx, this.dialogue);
    if (this.won) drawWinBanner(ctx, this.t);
    ctx.restore();
  }
}
