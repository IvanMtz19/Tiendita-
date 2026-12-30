import * as THREE from 'three';

function createPixelCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return { canvas, ctx };
}

function toNearestTexture(canvas, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random for consistent PS1 grit
function hash2d(x, y, seed = 1) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

export function createTileTexture(baseHex = '#c8cec9', groutHex = '#4b5250', repeatX = 4, repeatY = 4) {
  const { canvas, ctx } = createPixelCanvas(32, 32);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 32, 32);

  // Subtle PS1 noise per pixel
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const r = hash2d(x, y, 11);
      if (r > 0.82) {
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(x, y, 1, 1);
      } else if (r < 0.18) {
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  // Tile grid (2x2 tiles in 32x32)
  ctx.fillStyle = groutHex;
  ctx.fillRect(0, 0, 32, 1);
  ctx.fillRect(0, 16, 32, 1);
  ctx.fillRect(0, 0, 1, 32);
  ctx.fillRect(16, 0, 1, 32);

  // Highlight edge
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(1, 1, 14, 1);
  ctx.fillRect(17, 1, 14, 1);
  ctx.fillRect(1, 17, 14, 1);
  ctx.fillRect(17, 17, 14, 1);

  return toNearestTexture(canvas, repeatX, repeatY);
}

export function createStuccoWallTexture(baseHex = '#8d7b68', repeatX = 2, repeatY = 2) {
  const { canvas, ctx } = createPixelCanvas(64, 64);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 64, 64);

  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 64; x++) {
      const r = hash2d(x, y, 23);
      if (r > 0.78) {
        ctx.fillStyle = 'rgba(255,245,220,0.07)';
        ctx.fillRect(x, y, 1, 1);
      } else if (r < 0.22) {
        ctx.fillStyle = 'rgba(25,18,12,0.14)';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  // Exposed brick/plaster patch like the reference facade
  ctx.fillStyle = '#5a5552';
  ctx.fillRect(42, 38, 12, 8);
  ctx.fillStyle = '#3d3937';
  ctx.fillRect(44, 40, 4, 2);
  ctx.fillRect(49, 43, 4, 2);
  ctx.fillStyle = '#736c66';
  ctx.fillRect(10, 14, 6, 4);

  return toNearestTexture(canvas, repeatX, repeatY);
}

export function createSidewalkTexture(repeatX = 6, repeatY = 2) {
  const { canvas, ctx } = createPixelCanvas(32, 32);
  ctx.fillStyle = '#4e4c49';
  ctx.fillRect(0, 0, 32, 32);

  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const r = hash2d(x, y, 37);
      if (r > 0.8) {
        ctx.fillStyle = '#5d5a55';
        ctx.fillRect(x, y, 1, 1);
      } else if (r < 0.2) {
        ctx.fillStyle = '#3a3835';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  // Sidewalk slab lines
  ctx.fillStyle = '#2c2b29';
  ctx.fillRect(0, 0, 32, 1);
  ctx.fillRect(0, 0, 1, 32);
  ctx.fillRect(16, 0, 1, 32);

  return toNearestTexture(canvas, repeatX, repeatY);
}

export function createAsphaltTexture(repeatX = 8, repeatY = 4) {
  const { canvas, ctx } = createPixelCanvas(32, 32);
  ctx.fillStyle = '#1f2126';
  ctx.fillRect(0, 0, 32, 32);

  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const r = hash2d(x, y, 53);
      if (r > 0.85) {
        ctx.fillStyle = '#2d3038';
        ctx.fillRect(x, y, 1, 1);
      } else if (r < 0.15) {
        ctx.fillStyle = '#14151a';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
  return toNearestTexture(canvas, repeatX, repeatY);
}

export function createWoodCounterTexture() {
  const { canvas, ctx } = createPixelCanvas(64, 32);
  ctx.fillStyle = '#6e472b';
  ctx.fillRect(0, 0, 64, 32);

  for (let y = 0; y < 32; y++) {
    const band = (y % 8 === 0) ? -18 : (hash2d(0, y, 71) - 0.5) * 14;
    for (let x = 0; x < 64; x++) {
      const grain = (hash2d(Math.floor(x / 3), y, 73) - 0.5) * 16 + band;
      const r = Math.min(255, Math.max(0, 110 + grain));
      const g = Math.min(255, Math.max(0, 71 + grain * 0.7));
      const b = Math.min(255, Math.max(0, 43 + grain * 0.5));
      ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return toNearestTexture(canvas, 2, 1);
}

export function createShutterTexture() {
  const { canvas, ctx } = createPixelCanvas(32, 32);
  for (let y = 0; y < 32; y++) {
    const rib = y % 4;
    ctx.fillStyle = rib === 0 ? '#2b333a' : rib === 1 ? '#57636e' : '#3e4750';
    ctx.fillRect(0, y, 32, 1);
  }
  return toNearestTexture(canvas, 3, 1);
}

export function createChiclesBoxTexture() {
  const { canvas, ctx } = createPixelCanvas(32, 32);
  // Bright Mexican gum box ("CHICLES")
  ctx.fillStyle = '#d92b2b';
  ctx.fillRect(0, 0, 32, 32);

  // Yellow & mint stripes
  ctx.fillStyle = '#f5c542';
  ctx.fillRect(2, 2, 28, 28);
  ctx.fillStyle = '#d92b2b';
  ctx.fillRect(4, 4, 24, 24);

  // Mint accent bar
  ctx.fillStyle = '#38c994';
  ctx.fillRect(4, 18, 24, 6);

  // Pixelated "CHICLES" letters
  ctx.fillStyle = '#fff8e7';
  ctx.fillRect(6, 7, 20, 8);
  ctx.fillStyle = '#b31919';
  // Simple pixel blocks suggesting text
  for (let x = 7; x < 25; x += 3) {
    ctx.fillRect(x, 9, 2, 4);
  }

  // Price badge "$5"
  ctx.fillStyle = '#1d1b18';
  ctx.fillRect(10, 20, 12, 4);
  ctx.fillStyle = '#ffea59';
  ctx.fillRect(12, 21, 8, 2);

  return toNearestTexture(canvas);
}

export function createSignTexture(title = 'CHICLES', price = '$5') {
  const { canvas, ctx } = createPixelCanvas(64, 32);
  ctx.fillStyle = '#f4e8c1';
  ctx.fillRect(0, 0, 64, 32);
  ctx.strokeStyle = '#c42b2b';
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, 60, 28);

  ctx.fillStyle = '#b81d1d';
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, 32, 14);

  ctx.fillStyle = '#1d5c2e';
  ctx.font = 'bold 11px monospace';
  ctx.fillText(price, 32, 26);

  return toNearestTexture(canvas);
}

export function createNeighborFaceTexture(
  skinHex = '#c98e63',
  hairHex = '#1e1916',
  hasMustache = true,
  mood = 'calm',
  hasGlasses = false
) {
  const { canvas, ctx } = createPixelCanvas(16, 16);
  ctx.fillStyle = skinHex;
  ctx.fillRect(0, 0, 16, 16);

  // Subtle nose & cheek shading
  ctx.fillStyle = 'rgba(0,0,0,0.1)';
  ctx.fillRect(7, 8, 2, 3);

  // Angry blush/redness on cheeks
  if (mood === 'angry') {
    ctx.fillStyle = 'rgba(210, 35, 35, 0.42)';
    ctx.fillRect(2, 9, 3, 2);
    ctx.fillRect(11, 9, 3, 2);
  } else {
    ctx.fillStyle = 'rgba(220, 110, 100, 0.18)';
    ctx.fillRect(2, 10, 2, 1);
    ctx.fillRect(12, 10, 2, 1);
  }

  // Hair at top
  ctx.fillStyle = hairHex;
  ctx.fillRect(0, 0, 16, 4);
  ctx.fillRect(0, 4, 2, 3);
  ctx.fillRect(14, 4, 2, 3);

  // Eyebrows based on mood
  ctx.fillStyle = hairHex;
  if (mood === 'calm') {
    ctx.fillRect(3, 5, 3, 1);
    ctx.fillRect(10, 5, 3, 1);
  } else if (mood === 'impatient') {
    ctx.fillRect(3, 5, 4, 1);
    ctx.fillRect(9, 5, 4, 1);
  } else if (mood === 'angry') {
    ctx.fillRect(3, 5, 2, 1);
    ctx.fillRect(5, 6, 2, 1);
    ctx.fillRect(11, 5, 2, 1);
    ctx.fillRect(9, 6, 2, 1);
  }

  // Eyes with sclera + pupil
  ctx.fillStyle = '#f2f2f2';
  ctx.fillRect(3, 7, 3, 2);
  ctx.fillRect(10, 7, 3, 2);
  ctx.fillStyle = '#111111';
  ctx.fillRect(4, 7, 2, 2);
  ctx.fillRect(10, 7, 2, 2);

  // Optional glasses
  if (hasGlasses) {
    ctx.strokeStyle = '#1b1d24';
    ctx.lineWidth = 1;
    ctx.strokeRect(2.5, 6.5, 4, 3);
    ctx.strokeRect(9.5, 6.5, 4, 3);
    ctx.fillStyle = '#1b1d24';
    ctx.fillRect(6, 7, 4, 1);
  }

  // Mustache / mouth
  if (hasMustache) {
    ctx.fillStyle = hairHex;
    ctx.fillRect(5, 11, 6, 2);
  }
  ctx.fillStyle = '#7c3f34';
  if (mood === 'angry') {
    ctx.fillRect(6, 13, 4, 1);
    ctx.fillRect(5, 14, 1, 1);
    ctx.fillRect(10, 14, 1, 1);
  } else {
    ctx.fillRect(6, 13, 4, 1);
  }

  return toNearestTexture(canvas);
}

export function createShirtTexture(primaryHex = '#2f5d8c', stripeHex = '#e0d6c2') {
  const { canvas, ctx } = createPixelCanvas(16, 16);
  ctx.fillStyle = primaryHex;
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = stripeHex;
  ctx.fillRect(0, 5, 16, 2);
  ctx.fillRect(6, 0, 2, 16);
  return toNearestTexture(canvas);
}

export function createSaintFaceTexture() {
  const { canvas, ctx } = createPixelCanvas(16, 16);
  ctx.fillStyle = '#d9a47e';
  ctx.fillRect(0, 0, 16, 16);
  // Hair & beard
  ctx.fillStyle = '#3b2417';
  ctx.fillRect(0, 0, 16, 4);
  ctx.fillRect(2, 10, 12, 6);
  // Eyes
  ctx.fillStyle = '#1c120c';
  ctx.fillRect(4, 6, 2, 2);
  ctx.fillRect(10, 6, 2, 2);
  // Mouth
  ctx.fillStyle = '#994c3d';
  ctx.fillRect(6, 11, 4, 1);
  return toNearestTexture(canvas);
}

export function createHouseFacadeTexture(wallHex = '#d96b43', doorHex = '#3b2618') {
  const { canvas, ctx } = createPixelCanvas(64, 64);
  ctx.fillStyle = wallHex;
  ctx.fillRect(0, 0, 64, 64);

  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 64; x++) {
      const r = hash2d(x, y, 91);
      if (r > 0.82) {
        ctx.fillStyle = 'rgba(255,255,255,0.07)';
        ctx.fillRect(x, y, 1, 1);
      } else if (r < 0.18) {
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  // Lower concrete trim
  ctx.fillStyle = '#4a4744';
  ctx.fillRect(0, 56, 64, 8);

  // Door
  ctx.fillStyle = doorHex;
  ctx.fillRect(10, 30, 14, 28);
  ctx.fillStyle = '#d4b85b';
  ctx.fillRect(21, 44, 2, 2);

  // Window with bars
  ctx.fillStyle = '#141926';
  ctx.fillRect(34, 24, 18, 16);
  ctx.fillStyle = '#222629';
  for (let wx = 36; wx < 52; wx += 4) {
    ctx.fillRect(wx, 24, 1, 16);
  }
  ctx.fillRect(34, 31, 18, 1);

  return toNearestTexture(canvas);
}

export function createTarpTexture(colorA = '#d93870', colorB = '#f2e8cf') {
  const { canvas, ctx } = createPixelCanvas(32, 32);
  for (let x = 0; x < 32; x += 8) {
    ctx.fillStyle = (x / 8) % 2 === 0 ? colorA : colorB;
    ctx.fillRect(x, 0, 8, 32);
  }
  return toNearestTexture(canvas, 2, 1);
}

export function createCompetitorLogoTexture(title, subtitle, bgHex, accentHex, textHex) {
  const { canvas, ctx } = createPixelCanvas(128, 48);
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 128, 48);

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 128, 7);
  ctx.fillRect(0, 41, 128, 7);

  ctx.fillStyle = textHex;
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(title, 64, 25);

  ctx.font = 'bold 9px monospace';
  ctx.fillText(subtitle, 64, 37);

  return toNearestTexture(canvas);
}

export function createProductLabelTexture(label, bgHex, stripeHex, priceText = '') {
  const { canvas, ctx } = createPixelCanvas(32, 32);
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 32, 32);
  ctx.fillStyle = stripeHex;
  ctx.fillRect(0, 10, 32, 12);
  ctx.fillStyle = '#141414';
  ctx.font = 'bold 7px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(label.slice(0, 6), 16, 18);
  if (priceText) {
    ctx.fillStyle = '#ffffff';
    ctx.fillText(priceText, 16, 28);
  }
  return toNearestTexture(canvas);
}

export function createPaintedMuralTexture(line1, line2, bgHex = '#f5e8c7', borderHex = '#d92b2b', textHex = '#1c3b7a') {
  const { canvas, ctx } = createPixelCanvas(128, 48);
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 128, 48);

  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 124, 44);

  ctx.fillStyle = textHex;
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(line1, 64, 21);

  ctx.fillStyle = borderHex;
  ctx.font = 'bold 10px monospace';
  ctx.fillText(line2, 64, 37);

  return toNearestTexture(canvas);
}

export function createPapelPicadoTexture(colorHex = '#e83e8c') {
  const { canvas, ctx } = createPixelCanvas(16, 16);
  ctx.clearRect(0, 0, 16, 16);
  ctx.fillStyle = colorHex;
  ctx.fillRect(0, 0, 16, 13);

  // Scalloped bottom edge
  ctx.fillRect(1, 13, 3, 2);
  ctx.fillRect(6, 13, 4, 2);
  ctx.fillRect(12, 13, 3, 2);

  // Cutout holes (transparent)
  ctx.clearRect(6, 3, 4, 4);
  ctx.clearRect(2, 7, 2, 2);
  ctx.clearRect(12, 7, 2, 2);

  const tex = toNearestTexture(canvas);
  return tex;
}

