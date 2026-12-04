/* Category filter for features.html */
(function () {
  const bar = document.querySelector("[data-feature-filter]");
  if (!bar) return;
  const btns = [...bar.querySelectorAll(".filter-btn")];
  const cards = [...document.querySelectorAll("[data-cat]")];

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      btns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      cards.forEach((card) => {
        const cats = card.dataset.cat.split(" ");
        card.hidden = f !== "all" && !cats.includes(f);
      });
    });
  });
})();
