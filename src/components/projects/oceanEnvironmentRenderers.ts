export interface WaterBounds {
  waterMinY: number;
  waterMaxY: number;
}

const DEPTH_PALETTES = [
  { top: '#1e1b4b', mid: '#0B1120', bottom: '#0B1120', glow: 'rgba(56, 189, 248, 0.34)' },
  { top: '#172554', mid: '#0B1120', bottom: '#0B1120', glow: 'rgba(56, 189, 248, 0.24)' },
  { top: '#0B1120', mid: '#0B1120', bottom: '#0B1120', glow: 'rgba(125, 211, 252, 0.22)' },
  { top: '#E2E8F0', mid: '#0B1120', bottom: '#02010a', glow: 'rgba(56, 189, 248, 0.2)' },
  { top: '#0B1120', mid: '#0B1120', bottom: '#02010a', glow: 'rgba(56, 189, 248, 0.16)' }
];

export function renderWaterBody(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  depthLevel: 1 | 2 | 3 | 4 | 5
): void {
  const palette = DEPTH_PALETTES[depthLevel - 1];
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, palette.top);
  gradient.addColorStop(0.55, palette.mid);
  gradient.addColorStop(1, palette.bottom);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const glowA = ctx.createRadialGradient(
    width * 0.22,
    height * 0.24,
    0,
    width * 0.22,
    height * 0.24,
    Math.max(width, height) * 0.55
  );
  glowA.addColorStop(0, palette.glow);
  glowA.addColorStop(1, 'rgba(11, 17, 32, 0)');
  ctx.fillStyle = glowA;
  ctx.fillRect(0, 0, width, height);

  const glowB = ctx.createRadialGradient(
    width * 0.82,
    height * 0.68,
    0,
    width * 0.82,
    height * 0.68,
    Math.max(width, height) * 0.5
  );
  glowB.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
  glowB.addColorStop(1, 'rgba(11, 17, 32, 0)');
  ctx.fillStyle = glowB;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  for (let i = 0; i < 12; i++) {
    const cx = width * (0.1 + ((i * 0.17) % 0.8));
    const cy = height * (0.1 + ((i * 0.23) % 0.7));
    const rx = width * (0.12 + (i % 4) * 0.035);
    const ry = height * (0.04 + (i % 3) * 0.02);
    const cloud = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
    cloud.addColorStop(0, i % 2 === 0 ? 'rgba(56, 189, 248, 0.16)' : 'rgba(56, 189, 248, 0.09)');
    cloud.addColorStop(1, 'rgba(11, 17, 32, 0)');
    ctx.fillStyle = cloud;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, (i * 0.3) % Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function renderSandLayers(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  depthLevel: 1 | 2 | 3 | 4 | 5,
  time: number
): WaterBounds {
  let waterMinY = 0;
  let waterMaxY = height;

  if (depthLevel === 1) {
    const horizonY = height * 0.18;
    waterMinY = horizonY;
    ctx.save();
    const surface = ctx.createLinearGradient(0, 0, 0, horizonY);
    surface.addColorStop(0, '#1E3050');
    surface.addColorStop(0.45, '#18253D');
    surface.addColorStop(1, '#131C2E');
    ctx.fillStyle = surface;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    ctx.lineTo(width, horizonY);
    for (let x = width; x >= 0; x -= 6) {
      const y = horizonY + Math.sin(x * 0.006 + time * 0.5) * 7 + Math.cos(x * 0.011 - time * 0.25) * 4;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    for (let x = 0; x <= width; x += 6) {
      const y = horizonY + Math.sin(x * 0.006 + time * 0.5) * 7 + Math.cos(x * 0.011 - time * 0.25) * 4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  } else if (depthLevel === 5) {
    const horizonY = height * 0.84;
    waterMaxY = horizonY;
    ctx.save();
    const surface = ctx.createLinearGradient(0, horizonY, 0, height);
    surface.addColorStop(0, '#1E3050');
    surface.addColorStop(0.4, '#18253D');
    surface.addColorStop(1, '#0B1120');
    ctx.fillStyle = surface;
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, horizonY);
    for (let x = 0; x <= width; x += 6) {
      const y = horizonY + Math.sin(x * 0.004 + time * 0.4) * 9 + Math.cos(x * 0.009 - time * 0.2) * 5;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    for (let x = 0; x <= width; x += 6) {
      const y = horizonY + Math.sin(x * 0.004 + time * 0.4) * 9 + Math.cos(x * 0.009 - time * 0.2) * 5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  return { waterMinY, waterMaxY };
}

export function renderWaterWaves(
  ctx: CanvasRenderingContext2D,
  width: number,
  waterMinY: number,
  waterMaxY: number,
  time: number
): void {
  const height = Math.max(1, waterMaxY - waterMinY);

  const ribbons = [
    { y: 0.28, amp: 22, color: 'rgba(56, 189, 248, 0.32)', width: 2.2 },
    { y: 0.52, amp: 30, color: 'rgba(56, 189, 248, 0.28)', width: 2.8 },
    { y: 0.74, amp: 18, color: 'rgba(125, 211, 252, 0.2)', width: 1.8 }
  ];

  ribbons.forEach((ribbon, index) => {
    ctx.save();
    ctx.beginPath();
    for (let x = 0; x <= width; x += 6) {
      const y =
        waterMinY +
        height * ribbon.y +
        Math.sin(x * (0.0035 + index * 0.0007) + time * (0.65 + index * 0.15)) * ribbon.amp +
        Math.cos(x * 0.008 - time * (0.25 + index * 0.1)) * ribbon.amp * 0.35;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = ribbon.color;
    ctx.lineWidth = ribbon.width;
    ctx.stroke();
    ctx.restore();
  });
}

export function renderBubbles(
  ctx: CanvasRenderingContext2D,
  width: number,
  waterMinY: number,
  waterMaxY: number,
  time: number
): void {
  const height = Math.max(1, waterMaxY - waterMinY);
  ctx.save();

  for (let i = 0; i < 42; i++) {
    const seedX = ((i * 97.13) % width);
    const drift = Math.sin(time * 0.35 + i * 1.7) * 22;
    const x = (seedX + drift + width) % width;
    const y = waterMinY + ((i * 53.7 + time * (8 + (i % 5) * 3)) % height);
    const r = 0.8 + (i % 4) * 0.5;
    const alpha = 0.28 + (i % 3) * 0.18;

    ctx.fillStyle = `rgba(209, 250, 229, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    if (i % 7 === 0) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.beginPath();
      ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < 7; i++) {
    const x = (width * (0.08 + i * 0.13) + Math.sin(time * 0.2 + i) * 30 + width) % width;
    const y = waterMinY + height * (0.2 + i * 0.1);
    const r = 12 + (i % 3) * 7;
    const planet = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
    planet.addColorStop(0, i % 2 === 0 ? 'rgba(148, 163, 184, 0.35)' : 'rgba(186, 230, 253, 0.3)');
    planet.addColorStop(1, 'rgba(11, 17, 32, 0)');
    ctx.fillStyle = planet;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
