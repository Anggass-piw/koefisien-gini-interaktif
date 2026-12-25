/* Menghubungkan slider desil, preset, perhitungan Gini, dan gambar Lorenz. */
(function () {
  const PRESETS = {
    equal: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    indonesia: [1.2, 2.0, 2.6, 3.2, 4.0, 4.8, 5.8, 7.2, 9.5, 16.0],
    gap: [0.5, 0.7, 0.9, 1.2, 1.6, 2.2, 3.0, 4.2, 6.0, 15.0]
  };
  const container = document.getElementById("sliders");
  const canvas = document.getElementById("lorenz");
  const inputs = [];

  function render() {
    const values = inputs.map((inp) => parseFloat(inp.value));
    inputs.forEach((inp) => { inp.nextElementSibling.textContent = parseFloat(inp.value).toFixed(1); });
    const g = window.GiniCalc.gini(values);
    document.getElementById("gini-value").textContent = g.toFixed(3);
    document.getElementById("gini-category").textContent = window.GiniCalc.category(g);
    document.getElementById("ratio-value").textContent = window.GiniCalc.ratio(values);
    window.Lorenz.draw(canvas, window.Lorenz.cumulativeShares(values));
  }

  for (let i = 0; i < 10; i++) {
    const row = document.createElement("label");
    row.className = "slider-row";
    row.innerHTML = `<span>Desil ${i + 1}</span><input type="range" min="0.2" max="25" step="0.1" value="${PRESETS.indonesia[i]}"><output>${PRESETS.indonesia[i].toFixed(1)}</output>`;
    const input = row.querySelector("input");
    input.addEventListener("input", render);
    inputs.push(input);
    container.appendChild(row);
  }
  document.querySelectorAll("button[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const vals = PRESETS[btn.dataset.preset];
      inputs.forEach((inp, i) => { inp.value = vals[i]; });
      render();
    });
  });
  render();
})();
