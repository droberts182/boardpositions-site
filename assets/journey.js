/* Interactive "How it works" 4-step journey on the home page. */
(function () {
  const wrap = document.querySelector("[data-journey]");
  if (!wrap) return;

  const STEPS = [
    {
      eyebrow: "Step 01 · 15 minutes",
      title: "Tell us what you're building and what's hard right now.",
      body: "Answer a short intake about your revenue, team size, and the two or three decisions keeping you up at night. No pitch deck or 20-page questionnaire required.",
      preview: "Intake summary\n• Company: Peachtree Catering Co. ($1.8M, 14 staff)\n• Decisions: Second kitchen lease, corporate lunch pricing\n• Cadence: Quarterly, 90 minutes, West Midtown",
    },
    {
      eyebrow: "Step 02 · Week 1–2",
      title: "Pick three complementary seats — not three of the same.",
      body: "We design a balanced three-seat board: usually a finance person, a growth/sales operator, and someone who has already scaled a business like yours. You approve every person before they join.",
      preview: "Recommended seats\n1. Finance · Former restaurant-group CFO\n2. Growth · B2B corporate catering sales lead\n3. Operator · Multi-unit kitchen founder",
    },
    {
      eyebrow: "Step 03 · Week 3",
      title: "Sign one plain-English advisory agreement.",
      body: "Everyone signs a standard, non-fiduciary advisory agreement covering confidentiality, term length (12 months), meeting cadence, and honorarium or equity.",
      preview: "Agreement ready\n• Role: Advisory board member (non-fiduciary)\n• Term: 12 months, cancelable with 30 days' notice\n• Honorarium: $250 / quarterly meeting",
    },
    {
      eyebrow: "Step 04 · Ongoing",
      title: "Show up to a structured 90-minute meeting.",
      body: "Your boardroom sends the pre-read reminder 48 hours ahead, keeps the meeting focused on one big decision, and tracks the 3 commitments until next quarter.",
      preview: "Q2 Action tracker\n[✓] Model shared-kitchen unit economics (Owner)\n[✓] Intro to 3 Buckhead office managers (Growth)\n[ ] Review 90-day pilot numbers on July 14 (All)",
    },
  ];

  const btns = [...wrap.querySelectorAll(".j-step")];
  const ey = wrap.querySelector("[data-j-eyebrow]");
  const ti = wrap.querySelector("[data-j-title]");
  const bo = wrap.querySelector("[data-j-body]");
  const pr = wrap.querySelector("[data-j-preview]");

  function select(idx) {
    const s = STEPS[idx];
    if (!s) return;
    btns.forEach((b, i) => b.setAttribute("aria-current", i === idx ? "step" : "false"));
    ey.textContent = s.eyebrow;
    ti.textContent = s.title;
    bo.textContent = s.body;
    pr.textContent = s.preview;
  }

  btns.forEach((btn, idx) => {
    btn.addEventListener("click", () => select(idx));
  });
  select(0);
})();
