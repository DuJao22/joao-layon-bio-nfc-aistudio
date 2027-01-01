import * as THREE from 'three';

/**
 * Generates a crisp procedural PCB circuit-chip surface texture with cyan,
 * violet, and subtle amber trace accents on deep brushed graphite.
 */
export function createCircuitChipTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Dark graphite substrate
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#101526');
  grad.addColorStop(0.5, '#0b0f1c');
  grad.addColorStop(1, '#151a2e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle inner frame
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, size - 36, size - 36);

  // Edge contact pads
  ctx.fillStyle = '#c9d3e6';
  for (let i = 34; i <= size - 34; i += 24) {
    ctx.fillRect(i - 3, 6, 6, 10);
    ctx.fillRect(i - 3, size - 16, 6, 10);
    ctx.fillRect(6, i - 3, 10, 6);
    ctx.fillRect(size - 16, i - 3, 10, 6);
  }

  // Cyan circuit traces
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.8)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const cyanPaths: number[][][] = [
    [
      [42, 74],
      [88, 74],
      [108, 94],
      [108, 128],
    ],
    [
      [214, 182],
      [168, 182],
      [148, 162],
      [148, 128],
    ],
    [
      [82, 214],
      [82, 166],
      [112, 136],
    ],
  ];
  for (const path of cyanPaths) {
    ctx.beginPath();
    ctx.moveTo(path[0][0], path[0][1]);
    for (let i = 1; i < path.length; i++) {
      ctx.lineTo(path[i][0], path[i][1]);
    }
    ctx.stroke();
  }

  // Violet traces
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.82)';
  const violetPaths: number[][][] = [
    [
      [174, 42],
      [174, 90],
      [144, 120],
    ],
    [
      [42, 178],
      [74, 178],
      [94, 158],
    ],
    [
      [214, 86],
      [182, 86],
      [162, 106],
    ],
  ];
  for (const path of violetPaths) {
    ctx.beginPath();
    ctx.moveTo(path[0][0], path[0][1]);
    for (let i = 1; i < path.length; i++) {
      ctx.lineTo(path[i][0], path[i][1]);
    }
    ctx.stroke();
  }

  // Central silicon die
  const dieGrad = ctx.createLinearGradient(96, 96, 160, 160);
  dieGrad.addColorStop(0, '#1e2640');
  dieGrad.addColorStop(1, '#0d1221');
  ctx.fillStyle = dieGrad;
  ctx.fillRect(96, 96, 64, 64);
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.9)';
  ctx.lineWidth = 2;
  ctx.strokeRect(96, 96, 64, 64);

  // Subtle amber core node
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(128, 128, 7, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.max(1, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft circular glow sprite texture for floating tech particles.
 */
export function createParticleGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(224, 242, 254, 0.72)');
  grad.addColorStop(0.62, 'rgba(167, 139, 250, 0.24)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a subtle glossy radial gradient contact/hover aura texture
 * floating beneath the robot companion.
 */
export function createHoverAuraTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    8,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(34, 211, 238, 0.55)');
  grad.addColorStop(0.38, 'rgba(139, 92, 246, 0.28)');
  grad.addColorStop(0.7, 'rgba(245, 158, 11, 0.06)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
