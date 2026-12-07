// The inventory: what Mara carries, which item is selected for use, and the
// strip drawn at the top-right of the screen. Items are plain ids from
// config.js; the strip shows at most six slots.

import { ITEMS, PALETTE, VIEW_W } from './config.js';

export class Inventory {
  constructor() {
    this.items = [];
    this.selected = null; // id of the selected item, or null
  }

  has(id) {
    return this.items.includes(id);
  }

  add(id) {
    if (!this.has(id)) this.items.push(id);
  }

  remove(id) {
    this.items = this.items.filter((it) => it !== id);
    if (this.selected === id) this.selected = null;
  }

  clear() {
    this.items = [];
    this.selected = null;
  }

  toggleSelect(id) {
    this.selected = this.selected === id ? null : id;
  }

  // Slot rectangles, laid out right to left from the top-right corner.
  slotRects() {
    const size = 58;
    const gap = 10;
    const top = 14;
    return this.items.map((id, i) => ({
      id,
      x: VIEW_W - 14 - (i + 1) * size - i * gap,
      y: top,
      w: size,
      h: size,
    }));
  }

  slotAt(x, y) {
    return this.slotRects().find(
      (s) => x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h,
    );
  }
}

// Draw the strip: a labelled panel with one slot per carried item.
export function drawInventory(ctx, inv) {
  const slots = inv.slotRects();
  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.textDim;
  ctx.fillText('SATCHEL', VIEW_W - 14, 96);
  for (const s of slots) {
    const item = ITEMS[s.id];
    ctx.fillStyle = PALETTE.panelDark;
    ctx.strokeStyle =
      inv.selected === s.id ? PALETTE.hotspotGold : PALETTE.panelLine;
    ctx.lineWidth = inv.selected === s.id ? 3 : 1.5;
    roundRect(ctx, s.x, s.y, s.w, s.h, 8);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, s.id, s.x + s.w / 2, s.y + s.h / 2 - 4);
    ctx.fillStyle = PALETTE.textCream;
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, s.x + s.w / 2, s.y + s.h - 6);
  }
  ctx.restore();
}

// Tiny canvas icons for each item, drawn in place — no image files.
export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = PALETTE.lampGold;
  ctx.fillStyle = PALETTE.lampAmber;
  ctx.lineWidth = 2;
  if (id === 'oilCan') {
    ctx.fillRect(-12, -6, 20, 14);
    ctx.beginPath();
    ctx.moveTo(8, -2);
    ctx.lineTo(16, -12);
    ctx.lineTo(16, -2);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-14, -10, 6, 6);
  } else if (id === 'matches') {
    ctx.fillStyle = '#7a5a34';
    ctx.fillRect(-12, -8, 24, 16);
    ctx.strokeStyle = '#e8d9a0';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-8 + i * 8, 6);
      ctx.lineTo(-8 + i * 8, -4);
      ctx.stroke();
    }
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(-10, -8, 4, 4);
    ctx.fillRect(-2, -8, 4, 4);
    ctx.fillRect(6, -8, 4, 4);
  } else if (id === 'brassKey') {
    ctx.beginPath();
    ctx.arc(-6, 0, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(14, 0);
    ctx.moveTo(10, 0);
    ctx.lineTo(10, 5);
    ctx.moveTo(14, 0);
    ctx.lineTo(14, 5);
    ctx.stroke();
  } else if (id === 'rag') {
    ctx.fillStyle = '#b8c4d4';
    ctx.beginPath();
    ctx.moveTo(-12, 6);
    ctx.lineTo(-6, -8);
    ctx.lineTo(4, -10);
    ctx.lineTo(12, -2);
    ctx.lineTo(8, 8);
    ctx.closePath();
    ctx.fill();
  } else if (id === 'fish') {
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(18, -6);
    ctx.lineTo(18, 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3d2b1c';
    ctx.beginPath();
    ctx.arc(-8, -1, 1.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'spareWick') {
    ctx.strokeStyle = '#e8d9a0';
    ctx.beginPath();
    ctx.moveTo(-10, 8);
    ctx.quadraticCurveTo(0, -12, 10, 8);
    ctx.stroke();
  }
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
