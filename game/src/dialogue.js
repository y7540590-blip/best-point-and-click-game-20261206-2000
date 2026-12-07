// Dialogue: the line shown in the bottom bar, who says it, and the little
// memory the cat keeps. Barnaby the one-eyed cat remembers whether Mara fed
// him — his lines, and the ending, change on it.

export class Dialogue {
  constructor() {
    this.speaker = 'Mara';
    this.text = '';
    this.shown = 0; // characters revealed by the typewriter
    this.queue = [];
  }

  // Say a line now, replacing whatever is showing.
  say(speaker, text) {
    this.speaker = speaker;
    this.text = text;
    this.shown = 0;
    this.queue = [];
  }

  // Queue a line to follow the current one.
  then(speaker, text) {
    this.queue.push({ speaker, text });
  }

  // Advance the typewriter; returns true when a line finished this tick.
  tick(dt) {
    if (this.shown < this.text.length) {
      this.shown = Math.min(
        this.text.length,
        this.shown + dt * 55, // ~55 characters a second: never leaves you waiting
      );
      return this.shown >= this.text.length;
    }
    return false;
  }

  // Finish the current line at once, or move to the next queued line. A click
  // anywhere while a line is still typing finishes it first.
  advance() {
    if (this.shown < this.text.length) {
      this.shown = this.text.length;
      return;
    }
    const next = this.queue.shift();
    if (next) {
      this.speaker = next.speaker;
      this.text = next.text;
      this.shown = 0;
    }
  }

  get done() {
    return this.shown >= this.text.length && this.queue.length === 0;
  }

  get visibleText() {
    return this.text.slice(0, Math.floor(this.shown));
  }
}

// The story's lines, grouped by the moment that says them.
export const LINES = {
  intro: {
    speaker: 'Mara',
    text: 'The storm is coming in off the sea, and tonight is the last night. At dawn the automation crew takes the light — but tonight, it is still mine to light.',
  },
  letter: {
    speaker: 'Letter',
    text: '"...the lamp will be lit by machine from tomorrow. Thank you for thirty years, Mara. — The Harbour Board"',
  },
  letterAfter: {
    speaker: 'Mara',
    text: 'Thirty years. One more night, then. I need the brass key, the oil, and my matches.',
  },
  drawerLocked: {
    speaker: 'Mara',
    text: 'The drawer sticks. It has stuck for thirty years. One good pull...',
  },
  drawerOpen: {
    speaker: 'Mara',
    text: 'There it is — the brass key to the stair door, right where I left it in 1998.',
  },
  oilCan: {
    speaker: 'Mara',
    text: 'The oil can. Heavy, full. The lamp drinks a gallon a night.',
  },
  matches: {
    speaker: 'Mara',
    text: 'My matches, in the coat pocket. Long ones, for reaching the wick.',
  },
  fish: {
    speaker: 'Mara',
    text: 'Smoked fish from the pantry. Barnaby would trade his one good eye for it.',
  },
  catHungry: {
    speaker: 'Barnaby',
    text: 'Mrrp. (The cat stares at you, then at the pantry, then at you.)',
  },
  catFed: {
    speaker: 'Barnaby',
    text: 'Purrrr. (Barnaby eats, then winds around your ankles. He will not forget this.)',
  },
  catFedAgain: {
    speaker: 'Barnaby',
    text: 'Mrrp! (He is already full, but he appreciates the thought.)',
  },
  doorLocked: {
    speaker: 'Mara',
    text: 'Locked. The stair door takes the brass key — it has since the lighthouse was built.',
  },
  doorOpen: {
    speaker: 'Mara',
    text: 'Up the ninety-seven steps. The lamp room waits.',
  },
  lampRoom: {
    speaker: 'Mara',
    text: 'There she is — the great lens. But the wick is soaked through from the leak, and the lamp is cold.',
  },
  lampWet: {
    speaker: 'Mara',
    text: 'The wick is soaked. A match would only hiss and die. I must stop the leak first, then dry it.',
  },
  shutter: {
    speaker: 'Mara',
    text: 'The storm shutter — slammed it shut. The drip has stopped. Now the wick can dry.',
  },
  shutterAgain: {
    speaker: 'Mara',
    text: 'The shutter holds. The storm can shout all it likes out there.',
  },
  ragDry: {
    speaker: 'Mara',
    text: 'I wring the wick out with the rag. Dry as a bone now. It is ready for oil.',
  },
  ragTaken: {
    speaker: 'Mara',
    text: 'A dry rag, off its hook. Good for a wet wick.',
  },
  cabinet: {
    speaker: 'Mara',
    text: 'Spare wicks, clean and dry. The Board keeps sending them, even now.',
  },
  cabinetWick: {
    speaker: 'Mara',
    text: 'One spare wick, in case the old one gives up. It never hurts to carry a spare.',
  },
  stairsDown: {
    speaker: 'Mara',
    text: 'Down the ninety-seven steps, back to the cottage.',
  },
  ragEarly: {
    speaker: 'Mara',
    text: 'No good — the leak is still dripping on it. Shut the shutter first.',
  },
  oilFill: {
    speaker: 'Mara',
    text: 'Oil in the reservoir, up to the line. She is thirsty tonight.',
  },
  oilEarly: {
    speaker: 'Mara',
    text: 'Oil on a wet wick would only smoke. Dry the wick first.',
  },
  matchWet: {
    speaker: 'Mara',
    text: 'The wick is still wet — the match would hiss and die. Dry it first.',
  },
  matchNoOil: {
    speaker: 'Mara',
    text: 'A dry wick with no oil burns out in a breath. Fill her first.',
  },
  lampLit: {
    speaker: 'Mara',
    text: 'The light is lit. One last night, done right.',
  },
  winFed: {
    speaker: 'Barnaby',
    text: 'Purrrr. (Barnaby curls up by the warm lamp. He remembers the fish.)',
  },
  winHungry: {
    speaker: 'Barnaby',
    text: 'Mrrp. (Barnaby watches from the doorway, unimpressed. He remembers you walked past the pantry.)',
  },
  winDawn: {
    speaker: 'Mara',
    text: 'Dawn is coming over the sea. The ships will see us tonight — and every night after, even if it is a machine turning the key.',
  },
  logbook: {
    speaker: 'Logbook',
    text: '"Dec 6 — storm, force 9. Lamp lit 17:40. One ship seen, the Meridian, safe past the rocks."',
  },
  window: {
    speaker: 'Mara',
    text: 'The sea is throwing itself at the rocks. Good thing the light will be burning.',
  },
  fireplace: {
    speaker: 'Mara',
    text: 'The fire is low. It can wait — the lamp cannot.',
  },
  wrongItem: {
    speaker: 'Mara',
    text: 'That will not help here.',
  },
};
