// Pointer input: mouse (and touch) position in canvas coordinates, the
// hovered point, and a queue of clicks for the engine to answer one per
// frame. The canvas is fixed at 1280×720, so coordinates map 1:1.

export class Pointer {
  constructor(canvas) {
    this.canvas = canvas;
    this.x = 0;
    this.y = 0;
    this.clicks = [];
    this.inside = false;
    canvas.addEventListener('pointermove', (e) => this.onMove(e));
    canvas.addEventListener('pointerdown', (e) => this.onDown(e));
    canvas.addEventListener('pointerleave', () => {
      this.inside = false;
    });
  }

  toCanvas(e) {
    const r = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * this.canvas.width,
      y: ((e.clientY - r.top) / r.height) * this.canvas.height,
    };
  }

  onMove(e) {
    const p = this.toCanvas(e);
    this.x = p.x;
    this.y = p.y;
    this.inside = true;
  }

  onDown(e) {
    const p = this.toCanvas(e);
    this.x = p.x;
    this.y = p.y;
    this.inside = true;
    this.clicks.push({ x: p.x, y: p.y });
  }

  takeClicks() {
    const out = this.clicks;
    this.clicks = [];
    return out;
  }

  // Where the pointer is now, or null when it has left the canvas.
  get position() {
    return this.inside ? { x: this.x, y: this.y } : null;
  }
}
