// ==================== GLOBAL HELPERS & NAVIGATION ====================
function fracHTML(num, den) {
  return `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;
}

function sqrtHTML(inner) {
  return `<span class="sqrt"><svg class="sqrt-glyph" viewBox="0 0 14 24" preserveAspectRatio="none"><path d="M1 14 L5 22 L13 1" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span class="radicand">${inner}</span></span>`;
}

function drawCanvasTextWithFrac(ctx, parts, x, y, align) {
  ctx.save();
  const baseFont = ctx.font;
  const sizeMatch = baseFont.match(/(\d+(?:\.\d+)?)px/);
  const baseSize = sizeMatch ? parseFloat(sizeMatch[1]) : 12;
  const subSize = Math.max(9.5, baseSize * 0.82);
  const subFont = sizeMatch ? baseFont.replace(/(\d+(?:\.\d+)?)px/, subSize.toFixed(1) + 'px') : baseFont;
  const padX = 3;

  let totalW = 0;
  const metrics = parts.map(p => {
    if (typeof p === 'string') {
      ctx.font = baseFont;
      const w = ctx.measureText(p).width;
      totalW += w;
      return { type: 'text', text: p, w };
    } else {
      ctx.font = subFont;
      const wNum = ctx.measureText(p.num).width;
      const wDen = ctx.measureText(p.den).width;
      const barW = Math.max(wNum, wDen) + 6;
      const w = barW + padX * 2;
      totalW += w;
      return { type: 'frac', num: p.num, den: p.den, barW, w };
    }
  });

  const resolvedAlign = align || ctx.textAlign || 'left';
  let curX = x;
  if (resolvedAlign === 'center') curX = x - totalW / 2;
  else if (resolvedAlign === 'right') curX = x - totalW;

  const barY = y - baseSize * 0.34;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  for (const m of metrics) {
    if (m.type === 'text') {
      ctx.font = baseFont;
      ctx.fillText(m.text, curX, y);
      curX += m.w;
    } else {
      const cx = curX + m.w / 2;
      ctx.font = subFont;
      ctx.textAlign = 'center';
      ctx.fillText(m.num, cx, barY - 2.5);
      ctx.beginPath();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 1.25;
      ctx.moveTo(cx - m.barW / 2, barY);
      ctx.lineTo(cx + m.barW / 2, barY);
      ctx.stroke();
      ctx.fillText(m.den, cx, barY + subSize * 0.92);
      ctx.textAlign = 'left';
      curX += m.w;
    }
  }
  ctx.restore();
}

function closeSidebarMobile() {
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.remove('open');
}

function switchChapter(chId) {
  document.querySelectorAll('.chapter-view').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.chapter-btn').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.sub-nav').forEach(el => el.classList.remove('open'));

  const targetView = document.getElementById('view-' + chId);
  const targetBtn = document.getElementById('btn-' + chId);
  const targetSub = document.getElementById('sub-' + chId);

  if (targetView) targetView.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');
  if (targetSub) targetSub.classList.add('open');

  closeSidebarMobile();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (chId === 'ch6') {
    setTimeout(drawCollisionCanvas, 30);
  }
  if (chId === 'ch7') {
    setTimeout(drawProjectileCanvas, 30);
  }
  if (chId === 'ch8') {
    setTimeout(drawShmCanvas, 30);
  }
  if (chId === 'ch9') {
    setTimeout(drawWaveCanvas, 30);
  }
  if (chId === 'ch10') {
    setTimeout(drawOpticsCanvas, 30);
  }
  if (chId === 'ch11') {
    setTimeout(drawRayOpticsCanvas, 30);
  }
  if (chId === 'ch12') {
    setTimeout(drawSoundCanvas, 30);
  }
  if (chId === 'ch13') {
    setTimeout(drawElectroCanvas, 30);
  }
  if (chId === 'ch14') {
    setTimeout(drawCurrentCanvas, 30);
  }
  if (chId === 'ch15') {
    setTimeout(drawMagnetCanvas, 30);
  }
  if (chId === 'ch16') {
    setTimeout(drawHeatCanvas, 30);
  }
  if (chId === 'ch17') {
    setTimeout(drawFluidCanvas, 30);
  }
  if (chId === 'ch18') {
    setTimeout(drawEmCanvas, 30);
  }
  if (chId === 'ch19') {
    setTimeout(drawAtomCanvas, 30);
  }
  if (chId === 'ch20') {
    setTimeout(drawNuclearCanvas, 30);
  }
}

function stepSlider(id, delta) {
  const el = document.getElementById(id);
  if (!el) return;
  const min = el.min !== '' ? parseFloat(el.min) : -Infinity;
  const max = el.max !== '' ? parseFloat(el.max) : Infinity;
  const stepAttr = el.step && el.step !== 'any' ? parseFloat(el.step) : null;
  const cur = parseFloat(el.value) || 0;
  let next = cur + delta;
  if (stepAttr && Number.isFinite(min)) {
    next = min + Math.round((next - min) / stepAttr) * stepAttr;
  }
  next = Math.min(max, Math.max(min, next));
  const dec = Math.max(
    (String(delta).split('.')[1] || '').length,
    stepAttr ? (String(stepAttr).split('.')[1] || '').length : 0
  );
  el.value = dec > 0 ? Number(next.toFixed(dec)) : Math.round(next);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}

window.addEventListener('resize', () => {
  drawCollisionCanvas();
  drawProjectileCanvas();
  drawShmCanvas();
  drawWaveCanvas();
  drawOpticsCanvas();
  drawRayOpticsCanvas();
  drawSoundCanvas();
  drawElectroCanvas();
  drawCurrentCanvas();
  drawMagnetCanvas();
  drawHeatCanvas();
  drawFluidCanvas();
  drawEmCanvas();
  drawAtomCanvas();
  drawNuclearCanvas();
});

// Initialize everything on load
updatePrefixConv();
buildCh1Anatomy();
renderVernier();
renderMicrometer();
solveKinematics();
buildCh2BasicGraphs();
renderMotionGraphs();
buildDecompDiagrams();
renderInclineSim();
buildCh4Diagrams();
renderBeamSim();
buildCh5Diagrams();
renderEnergySim();
buildCh6Diagrams();
resetCollisionSim();
buildCh7Diagrams();
resetProjSim();
buildCh8Diagrams();
resetShmSim();
buildCh9Diagrams();
resetWaveSim();
waveAnimId = requestAnimationFrame(stepWaveAnim);
buildCh10Diagrams();
drawOpticsCanvas();
buildCh11Diagrams();
drawRayOpticsCanvas();
buildCh12Diagrams();
drawSoundCanvas();
buildCh13Diagrams();
drawElectroCanvas();
buildCh14Diagrams();
drawCurrentCanvas();
buildCh15Diagrams();
drawMagnetCanvas();
buildCh16Diagrams();
drawHeatCanvas();
buildCh17Diagrams();
drawFluidCanvas();
buildCh18Diagrams();
drawEmCanvas();
buildCh19Diagrams();
drawAtomCanvas();
buildCh20Diagrams();
drawNuclearCanvas();
