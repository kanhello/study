// ==================== GLOBAL HELPERS & NAVIGATION ====================
function fracHTML(num, den) {
  return `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;
}

function sqrtHTML(inner) {
  return `<span class="sqrt"><svg class="sqrt-glyph" viewBox="0 0 14 24" preserveAspectRatio="none"><path d="M1 14 L5 22 L13 1" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span class="radicand">${inner}</span></span>`;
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
