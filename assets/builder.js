/* Interactive Board Builder on businesses.html */
(function () {
  const form = document.getElementById("builder");
  if (!form) return;

  const SEATS = {
    cash: { role: "Finance", title: "Finance advisor", why: "Pricing, margins, cash flow and lender conversations." },
    sales: { role: "Sales", title: "Sales & business development advisor", why: "Building a pipeline and landing larger accounts." },
    marketing: { role: "Marketing", title: "Marketing & brand advisor", why: "Positioning, local marketing and getting found online." },
    people: { role: "People", title: "People & operations advisor", why: "Hiring, managers, pay and keeping good staff." },
    ops: { role: "Operations", title: "Operations advisor", why: "Systems, processes and getting the owner out of the day-to-day." },
    expand: { role: "Growth", title: "Multi-location operator", why: "Someone who has opened a second site in your industry." },
    tech: { role: "Technology", title: "Technology advisor", why: "Software choices, automation and online ordering or booking." },
    exit: { role: "Succession", title: "Succession & exit advisor", why: "Valuation, buyers, and handing over the business." },
    capital: { role: "Capital", title: "Capital & lending advisor", why: "SBA loans, lines of credit, and outside investors." },
  };

  const FMT = {
    room: { title: "One-time decision room", meetings: 1, length: "60 minutes", cadence: "one session" },
    lite: { title: "Three-seat advisory board", meetings: 4, length: "90 minutes", cadence: "quarterly" },
    monthly: { title: "Three-seat advisory board, monthly", meetings: 12, length: "60 minutes", cadence: "monthly" },
  };

  const HONOR = { 1: 150, 2: 250, 3: 400, 4: 600 };
  const PLATFORM = { room: 450, lite: 1500 + 149 * 12, monthly: 1500 + 149 * 12 };

  const $ = (id) => document.getElementById(id);
  const money = (n) => "$" + n.toLocaleString("en-US");

  function limitChallenges(e) {
    const boxes = [...form.querySelectorAll("#b-chal input")];
    const on = boxes.filter((b) => b.checked);
    if (on.length > 3 && e && e.target.checked) e.target.checked = false;
  }

  function render() {
    const ind = $("b-ind").value;
    const rev = +$("b-rev").value;
    const team = $("b-team").value;
    const fmtKey = form.querySelector('input[name="fmt"]:checked').value;
    const fmt = FMT[fmtKey];
    let chal = [...form.querySelectorAll("#b-chal input:checked")].map((b) => b.value);
    if (!chal.length) chal = ["cash", "sales"];

    const seats = [];
    const industrySeat = {
      role: "Industry",
      title: `Experienced ${ind === "Other" ? "industry" : ind.toLowerCase()} operator`,
      why: `Someone who has already grown a ${ind === "Other" ? "business like yours" : ind.toLowerCase() + " business"} past your size.`,
    };

    if (chal.includes("expand")) {
      seats.push({
        ...SEATS.expand,
        title: `Multi-location ${ind === "Other" ? "" : ind.toLowerCase() + " "}operator`.replace("  ", " "),
      });
    } else {
      seats.push(industrySeat);
    }

    for (const c of chal) {
      if (c === "expand") continue;
      if (seats.length < 3) seats.push(SEATS[c]);
    }
    for (const f of ["cash", "marketing", "ops"]) {
      if (seats.length < 3 && !seats.some((s) => s.role === SEATS[f].role)) seats.push(SEATS[f]);
    }

    $("r-title").textContent = fmt.title;
    $("r-seats").innerHTML = seats
      .map(
        (s, i) =>
          `<div class="rec"><div class="avatar">${i + 1}</div><div><strong>${s.title}</strong><p>${s.why}</p></div></div>`
      )
      .join("");

    const honorTotal = HONOR[rev] * 3 * fmt.meetings;
    const platform = PLATFORM[fmtKey];
    $("r-cost").innerHTML =
      `<dt>Meetings</dt><dd>${fmt.meetings} × ${fmt.length}</dd>` +
      `<dt>BoardPositions fee</dt><dd>${money(platform)}${fmtKey === "room" ? "" : " first year"}</dd>` +
      `<dt>Suggested honoraria</dt><dd>${money(honorTotal)}</dd>` +
      `<dt>Estimated total</dt><dd>${money(platform + honorTotal)}</dd>`;

    const first = seats[1] || seats[0];
    $("r-draft").textContent =
      `${first.title} wanted\n` +
      `${ind} business · Atlanta area · ${team} people\n\n` +
      `We're a growing ${ind === "Other" ? "" : ind.toLowerCase() + " "}business looking for an advisor to ` +
      `${fmtKey === "room" ? "join a one-time 60-minute decision session" : "join a 3-seat advisory board (" + fmt.cadence + ")"}.\n` +
      `Focus: ${first.why}\n` +
      `Honorarium: ${money(HONOR[rev])} per meeting · Non-fiduciary advisory role.`;
  }

  form.addEventListener("change", (e) => {
    limitChallenges(e);
    render();
  });
  render();
})();
