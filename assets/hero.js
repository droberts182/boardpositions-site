/* Home hero: interactive boardroom simulation.
   Switchable example boards with SVG connection lines, sequential advisor quotes, and owner decision. */
(function () {
  const fig = document.querySelector(".table-hero");
  if (!fig) return;

  const BOARDS = {
    catering: {
      q: "Do we open a second kitchen?",
      meta: "90 min · 3 advisors · West Midtown",
      owner: "Catering owner",
      seats: [
        ["Finance", "Former restaurant-group CFO", "Pricing, cash flow", "Price weddings per guest, not per event."],
        ["Growth", "Events marketing lead", "Corporate accounts", "Three office lunch accounts would cover the lease."],
        ["Industry", "Multi-site food operator", "Opened 4 kitchens", "Rent a shared kitchen before you sign anything."],
      ],
      decision: "Test demand in a shared kitchen for 90 days.",
    },
    hvac: {
      q: "Can I step off the trucks this year?",
      meta: "90 min · 3 advisors · Alpharetta",
      owner: "Contractor owner",
      seats: [
        ["Operations", "Field-service COO", "Dispatch & software", "Put dispatch on software before you hire a manager."],
        ["People", "HR director, trades", "Hiring a general manager", "Promote your best tech to field lead first."],
        ["Finance", "Fractional CFO", "Service contracts", "Maintenance plans will smooth out the slow months."],
      ],
      decision: "Hire a general manager in Q3, once dispatch runs itself.",
    },
    saas: {
      q: "Who are our first ten customers?",
      meta: "60 min monthly · 3 advisors · Midtown",
      owner: "Founders",
      seats: [
        ["Sales", "B2B sales VP", "First ten customers", "Sell to five clinics you can visit in person."],
        ["Product", "Product lead, health tech", "Clinic workflows", "Charge from day one, even if it's small."],
        ["Capital", "Angel investor", "Pre-seed round", "Raise after ten paying clinics, not before."],
      ],
      decision: "Land ten paying clinics before raising.",
    },
  };

  const KEYS = Object.keys(BOARDS);
  const $ = (id) => document.getElementById(id);
  const stage = fig.querySelector(".th-stage");
  const tabs = [...fig.querySelectorAll("[data-board]")];
  const seats = [...fig.querySelectorAll(".th-seat[data-i]")];
  const owner = fig.querySelector(".th-owner");
  const svg = fig.querySelector(".th-links");
  const say = $("th-say");
  const sayWho = say.querySelector(".th-say-who");
  const sayWhat = say.querySelector(".th-say-what");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NS = "http://www.w3.org/2000/svg";

  let run = 0;
  let pinned = false;
  let visible = true;
  let current = KEYS[0];

  const wait = (ms, id) =>
    new Promise((res, rej) => {
      const t0 = performance.now();
      (function tick() {
        if (id !== run) return rej("cancelled");
        if (!visible || document.hidden) return setTimeout(tick, 250);
        if (performance.now() - t0 >= ms) return res();
        setTimeout(tick, Math.min(60, ms));
      })();
    });

  function center(el) {
    const s = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 };
  }

  function drawLines(activeIdx) {
    if (!svg || !owner) return;
    svg.innerHTML = "";
    const o = center(owner);
    seats.forEach((seat, idx) => {
      const p = center(seat);
      const line = document.createElementNS(NS, "line");
      line.setAttribute("x1", o.x.toFixed(1));
      line.setAttribute("y1", o.y.toFixed(1));
      line.setAttribute("x2", p.x.toFixed(1));
      line.setAttribute("y2", p.y.toFixed(1));
      if (idx === activeIdx) line.classList.add("active");
      svg.appendChild(line);
    });
  }

  function populate(key) {
    const b = BOARDS[key];
    current = key;
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.board === key)));
    $("th-q").textContent = b.q;
    $("th-meta").textContent = b.meta;
    $("th-owner").textContent = b.owner;
    seats.forEach((el, i) => {
      const [role, title, focus] = b.seats[i];
      el.querySelector(".role").textContent = role;
      el.querySelector("strong").textContent = title;
      el.querySelector("small").textContent = focus;
      el.classList.remove("speaking");
    });
    drawLines(-1);
  }

  async function play(key) {
    const id = ++run;
    populate(key);
    const b = BOARDS[key];

    if (!reduce) {
      seats.forEach((s) => s.classList.add("entering"));
      await wait(60, id).catch(() => {});
      if (id !== run) return;
      seats.forEach((s) => s.classList.remove("entering"));
    }

    try {
      await wait(450, id);
      drawLines(-1);
      for (let i = 0; i < b.seats.length; i++) {
        seats.forEach((s, idx) => s.classList.toggle("speaking", idx === i));
        drawLines(i);
        sayWho.textContent = b.seats[i][0] + " advisor";
        sayWhat.textContent = "“" + b.seats[i][3] + "”";
        await wait(2700, id);
      }
      seats.forEach((s) => s.classList.remove("speaking"));
      drawLines(-1);
      sayWho.textContent = "Decision";
      sayWhat.textContent = b.decision;
      await wait(3200, id);

      if (!pinned) {
        const next = KEYS[(KEYS.indexOf(key) + 1) % KEYS.length];
        play(next);
      }
    } catch {
      // Cancelled by tab click
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      pinned = true;
      play(tab.dataset.board);
    });
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    }).observe(fig);
  }

  window.addEventListener("resize", () => drawLines(-1));
  play(current);
})();
