// Shared constants: canvas size, palette and the item catalogue. Nothing here
// changes at run time; the engine reads it once at boot.

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const FLOOR_Y = 596; // the line Mara walks on
export const DIALOG_H = 108; // dialogue bar height at the bottom

// A warm, oil-lamp palette: deep storm blues against amber lamplight.
export const PALETTE = {
  nightSky: '#0e1330',
  stormSea: '#16233f',
  cottageWall: '#5d4630',
  cottageWood: '#3d2b1c',
  floorWood: '#4a3421',
  lampAmber: '#ffb347',
  lampGold: '#ffd27a',
  wickGlow: '#ff9d2e',
  textCream: '#f2e6c8',
  textDim: '#c9b98f',
  hotspotGold: '#ffd97a',
  panelDark: 'rgba(12, 10, 18, 0.88)',
  panelLine: '#8a6f3f',
};

// Every item the player can carry. `use` names the hotspot kinds it works on.
export const ITEMS = {
  oilCan: { id: 'oilCan', name: 'Oil can', blurb: 'Heavy with lamp oil.' },
  matches: { id: 'matches', name: 'Matches', blurb: 'A box of long matches.' },
  brassKey: { id: 'brassKey', name: 'Brass key', blurb: 'Fits the stair door.' },
  rag: { id: 'rag', name: 'Dry rag', blurb: 'For wiping a wet wick.' },
  fish: { id: 'fish', name: 'Smoked fish', blurb: "Barnaby's favourite." },
  spareWick: { id: 'spareWick', name: 'Spare wick', blurb: 'Clean and dry.' },
};

export const SCENES = { cottage: 'cottage', lampRoom: 'lampRoom' };

// How fast Mara walks (pixels per second) and how close she must stand
// before a hotspot answers.
export const WALK_SPEED = 240;
export const USE_REACH = 130;
