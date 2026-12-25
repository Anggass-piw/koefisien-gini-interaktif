/* Perhitungan koefisien Gini dan kategorinya dari data pendapatan. */
(function () {
  function gini(values) {
    const n = values.length;
    const total = values.reduce((a, b) => a + b, 0);
    if (n === 0 || total <= 0) return 0;
    let area = 0;
    let cum = 0;
    for (let i = 0; i < n; i++) {
      cum += values[i];
      area += (cum / total) / n;
    }
    return Math.max(0, Math.min(1, 1 - 2 * area));
  }

  function category(g) {
    if (g < 0.2) return "Sangat Merata";
    if (g < 0.3) return "Merata";
    if (g < 0.4) return "Sedang";
    if (g < 0.5) return "Timpang";
    return "Sangat Timpang";
  }

  function ratio(values) {
    const clean = values.filter((v) => v > 0);
    if (clean.length < 2) return "-";
    return (clean[clean.length - 1] / clean[0]).toFixed(1) + "x";
  }

  window.GiniCalc = { gini, category, ratio };
})();
