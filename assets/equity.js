/* Interactive Startup Advisor Equity Calculator on startups.html */
(function () {
  const form = document.getElementById("equity-calc");
  if (!form) return;

  // FAST-inspired baseline percentages by stage and commitment level
  const TABLE = {
    idea: { standard: 0.25, strategic: 0.5, expert: 1.0 },
    preseed: { standard: 0.2, strategic: 0.4, expert: 0.8 },
    seed: { standard: 0.15, strategic: 0.3, expert: 0.6 },
    seriesa: { standard: 0.1, strategic: 0.2, expert: 0.4 },
  };

  const $ = (id) => document.getElementById(id);

  function calc() {
    const stage = $("eq-stage").value;
    const level = $("eq-level").value;
    const months = +$("eq-months").value;
    const pct = TABLE[stage][level];
    const monthly = pct / months;

    $("eq-pct").textContent = pct.toFixed(2) + "%";
    $("eq-vest").textContent = `${months} months (3-month cliff)`;
    $("eq-rate").textContent = `${monthly.toFixed(4)}% / month`;
  }

  form.addEventListener("change", calc);
  calc();
})();
