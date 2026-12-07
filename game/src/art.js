// All the painting: both scenes, Mara, Barnaby, the great lens and its beam.
// Everything is drawn in code — no image files — with a warm oil-lamp
// palette against the storm outside. Mara reads by silhouette: dark coat,
// red scarf, brass lantern in hand.

import { FLOOR_Y, PALETTE, VIEW_H, VIEW_W } from './config.js';

function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

function planks(ctx, x, y, w, h, base, dark, n = 6) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2;
  for (let i = 1; i < n; i++) {
    const yy = y + (h / n) * i;
    ctx.beginPath();
    ctx.moveTo(x, yy);
    ctx.lineTo(x + w, yy);
    ctx.stroke();
  }
}

function windowFrame(ctx, x, y, w, h) {
  ctx.fillStyle = '#1c2438';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 8;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

// Rain streaks outside a window, seeded by the frame so they do not jitter
// between identical renders.
export function drawRain(ctx, x, y, w, h, t, seed) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = 'rgba(170, 200, 255, 0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 26; i++) {
    const rx = x + ((seed * 97 + i * 53) % w);
    const ry = y + ((t * 340 + i * 71) % (h + 40)) - 20;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 6, ry + 16);
    ctx.stroke();
  }
  ctx.restore();
}

// Mara, the keeper: dark oilskin coat, red scarf, brass lantern. She reads by
// silhouette even at a glance.
export function drawMara(ctx, x, y, facing, walking, t) {
  const bob = walking ? Math.sin(t * 14) * 3 : Math.sin(t * 2) * 1;
  const step = walking ? Math.sin(t * 14) * 6 : 0;
  ctx.save();
  ctx.translate(x, y + bob * 0.4);
  ctx.scale(facing, 1);
  // Legs
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -52);
  ctx.lineTo(-4 - step, 0);
  ctx.moveTo(4, -52);
  ctx.lineTo(4 + step, 0);
  ctx.stroke();
  // Coat
  ctx.fillStyle = '#2e2a33';
  ctx.beginPath();
  ctx.moveTo(-16, -96);
  ctx.quadraticCurveTo(0, -104, 16, -96);
  ctx.lineTo(20, -48);
  ctx.quadraticCurveTo(0, -40, -20, -48);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a3442';
  ctx.fillRect(-16, -96, 32, 10);
  // Red scarf — the silhouette's one bright mark
  ctx.fillStyle = '#b03a2e';
  ctx.fillRect(-13, -98, 26, 9);
  ctx.beginPath();
  ctx.moveTo(6, -92);
  ctx.lineTo(14, -70);
  ctx.lineTo(4, -68);
  ctx.closePath();
  ctx.fill();
  // Head and hair
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -110, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.arc(0, -113, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-11, -114, 22, 6);
  // Brass lantern in her right hand
  ctx.strokeStyle = '#8a6f3f';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, -66, 12, 18);
  ctx.fillStyle = 'rgba(255, 190, 90, 0.95)';
  ctx.beginPath();
  ctx.arc(20, -57, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Lantern glow
  const glow = ctx.createRadialGradient(x + 20 * facing, y - 57, 2, x + 20 * facing, y - 57, 90);
  glow.addColorStop(0, 'rgba(255, 190, 90, 0.22)');
  glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - 100, y - 160, 220, 200);
}

