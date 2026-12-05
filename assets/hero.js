/* Interactive Decision Brief Dossier on the Editorial Home Hero */
(function () {
  const dossier = document.querySelector("[data-dossier]");
  if (!dossier) return;

  const BRIEFS = {
    expansion: {
      tag: "Brief #01 · West Midtown · $2.1M revenue",
      q: "Should we sign a 5-year lease on a second kitchen?",
      seats: [
        { role: "Finance · Former Hospitality CFO", note: "Model labor-to-revenue at 60% capacity before committing fixed rent." },
        { role: "Growth · Corporate Events Lead", note: "Lock in 3 recurring office lunch contracts to cover 70% of the lease." },
        { role: "Operator · 4-Site Food Founder", note: "Test Westside demand in a shared commissary for 90 days first." },
      ],
      decision: "90-day shared-kitchen pilot before signing a 5-year lease.",
      impact: "Saved $140k in upfront buildout risk while validating corporate demand.",
    },
    hvac: {
      tag: "Brief #02 · Alpharetta · 18 technicians",
      q: "How do I step off the trucks without losing service quality?",
      seats: [
        { role: "Operations · Field-Service COO", note: "Move dispatch and job costing onto software before hiring a GM." },
        { role: "People · Trades HR Director", note: "Promote your senior tech to field lead with a clear scorecard." },
        { role: "Finance · Fractional CFO", note: "Bundle annual maintenance plans to smooth out winter cash dips." },
      ],
      decision: "Software + field lead in Q2; general manager hire in Q3.",
      impact: "Owner reclaimed 18 hours/week within two quarters.",
    },
    succession: {
      tag: "Brief #03 · Marietta · $4.8M manufacturing",
      q: "How do we prepare the shop for a management buyout in 24 months?",
      seats: [
        { role: "Succession · M&A Advisor", note: "Separate owner-dependent sales from repeatable estimating systems." },
        { role: "Finance · Commercial Banking Vet", note: "Clean up job-level gross margins for SBA 7(a) buyer underwriting." },
        { role: "Operations · Plant General Manager", note: "Document shop-floor SOPs and cross-train two shift supervisors." },
      ],
      decision: "24-month margin & SOP cleanup ahead of SBA-backed buyout.",
      impact: "Increased projected valuation multiple by 0.8× EBITDA.",
    },
  };

  const tabs = [...dossier.querySelectorAll("[data-brief]")];
  const tagEl = document.getElementById("dos-tag");
  const qEl = document.getElementById("dos-q");
  const seatsEl = document.getElementById("dos-seats");
  const decEl = document.getElementById("dos-dec");
  const impEl = document.getElementById("dos-imp");

  function render(key) {
    const b = BRIEFS[key];
    if (!b) return;
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.brief === key)));
    tagEl.textContent = b.tag;
    qEl.textContent = b.q;
    seatsEl.innerHTML = b.seats
      .map(
        (s) =>
          `<div class="dos-seat"><span class="role">${s.role}</span><p>${s.note}</p></div>`
      )
      .join("");
    decEl.textContent = b.decision;
    impEl.textContent = b.impact;
  }

  tabs.forEach((t) => t.addEventListener("click", () => render(t.dataset.brief)));
  render("expansion");
})();
