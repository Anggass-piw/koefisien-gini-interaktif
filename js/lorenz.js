/* Perhitungan titik kurva Lorenz dan penggambarannya di canvas. */
(function () {
  function cumulativeShares(values) {
    const n = values.length;
    const total = values.reduce((a, b) => a + b, 0);
    const points = [{ x: 0, y: 0 }];
    let cum = 0;
    values.forEach((v, i) => {
      cum += v;
      points.push({ x: (i + 1) / n, y: total > 0 ? cum / total : 0 });
    });
    return points;
  }

  function draw(canvas, points) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const pad = 52;
    const x0 = pad, y0 = H - pad, size = Math.min(W - pad * 1.4, H - pad * 1.4);
    ctx.clearRect(0, 0, W, H);
    // sumbu & grid
    ctx.strokeStyle = "#c9c2b6"; ctx.lineWidth = 1;
    ctx.font = "12px Segoe UI, system-ui, sans-serif"; ctx.fillStyle = "#66788a";
    for (let i = 0; i <= 5; i++) {
      const gx = x0 + size * i / 5, gy = y0 - size * i / 5;
      ctx.beginPath(); ctx.moveTo(gx, y0); ctx.lineTo(gx, y0 - size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(x0 + size, gy); ctx.stroke();
      ctx.fillText((i * 20) + "%", gx - 10, y0 + 18);
      ctx.fillText((i * 20) + "%", x0 - 36, gy + 4);
    }
    // garis kesetaraan (y = x)
    ctx.strokeStyle = "#8a9aab"; ctx.setLineDash([6, 5]); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + size, y0 - size); ctx.stroke();
    ctx.setLineDash([]);
    // kurva Lorenz + area di bawahnya
    ctx.beginPath();
    points.forEach((p, i) => {
      const px = x0 + size * p.x, py = y0 - size * p.y;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.lineTo(x0 + size, y0); ctx.lineTo(x0, y0); ctx.closePath();
    ctx.fillStyle = "rgba(192, 86, 33, 0.16)"; ctx.fill();
    ctx.beginPath();
    points.forEach((p, i) => {
      const px = x0 + size * p.x, py = y0 - size * p.y;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = "#c05621"; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.fillStyle = "#22303c"; ctx.font = "13px Segoe UI, system-ui, sans-serif";
    ctx.fillText("Kurva Lorenz", x0 + size * 0.42, y0 - size * 0.42 - 12);
    ctx.fillText("Kumulatif penduduk (%)", x0 + size * 0.28, H - 10);
    ctx.save(); ctx.translate(14, y0 - size * 0.55); ctx.rotate(-Math.PI / 2);
    ctx.fillText("Kumulatif pendapatan (%)", 0, 0); ctx.restore();
  }

  window.Lorenz = { cumulativeShares, draw };
})();