// Barnaby, the one-eyed cat, sitting on the rug.
export function drawCat(ctx, x, y, t, fed) {
  ctx.save();
  ctx.translate(x, y);
  const blink = Math.sin(t * 0.7) > 0.97 ? 0.2 : 1;
  ctx.fillStyle = '#5a5148';
  ctx.beginPath();
  ctx.ellipse(0, -12, 26, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-2, -34, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-12, -44);
  ctx.lineTo(-8, -56);
  ctx.lineTo(-3, -45);
  ctx.closePath();
  ctx.moveTo(6, -45);
  ctx.lineTo(10, -56);
  ctx.lineTo(14, -44);
  ctx.closePath();
  ctx.fill();
  // Tail, curled round
  ctx.strokeStyle = '#5a5148';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(24, -6, 12, -Math.PI * 0.4, Math.PI * 0.7);
  ctx.stroke();
  // The one good eye
  ctx.fillStyle = '#ffd27a';
  ctx.beginPath();
  ctx.ellipse(-6, -36, 3, 3.4 * blink, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(-7, -36, 2, 2);
  // A patch over the other eye
  ctx.fillStyle = '#3a3230';
  ctx.beginPath();
  ctx.arc(4, -36, 3.4, 0, Math.PI * 2);
  ctx.fill();
  if (fed) {
    // A contented cat purrs: a little "z" of warmth above him
    ctx.fillStyle = 'rgba(255, 210, 122, 0.8)';
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillText('~', 14, -58 - Math.sin(t * 3) * 3);
  }
  ctx.restore();
}

// ---- the cottage ----

export function paintCottage(ctx, g, t) {
  const f = g.flags;
  // Walls and floor
  ctx.fillStyle = grad(ctx, 0, 0, 0, 612, [[0, '#4a3826'], [1, '#33241a']]);
  ctx.fillRect(0, 0, VIEW_W, 612);
  planks(ctx, 0, FLOOR_Y, VIEW_W, 16, PALETTE.floorWood, '#2e1f12', 2);
  ctx.fillStyle = '#2a1c10';
  ctx.fillRect(0, FLOOR_Y + 16, VIEW_W, 612 - FLOOR_Y - 16);
  // Storm window with the sea beyond
  const sea = grad(ctx, 60, 60, 60, 240, [[0, '#0e1330'], [0.6, '#16233f'], [1, '#0a1428']]);
  ctx.fillStyle = sea;
  ctx.fillRect(60, 60, 200, 180);
  ctx.fillStyle = 'rgba(200, 220, 255, 0.25)';
  for (let i = 0; i < 4; i++) {
    const wy = 200 + i * 12 + Math.sin(t * 1.4 + i) * 3;
    ctx.fillRect(72, wy, 176, 2);
  }
  drawRain(ctx, 60, 60, 200, 180, t, 7);
  windowFrame(ctx, 60, 60, 200, 180);
  // Fireplace, low fire
  ctx.fillStyle = '#241a14';
  ctx.fillRect(40, 300, 170, 260);
  ctx.fillStyle = '#3d2b1c';
  ctx.fillRect(60, 340, 130, 120);
  const flick = 0.75 + Math.sin(t * 9) * 0.12 + Math.sin(t * 23) * 0.06;
  ctx.fillStyle = `rgba(255, ${Math.floor(120 * flick)}, 30, 0.9)`;
  ctx.beginPath();
  ctx.moveTo(95, 460);
  ctx.quadraticCurveTo(110, 400 - 18 * flick, 125, 460);
  ctx.quadraticCurveTo(140, 420, 155, 460);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1a120c';
  ctx.fillRect(50, 460, 150, 14);
  // Desk with letter and drawer
  ctx.fillStyle = '#4a3421';
  ctx.fillRect(280, 460, 260, 100);
  ctx.fillStyle = '#5d4630';
  ctx.fillRect(280, 450, 260, 12);
  if (!f.letterTaken) {
    ctx.fillStyle = '#efe3c0';
    ctx.fillRect(330, 400, 90, 52);
    ctx.strokeStyle = '#8a7a55';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(338, 412 + i * 9);
      ctx.lineTo(412, 412 + i * 9);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#3d2b1c';
  ctx.fillRect(430, 470, 90, 60);
  ctx.strokeStyle = '#8a6f3f';
  ctx.lineWidth = 2;
  ctx.strokeRect(430, 470, 90, 60);
  ctx.beginPath();
  ctx.arc(475, 500, 5, 0, Math.PI * 2);
  ctx.stroke();
  if (f.drawerOpen && !f.keyTaken) {
    ctx.fillStyle = PALETTE.lampGold;
    ctx.beginPath();
    ctx.arc(462, 500, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Coat on its hook, matches in the pocket
  ctx.fillStyle = '#2e2a33';
  ctx.beginPath();
  ctx.moveTo(570, 180);
  ctx.quadraticCurveTo(602, 170, 634, 180);
  ctx.lineTo(640, 340);
  ctx.lineTo(564, 340);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b03a2e';
  ctx.fillRect(566, 176, 72, 8);
  // Pantry
  ctx.fillStyle = '#5d4630';
  ctx.fillRect(700, 200, 120, 360);
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 3;
  ctx.strokeRect(700, 200, 120, 360);
  ctx.beginPath();
  ctx.arc(800, 380, 6, 0, Math.PI * 2);
  ctx.stroke();
  // Shelf with the oil can
  ctx.fillStyle = '#3d2b1c';
  ctx.fillRect(855, 290, 150, 12);
  if (!f.oilTaken) {
    ctx.fillStyle = '#8a6f3f';
    ctx.fillRect(900, 240, 52, 50);
    ctx.beginPath();
    ctx.moveTo(952, 250);
    ctx.lineTo(972, 232);
    ctx.lineTo(972, 252);
    ctx.closePath();
    ctx.fill();
  }
  // Stair door
  ctx.fillStyle = f.doorOpen ? '#1a120c' : '#4a3421';
  ctx.fillRect(1055, 170, 160, 390);
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 4;
  ctx.strokeRect(1055, 170, 160, 390);
  ctx.beginPath();
  ctx.arc(1190, 370, 7, 0, Math.PI * 2);
  ctx.stroke();
  if (f.doorOpen) {
    ctx.fillStyle = 'rgba(255, 190, 90, 0.25)';
    ctx.fillRect(1055, 170, 160, 390);
  }
  // Rug and the cat
  ctx.fillStyle = '#6e2f28';
  ctx.beginPath();
  ctx.ellipse(650, 566, 150, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9b36a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(650, 566, 120, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
  drawCat(ctx, 650, 560, t, f.catFed);
}

// ---- the lamp room ----

export function paintLampRoom(ctx, g, t) {
  const f = g.flags;
  ctx.fillStyle = grad(ctx, 0, 0, 0, 612, [[0, '#232c4a'], [1, '#141a30']]);
  ctx.fillRect(0, 0, VIEW_W, 612);
  planks(ctx, 0, FLOOR_Y, VIEW_W, 16, '#3a2c1e', '#241a10', 2);
  ctx.fillStyle = '#20160c';
  ctx.fillRect(0, FLOOR_Y + 16, VIEW_W, 612 - FLOOR_Y - 16);
  // Shutter window: open and banging, or shut
  const sea = grad(ctx, 60, 80, 60, 300, [[0, '#0e1330'], [0.6, '#16233f'], [1, '#0a1428']]);
  ctx.fillStyle = sea;
  ctx.fillRect(60, 80, 200, 220);
  drawRain(ctx, 60, 80, 200, 220, t, 21);
  windowFrame(ctx, 60, 80, 200, 220);
  if (!f.shutterClosed) {
    const bang = Math.sin(t * 6) * 4;
    ctx.fillStyle = '#4a3421';
    ctx.fillRect(60 + bang, 80, 26, 220);
    ctx.fillStyle = 'rgba(255, 210, 122, 0.7)';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText('BANG!', 70, 60 + Math.sin(t * 6) * 4);
  } else {
    ctx.fillStyle = '#4a3421';
    ctx.fillRect(60, 80, 200, 220);
    ctx.strokeStyle = '#2e2118';
    ctx.lineWidth = 4;
    ctx.strokeRect(60, 80, 200, 220);
  }
  // Rag on its hook
  ctx.strokeStyle = '#8a6f3f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(345, 195, 6, Math.PI, 0);
  ctx.stroke();
  if (!f.ragTaken) {
    ctx.fillStyle = '#b8c4d4';
    ctx.beginPath();
    ctx.moveTo(322, 200);
    ctx.lineTo(332, 240);
    ctx.lineTo(352, 318);
    ctx.lineTo(368, 244);
    ctx.lineTo(366, 200);
    ctx.closePath();
    ctx.fill();
  }
  // The great Fresnel lens on its pedestal
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(560, 470, 160, 90);
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(540, 560, 200, 36);
  const lensCx = 640;
  const lensCy = 290;
  const lensR = 150;
  if (f.lampLit) {
    const beam = ctx.createRadialGradient(lensCx, lensCy, 10, lensCx, lensCy, 420);
    beam.addColorStop(0, 'rgba(255, 210, 120, 0.5)');
    beam.addColorStop(1, 'rgba(255, 210, 120, 0)');
    ctx.fillStyle = beam;
    ctx.fillRect(180, 0, 920, 612);
  }
  ctx.strokeStyle = f.lampLit ? '#ffd27a' : '#6a5a44';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(lensCx, lensCy, lensR, 0, Math.PI * 2);
  ctx.stroke();
  for (let r = lensR - 22; r > 20; r -= 22) {
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(lensCx, lensCy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = f.lampLit
    ? `rgba(255, ${190 + Math.floor(Math.sin(t * 7) * 20)}, 90, 0.95)`
    : '#3a332a';
  ctx.beginPath();
  ctx.arc(lensCx, lensCy, 46, 0, Math.PI * 2);
  ctx.fill();
  if (f.lampLit) {
    // The beam, sweeping slowly across the sea
    const sweep = Math.sin(t * 0.35) * 0.5;
    ctx.save();
    ctx.translate(lensCx, lensCy);
    ctx.rotate(sweep);
    const beamGrad = ctx.createLinearGradient(0, 0, 560, 0);
    beamGrad.addColorStop(0, 'rgba(255, 220, 140, 0.55)');
    beamGrad.addColorStop(1, 'rgba(255, 220, 140, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.lineTo(560, -90);
    ctx.lineTo(560, 90);
    ctx.lineTo(0, 26);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Wick cabinet
  ctx.fillStyle = '#4a3421';
  ctx.fillRect(975, 270, 170, 250);
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 3;
  ctx.strokeRect(975, 270, 170, 250);
  ctx.beginPath();
  ctx.arc(1115, 395, 6, 0, Math.PI * 2);
  ctx.stroke();
  if (f.cabinetOpen && !f.wickTaken) {
    ctx.fillStyle = '#e8d9a0';
    ctx.fillRect(1010, 330, 60, 14);
  }
  // Logbook on its stand
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(815, 520, 130, 40);
  ctx.fillStyle = '#efe3c0';
  ctx.fillRect(835, 480, 90, 44);
  ctx.strokeStyle = '#8a7a55';
  ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(843, 492 + i * 10);
    ctx.lineTo(917, 492 + i * 10);
    ctx.stroke();
  }
  // Stairs down
  ctx.fillStyle = '#1a120c';
  ctx.fillRect(1150, 300, 100, 260);
  ctx.fillStyle = '#3d2b1c';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(1150, 300 + i * 52, 100, 10);
  }
  drawCat(ctx, 770, 560, t, f.catFed);
}

// ---- hotspot marks, dialogue bar, win banner ----

export function drawHotspotMarks(ctx, hotspots, hoverId, t) {
  ctx.save();
  for (const h of hotspots) {
    const cx = h.rect.x + h.rect.w / 2;
    const cy = h.rect.y + h.rect.h / 2;
    const pulse = 0.55 + Math.sin(t * 3 + h.rect.x) * 0.25;
    ctx.fillStyle = `rgba(255, 217, 122, ${pulse})`;
    ctx.beginPath();
    ctx.arc(cx, h.rect.y + 14, 4, 0, Math.PI * 2);
    ctx.fill();
    if (h.id === hoverId) {
      ctx.strokeStyle = PALETTE.hotspotGold;
      ctx.lineWidth = 3;
      ctx.strokeRect(h.rect.x - 4, h.rect.y - 4, h.rect.w + 8, h.rect.h + 8);
      ctx.fillStyle = PALETTE.panelDark;
      const label = h.label;
      ctx.font = 'bold 15px Georgia, serif';
      const tw = ctx.measureText(label).width;
      const lx = Math.min(Math.max(cx - tw / 2 - 10, 8), VIEW_W - tw - 28);
      const ly = h.rect.y - 34 < 8 ? h.rect.y + h.rect.h + 10 : h.rect.y - 34;
      ctx.fillRect(lx, ly, tw + 20, 26);
      ctx.strokeStyle = PALETTE.panelLine;
      ctx.lineWidth = 1;
      ctx.strokeRect(lx, ly, tw + 20, 26);
      ctx.fillStyle = PALETTE.textCream;
      ctx.textAlign = 'left';
      ctx.fillText(label, lx + 10, ly + 18);
    }
  }
  ctx.restore();
}

export function drawDialogueBar(ctx, dialogue) {
  ctx.save();
  ctx.fillStyle = PALETTE.panelDark;
  ctx.fillRect(0, VIEW_H - 108, VIEW_W, 108);
  ctx.strokeStyle = PALETTE.panelLine;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, VIEW_H - 108);
  ctx.lineTo(VIEW_W, VIEW_H - 108);
  ctx.stroke();
  ctx.fillStyle = PALETTE.lampGold;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(dialogue.speaker.toUpperCase(), 28, VIEW_H - 78);
  ctx.fillStyle = PALETTE.textCream;
  ctx.font = '19px Georgia, serif';
  wrapText(ctx, dialogue.visibleText, 28, VIEW_H - 50, VIEW_W - 56, 26);
  if (dialogue.done) {
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('▼ click to continue', VIEW_W - 24, VIEW_H - 16);
  }
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineH;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}

export function drawWinBanner(ctx, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 8, 16, 0.45)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = PALETTE.lampGold;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LIGHT IS LIT', VIEW_W / 2, 300);
  ctx.fillStyle = PALETTE.textCream;
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Emberwick will see its ships home tonight.', VIEW_W / 2, 344);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Press R to keep the light another night', VIEW_W / 2, 384);
  ctx.restore();
}
