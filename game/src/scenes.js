// The two scenes and their hotspots: where each usable thing sits, what it is
// called, and where Mara stands to use it. The art module paints the same
// coordinates, so what you see is what you can click.

import { FLOOR_Y } from './config.js';

function spot(id, label, x, y, w, h) {
  return {
    id,
    label,
    rect: { x, y, w, h },
    walkX: Math.min(Math.max(x + w / 2, 90), 1190),
    floorY: FLOOR_Y,
  };
}

export const SCENE_DEFS = {
  cottage: {
    name: "Keeper's Cottage",
    startX: 640,
    hotspots: [
      spot('window', 'Storm window', 60, 60, 200, 180),
      spot('fireplace', 'Fireplace', 40, 300, 170, 260),
      spot('letter', 'Letter from the Board', 320, 390, 110, 60),
      spot('drawer', 'Desk drawer', 430, 450, 90, 80),
      spot('coat', 'Coat on its hook', 555, 170, 95, 180),
      spot('pantry', 'Pantry', 700, 200, 120, 280),
      spot('oilShelf', 'Shelf — oil can', 855, 150, 150, 150),
      spot('door', 'Stair door', 1055, 170, 160, 390),
      spot('cat', 'Barnaby the cat', 590, 510, 120, 90),
    ],
  },
  lampRoom: {
    name: 'Lamp Room',
    startX: 1180,
    hotspots: [
      spot('lamp', 'The great lamp', 480, 80, 320, 400),
      spot('shutter', 'Storm shutter', 60, 80, 200, 220),
      spot('ragHook', 'Rag on its hook', 300, 190, 90, 140),
      spot('cabinet', 'Wick cabinet', 975, 270, 170, 250),
      spot('logbook', 'Logbook', 815, 470, 130, 90),
      spot('stairs', 'Stairs down', 1150, 300, 100, 260),
      spot('cat', 'Barnaby the cat', 720, 520, 110, 80),
    ],
  },
};

export function hotspotAt(sceneId, x, y) {
  const scene = SCENE_DEFS[sceneId];
  if (!scene) return null;
  // Later hotspots are drawn on top, so check them first.
  return (
    [...scene.hotspots]
      .reverse()
      .find(
        (h) =>
          x >= h.rect.x &&
          x <= h.rect.x + h.rect.w &&
          y >= h.rect.y &&
          y <= h.rect.y + h.rect.h,
      ) ?? null
  );
}
