/* Interactive Open Seats directory on seats.html */
(function () {
  const list = document.getElementById("seats-list");
  if (!list) return;

  const SEATS = [
    {
      id: "bp-101",
      type: "business",
      role: "Finance",
      title: "Fractional CFO / Finance Advisor",
      company: "West Midtown Catering Group",
      location: "Atlanta, GA (Hybrid)",
      comp: "$250 / quarterly meeting",
      desc: "Help a 14-person catering company evaluate a second kitchen lease, tighten event margin pricing, and prepare for an SBA line of credit.",
    },
    {
      id: "bp-102",
      type: "business",
      role: "Operations",
      title: "Field Operations & Dispatch Advisor",
      company: "North Metro HVAC & Plumbing",
      location: "Alpharetta, GA",
      comp: "$350 / quarterly meeting",
      desc: "Guide an owner stepping off the trucks: dispatch software transition, field-lead promotion, and recurring maintenance contracts.",
    },
    {
      id: "bp-103",
      type: "startup",
      role: "Sales",
      title: "B2B Healthcare Sales Advisor",
      company: "ClinicFlow (Pre-seed SaaS)",
      location: "Midtown Atlanta / Remote",
      comp: "0.40% equity (24-mo vest)",
      desc: "Help two technical founders close their first 10 independent physical-therapy clinics in Georgia.",
    },
    {
      id: "bp-104",
      type: "business",
      role: "Marketing",
      title: "Local Brand & Demand Advisor",
      company: "Peachtree Pediatric Dental",
      location: "Decatur, GA",
      comp: "$250 / quarterly meeting",
      desc: "Build a repeatable local referral and Google Maps engine as the practice opens a second neighborhood office.",
    },
    {
      id: "bp-105",
      type: "startup",
      role: "Technology",
      title: "Logistics & EDI Architecture Advisor",
      company: "FreightPulse (Seed)",
      location: "Atlanta, GA",
      comp: "0.30% equity (24-mo vest)",
      desc: "Advise engineering leadership on carrier integrations, SOC 2 readiness, and enterprise security questionnaires.",
    },
    {
      id: "bp-106",
      type: "business",
      role: "Finance",
      title: "Succession & Exit Readiness Advisor",
      company: "Southeast Custom Millwork",
      location: "Marietta, GA",
      comp: "$500 / quarterly meeting",
      desc: "Clean up job-costing financials and build a 24-month transition plan ahead of a management buyout or strategic sale.",
    },
  ];

  const typeBtns = [...document.querySelectorAll("[data-seat-type]")];
  const roleSel = document.getElementById("seat-role");
  const searchIn = document.getElementById("seat-search");
  const countEl = document.getElementById("seat-count");
  let activeType = "all";

  function render() {
    const role = roleSel ? roleSel.value : "all";
    const q = (searchIn ? searchIn.value : "").trim().toLowerCase();

    const filtered = SEATS.filter((s) => {
      if (activeType !== "all" && s.type !== activeType) return false;
      if (role !== "all" && s.role.toLowerCase() !== role) return false;
      if (q && !(s.title + " " + s.company + " " + s.desc + " " + s.location).toLowerCase().includes(q)) return false;
      return true;
    });

    if (countEl) countEl.textContent = `${filtered.length} example open ${filtered.length === 1 ? "seat" : "seats"}`;

    if (!filtered.length) {
      list.innerHTML = '<div class="card"><p class="muted">No seats match that filter. Try clearing the search or choosing "All".</p></div>';
      return;
    }

    list.innerHTML = filtered
      .map(
        (s) => `
      <article class="card">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap">
          <span class="tag ${s.type === "startup" ? "ok" : ""}">${s.type === "startup" ? "Startup" : "Small business"} · ${s.role}</span>
          <span class="mono fine">${s.comp}</span>
        </div>
        <h3>${s.title}</h3>
        <p class="fine">${s.company} · ${s.location}</p>
        <p>${s.desc}</p>
        <div class="cta-row" style="margin-top:6px">
          <a class="btn small" href="advisors.html?seat=${encodeURIComponent(s.title)}#apply">Express interest</a>
        </div>
      </article>`
      )
      .join("");
  }

  typeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeType = btn.dataset.seatType;
      typeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      render();
    });
  });
  if (roleSel) roleSel.addEventListener("change", render);
  if (searchIn) searchIn.addEventListener("input", render);
  render();
})();
