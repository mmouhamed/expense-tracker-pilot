export function drawCategoryChart(canvas, totals) {
  const ratio = window.devicePixelRatio || 1;
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  ctx.clearRect(0, 0, width, height);
  const entries = Object.entries(totals);
  const max = Math.max(1, ...entries.map(([, pence]) => pence));
  const barH = 24, gap = 12;
  entries.forEach(([category, pence], i) => {
    const y = i * (barH + gap);
    const w = ((width - 120) * pence) / max;
    ctx.fillStyle = "#1a7a8a";
    ctx.fillRect(110, y, w, barH);
    ctx.fillText(category, 0, y + 17);
  });
}
