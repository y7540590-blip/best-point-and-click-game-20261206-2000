// EMBERWICK — The Keeper's Last Night: the game's entrypoint. It boots the
// engine, runs the frame loop, and hands pointer and keyboard input to the
// game. A ?shot=start|play|end query stages one of the screenshot states
// instead of the opening, for the maker's screenshots.

import { Game } from './engine.js';
import { Pointer } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const game = new Game();
const pointer = new Pointer(canvas);

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) applyShot(game, shot);

// Exposed for playtesting in the console; the game itself never reads it.
window.__emberwick = game;

// R restarts the night from the beginning.
window.addEventListener('keydown', (e) => {
  if (e.key === 'r' || e.key === 'R') game.reset();
});

// The frame loop: answer clicks, move Mara, type the dialogue, paint.
let last = performance.now();
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  for (const c of pointer.takeClicks()) game.click(c.x, c.y);
  const pos = pointer.position;
  canvas.style.cursor = pos ? game.hover(pos.x, pos.y) : 'default';
  game.update(dt);
  game.render(ctx);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
