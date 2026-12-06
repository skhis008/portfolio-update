function drawPlanet(
  ctx: CanvasRenderingContext2D,
  time: number,
  x: number,
  y: number,
  radius: number,
  palette: { light: string; mid: string; dark: string; ring?: string }
): void {
  ctx.save();
  ctx.translate(x, y);

  const glow = ctx.createRadialGradient(0, 0, radius * 0.2, 0, 0, radius * 1.8);
  glow.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
  glow.addColorStop(1, 'rgba(11, 17, 32, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(Math.sin(time * 0.25 + radius) * 0.08);
  const body = ctx.createRadialGradient(-radius * 0.35, -radius * 0.35, radius * 0.1, 0, 0, radius);
  body.addColorStop(0, palette.light);
  body.addColorStop(0.55, palette.mid);
  body.addColorStop(1, palette.dark);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 0.35;
  ctx.fillStyle = palette.dark;
  for (let i = 0; i < 6; i++) {
    const cx = Math.cos(i * 2.1 + radius) * radius * 0.45;
    const cy = Math.sin(i * 1.7 + radius) * radius * 0.4;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * (0.08 + (i % 3) * 0.04), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  if (palette.ring) {
    ctx.strokeStyle = palette.ring;
    ctx.lineWidth = Math.max(2, radius * 0.08);
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 1.7, radius * 0.45, -0.28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

function drawSatellite(
  ctx: CanvasRenderingContext2D,
  time: number,
  x: number,
  y: number,
  scale: number,
  flip: boolean
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);
  ctx.rotate(Math.sin(time * 0.8) * 0.08);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(0, 0, 80, 24, -0.3, 0, Math.PI * 2);
  ctx.stroke();

  const panelGrad = ctx.createLinearGradient(-56, -12, -16, 12);
  panelGrad.addColorStop(0, '#38BDF8');
  panelGrad.addColorStop(1, '#38BDF8');
  ctx.fillStyle = panelGrad;
  ctx.strokeStyle = '#1E3A5F';
  ctx.lineWidth = 1.4;
  ctx.fillRect(-54, -12, 34, 24);
  ctx.strokeRect(-54, -12, 34, 24);
  ctx.fillRect(20, -12, 34, 24);
  ctx.strokeRect(20, -12, 34, 24);

  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(-16, -12, 32, 24);
  ctx.strokeRect(-16, -12, 32, 24);
  ctx.fillStyle = '#131C2E';
  ctx.fillRect(-8, -5, 16, 10);

  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(0, -24);
  ctx.stroke();
  ctx.fillStyle = '#7DD3FC';
  ctx.beginPath();
  ctx.arc(0, -26, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawComet(
  ctx: CanvasRenderingContext2D,
  time: number,
  x: number,
  y: number,
  scale: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(-0.35 + Math.sin(time * 0.4) * 0.03);

  const tail = ctx.createLinearGradient(0, 0, -110, 0);
  tail.addColorStop(0, 'rgba(186, 230, 253, 0.85)');
  tail.addColorStop(0.4, 'rgba(56, 189, 248, 0.45)');
  tail.addColorStop(1, 'rgba(11, 17, 32, 0)');
  ctx.fillStyle = tail;
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.lineTo(-110, -2);
  ctx.lineTo(-110, 2);
  ctx.lineTo(0, 9);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.arc(1, -1, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawAsteroid(
  ctx: CanvasRenderingContext2D,
  time: number,
  x: number,
  y: number,
  size: number,
  vertices: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(time * 0.15 + size);

  ctx.fillStyle = '#CBD5E1';
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < vertices; i++) {
    const angle = (i / vertices) * Math.PI * 2;
    const radius = size * (0.72 + ((i * 37) % 11) / 32);
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.arc(-size * 0.25, -size * 0.15, size * 0.18, 0, Math.PI * 2);
  ctx.arc(size * 0.25, size * 0.18, size * 0.13, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawSpaceStation(
  ctx: CanvasRenderingContext2D,
  time: number,
  x: number,
  y: number,
  scale: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(time * 0.04);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 120, 38, 0.18, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-52, 0);
  ctx.lineTo(52, 0);
  ctx.stroke();

  ctx.fillStyle = '#CBD5E1';
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.4;
  ctx.fillRect(-14, -9, 28, 18);
  ctx.strokeRect(-14, -9, 28, 18);
  ctx.fillStyle = '#131C2E';
  ctx.fillRect(-8, -4, 16, 8);

  ctx.fillStyle = '#38BDF8';
  ctx.fillRect(-66, -10, 14, 20);
  ctx.fillRect(52, -10, 14, 20);
  ctx.strokeRect(-66, -10, 14, 20);
  ctx.strokeRect(52, -10, 14, 20);

  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.arc(-68, -6, 2.5, 0, Math.PI * 2);
  ctx.arc(58, 6, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function renderCreaturesByDepth(
  ctx: CanvasRenderingContext2D,
  depthLevel: 1 | 2 | 3 | 4 | 5,
  width: number,
  height: number,
  time: number,
  waterMinY: number,
  waterMaxY: number
): void {
  if (depthLevel === 1) {
    drawPlanet(ctx, time, width * 0.78, waterMinY + 90, 52, {
      light: '#94A3B8',
      mid: '#38BDF8',
      dark: '#1E3050',
      ring: 'rgba(56, 189, 248, 0.55)'
    });
    drawSatellite(ctx, time, (time * 62) % (width + 180) - 90, waterMinY + 52, 0.85, false);
    drawComet(ctx, time, width - ((time * 90) % (width + 300) - 150), waterMinY + 145, 0.8);
  } else if (depthLevel === 2) {
    drawPlanet(ctx, time, width * 0.2, height * 0.32, 38, {
      light: '#CBD5E1',
      mid: '#38BDF8',
      dark: '#1E3050'
    });
    drawSatellite(ctx, time, width - ((time * 48) % (width + 220) - 110), height * 0.52, 0.7, true);
    drawAsteroid(ctx, time, (time * 26) % (width + 120) - 60, height * 0.66, 16, 7);
  } else if (depthLevel === 3) {
    drawPlanet(ctx, time, width * 0.86, height * 0.38, 64, {
      light: '#7DD3FC',
      mid: '#c026d3',
      dark: '#4a044e',
      ring: 'rgba(148, 163, 184, 0.5)'
    });
    drawComet(ctx, time, (time * 110) % (width + 340) - 170, height * 0.24, 0.9);
    drawAsteroid(ctx, time, width - ((time * 30) % (width + 160) - 80), height * 0.72, 20, 8);
  } else if (depthLevel === 4) {
    drawSpaceStation(ctx, time, width * 0.28, height * 0.4, 0.9);
    drawPlanet(ctx, time, width * 0.82, height * 0.7, 34, {
      light: '#E2E8F0',
      mid: '#38BDF8',
      dark: '#0B1120'
    });
    drawComet(ctx, time, width - ((time * 75) % (width + 280) - 140), height * 0.2, 0.75);
  } else {
    drawPlanet(ctx, time, width * 0.16, waterMaxY - 40, 46, {
      light: '#CBD5E1',
      mid: '#94A3B8',
      dark: '#CBD5E1'
    });
    drawSpaceStation(ctx, time, width * 0.72, waterMaxY - 110, 0.8);
    drawAsteroid(ctx, time, ((time * 22) % (width + 160)) - 80, waterMaxY - 34, 22, 9);
    drawAsteroid(ctx, time, width - (((time * 18) % (width + 160)) - 80), waterMaxY - 60, 14, 7);
  }
}
