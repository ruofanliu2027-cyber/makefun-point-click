// The painted scene: dusk over Grey Gull point, drawn fresh every frame
// with canvas gradients and shapes — sky, sea, the lighthouse tower, the
// cottage room, Mira the keeper, and Captain Biscuit on his perch.
// Nothing here is an image file; the picture is the code.

import { HOTSPOTS } from './hotspots.js';
import { drawInventory } from './inventory.js';

const W = 1280;
const H = 720;

function sky(ctx, state) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  if (state.lampLit) {
    g.addColorStop(0, '#1b2a4a');
    g.addColorStop(0.6, '#e8905a');
    g.addColorStop(1, '#f4c98a');
  } else {
    g.addColorStop(0, '#232f52');
    g.addColorStop(0.55, '#7a5a7a');
    g.addColorStop(1, '#e08a52');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 420);
  // low sun, sinking
  ctx.fillStyle = state.lampLit ? '#ffd970' : '#f4a259';
  ctx.beginPath();
  ctx.arc(1080, 330, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(244, 162, 89, 0.35)';
  ctx.beginPath();
  ctx.arc(1080, 330, 64, 0, Math.PI * 2);
  ctx.fill();
  // drifting clouds
  ctx.fillStyle = 'rgba(244, 227, 194, 0.28)';
  for (const [cx, cy, cw] of [[220, 90, 180], [520, 60, 220], [860, 120, 160]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, cw / 2, 18, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function sea(ctx) {
  const g = ctx.createLinearGradient(0, 420, 0, 560);
  g.addColorStop(0, '#3d5a80');
  g.addColorStop(1, '#16283f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 420, W, 140);
  ctx.strokeStyle = 'rgba(244, 227, 194, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i += 1) {
    const y = 445 + i * 16;
    ctx.beginPath();
    ctx.moveTo(60 + i * 40, y);
    ctx.quadraticCurveTo(200 + i * 60, y - 6, 360 + i * 50, y);
    ctx.quadraticCurveTo(700, y + 5, 1220 - i * 30, y);
    ctx.stroke();
  }
  // a little fishing boat heading home
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.moveTo(180, 500);
  ctx.lineTo(260, 500);
  ctx.lineTo(240, 520);
  ctx.lineTo(200, 520);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f4e3c2';
  ctx.beginPath();
  ctx.moveTo(220, 498);
  ctx.lineTo(220, 462);
  ctx.lineTo(252, 498);
  ctx.closePath();
  ctx.fill();
}

function lighthouse(ctx, state) {
  // the tower, left of centre, with the great lamp at its top
  ctx.fillStyle = '#e8dcc3';
  ctx.beginPath();
  ctx.moveTo(600, 420);
  ctx.lineTo(618, 190);
  ctx.lineTo(662, 190);
  ctx.lineTo(680, 420);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a33b2e';
  for (const y of [250, 320, 390]) {
    ctx.fillRect(608 + (y - 190) * 0.02, y, 66 - (y - 190) * 0.04, 26);
  }
  // lamp room
  ctx.fillStyle = '#2b2118';
  ctx.fillRect(606, 148, 68, 48);
  ctx.fillStyle = state.lampLit ? '#ffe9a3' : '#5a6a72';
  ctx.beginPath();
  ctx.arc(640, 168, 26, 0, Math.PI * 2);
  ctx.fill();
  if (state.lampLit) {
    ctx.fillStyle = 'rgba(255, 233, 163, 0.85)';
    ctx.beginPath();
    ctx.arc(640, 168, 34, 0, Math.PI * 2);
    ctx.fill();
    // the beam sweeping out to sea
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#ffe9a3';
    ctx.beginPath();
    ctx.moveTo(640, 168);
    ctx.lineTo(1280, 90);
    ctx.lineTo(1280, 300);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // roof cap
  ctx.fillStyle = '#a33b2e';
  ctx.beginPath();
  ctx.moveTo(600, 150);
  ctx.lineTo(640, 118);
  ctx.lineTo(680, 150);
  ctx.closePath();
  ctx.fill();
}

function cottageFloor(ctx, state) {
  // the cottage room floor and wall band across the bottom
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(0, 560, W, 160);
  ctx.fillStyle = '#7d5738';
  for (let x = 0; x < W; x += 90) ctx.fillRect(x, 560, 2, 160);
  ctx.fillStyle = '#3d2c1e';
  ctx.fillRect(0, 556, W, 6);
  // rug
  ctx.fillStyle = '#8c2f2f';
  ctx.beginPath();
  ctx.ellipse(640, 640, 210, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 640, 180, 26, 0, 0, Math.PI * 2);
  ctx.stroke();
  // sea chest, left
  ctx.fillStyle = state.chestOpen ? '#8a6a3f' : '#5d3f22';
  ctx.beginPath();
  ctx.roundRect(118, 470, 190, 120, 10);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (state.chestOpen) {
    ctx.fillStyle = '#3d2c1e';
    ctx.beginPath();
    ctx.roundRect(118, 428, 190, 46, 10);
    ctx.fill();
    ctx.fillStyle = '#ffe9a3';
    ctx.beginPath();
    ctx.arc(210, 470, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5d7d8c';
    ctx.beginPath();
    ctx.roundRect(196, 452, 28, 22, 4);
    ctx.fill();
  } else {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(213, 520, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2b2118';
    ctx.beginPath();
    ctx.arc(213, 520, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // old radio, on a stool
  ctx.fillStyle = '#4a3524';
  ctx.fillRect(330, 560, 120, 14);
  ctx.fillStyle = '#7a5a3a';
  ctx.beginPath();
  ctx.roundRect(340, 500, 100, 62, 8);
  ctx.fill();
  ctx.fillStyle = state.radioOn ? '#ffe9a3' : '#2b2118';
  ctx.beginPath();
  ctx.arc(365, 530, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(425, 505);
  ctx.lineTo(455, 470);
  ctx.stroke();
  // tide chart, pinned on the wall right
  ctx.fillStyle = '#f4e3c2';
  ctx.beginPath();
  ctx.roundRect(880, 330, 130, 150, 6);
  ctx.fill();
  ctx.strokeStyle = '#8a7a52';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = '#3d5a80';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(895, 450);
  for (let x = 0; x <= 100; x += 10) ctx.lineTo(895 + x, 450 - 28 * Math.sin(x / 16));
  ctx.stroke();
  ctx.fillStyle = '#2b2118';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIDE CHART', 945, 350);
  ctx.font = '11px Georgia, serif';
  ctx.fillText('high water: midnight', 945, 468);
}

function mira(ctx, state) {
  // Mira the keeper, standing by the lamp controls, drawn by silhouette:
  // yellow oilskin coat, red scarf, hair in a bun, hand on the lamp lever.
  const x = 760;
  const y = 560;
  ctx.save();
  ctx.translate(x, y);
  // coat
  ctx.fillStyle = '#e8b93c';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.quadraticCurveTo(-40, -90, -16, -108);
  ctx.lineTo(16, -108);
  ctx.quadraticCurveTo(40, -90, 34, 0);
  ctx.closePath();
  ctx.fill();
  // coat buttons and belt
  ctx.fillStyle = '#2b2118';
  for (const by of [-84, -60, -36]) {
    ctx.beginPath();
    ctx.arc(0, by, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#8c2f2f';
  ctx.fillRect(-34, -28, 68, 8);
  // head and bun
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -128, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2f1d';
  ctx.beginPath();
  ctx.arc(0, -136, 20, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -152, 9, 0, Math.PI * 2);
  ctx.fill();
  // red scarf, fluttering
  ctx.fillStyle = '#a33b2e';
  ctx.fillRect(-18, -112, 36, 10);
  ctx.beginPath();
  ctx.moveTo(14, -108);
  ctx.quadraticCurveTo(44, -116, 52, -100);
  ctx.quadraticCurveTo(30, -98, 14, -100);
  ctx.closePath();
  ctx.fill();
  // arm reaching to the lamp lever
  ctx.strokeStyle = '#e8b93c';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -92);
  ctx.quadraticCurveTo(-52, -108, -78, -136);
  ctx.stroke();
  // boots
  ctx.fillStyle = '#2b2118';
  ctx.fillRect(-30, -6, 24, 10);
  ctx.fillRect(8, -6, 24, 10);
  ctx.restore();
  // her name tag
  ctx.fillStyle = '#f4e3c2';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Mira, keeper of Grey Gull', x, y + 30);
}

function gull(ctx, state) {
  // Captain Biscuit, the one-eyed gull, on his driftwood perch.
  const x = 1055;
  const y = 205;
  ctx.save();
  ctx.translate(x, y);
  // perch
  ctx.strokeStyle = '#4a3524';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-52, 52);
  ctx.quadraticCurveTo(0, 40, 52, 52);
  ctx.stroke();
  // body
  ctx.fillStyle = '#f4f4f0';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 26, -0.2, 0, Math.PI * 2);
  ctx.fill();
  // wing
  ctx.fillStyle = '#c9ccd4';
  ctx.beginPath();
  ctx.ellipse(-6, 2, 26, 14, -0.3, 0, Math.PI * 2);
  ctx.fill();
  // head
  ctx.fillStyle = '#f4f4f0';
  ctx.beginPath();
  ctx.arc(24, -26, 16, 0, Math.PI * 2);
  ctx.fill();
  // beak
  ctx.fillStyle = '#e8a13c';
  ctx.beginPath();
  ctx.moveTo(36, -30);
  ctx.lineTo(52, -24);
  ctx.lineTo(36, -20);
  ctx.closePath();
  ctx.fill();
  // one good eye (the other is a sailor's patch)
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(28, -30, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(18, -30, 7, 0, Math.PI * 2);
  ctx.fill();
  // tail
  ctx.fillStyle = '#c9ccd4';
  ctx.beginPath();
  ctx.moveTo(-30, 4);
  ctx.lineTo(-52, 14);
  ctx.lineTo(-30, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#f4e3c2';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Captain Biscuit', x, y + 72);
}

function hotspotRings(ctx, state) {
  // pulsing golden rings + labels, so the hotspots look usable at a glance
  const pulse = 0.55 + 0.45 * Math.sin(state.time * 2.4);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 14px Georgia, serif';
  for (const spot of HOTSPOTS) {
    const s = spot.shape;
    ctx.strokeStyle = `rgba(255, 217, 112, ${0.45 + 0.4 * pulse})`;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    if (s.kind === 'circle') ctx.arc(s.x, s.y, s.r + 6 + 2 * pulse, 0, Math.PI * 2);
    else ctx.roundRect(s.x - 8, s.y - 8, s.w + 16, s.h + 16, 10);
    ctx.stroke();
    ctx.setLineDash([]);
    const lx = s.kind === 'circle' ? s.x : s.x + s.w / 2;
    const ly = s.kind === 'circle' ? s.y - s.r - 16 : s.y - 14;
    ctx.fillStyle = 'rgba(16, 24, 38, 0.8)';
    const tw = ctx.measureText(spot.label).width + 16;
    ctx.beginPath();
    ctx.roundRect(lx - tw / 2, ly - 12, tw, 22, 8);
    ctx.fill();
    ctx.fillStyle = '#ffd970';
    ctx.fillText(spot.label, lx, ly + 4);
  }
  ctx.restore();
}

function dialogueBar(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(16, 24, 38, 0.9)';
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(24, 596, 1232, 44, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffd970';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${state.speaker}:`, 44, 619);
  ctx.fillStyle = '#f4e3c2';
  ctx.font = '16px Georgia, serif';
  const text = state.line.length > 108 ? `${state.line.slice(0, 105)}…` : state.line;
  ctx.fillText(text, 44 + ctx.measureText(`${state.speaker}: `).width + 24, 619);
  ctx.restore();
}

function winBanner(ctx, state) {
  if (!state.won) return;
  ctx.save();
  ctx.fillStyle = 'rgba(16, 24, 38, 0.85)';
  ctx.beginPath();
  ctx.roundRect(390, 24, 500, 52, 12);
  ctx.fill();
  ctx.strokeStyle = '#ffd970';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd970';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✦ The light is lit — dawn can come ✦', 640, 51);
  ctx.restore();
}

function hoverTip(ctx, state, mx, my) {
  if (!state.hoverLabel) return;
  ctx.save();
  ctx.font = 'bold 14px Georgia, serif';
  const tw = ctx.measureText(state.hoverLabel).width + 18;
  ctx.fillStyle = 'rgba(16, 24, 38, 0.92)';
  ctx.beginPath();
  ctx.roundRect(mx + 14, my - 30, tw, 24, 8);
  ctx.fill();
  ctx.fillStyle = '#ffd970';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.hoverLabel, mx + 23, my - 18);
  ctx.restore();
}

/** Paint the whole frame. `mx, my` are the pointer's canvas coords. */
export function drawScene(ctx, state, mx, my) {
  sky(ctx, state);
  sea(ctx);
  lighthouse(ctx, state);
  cottageFloor(ctx, state);
  mira(ctx, state);
  gull(ctx, state);
  hotspotRings(ctx, state);
  dialogueBar(ctx, state);
  drawInventory(ctx, state);
  winBanner(ctx, state);
  hoverTip(ctx, state, mx, my);
}
