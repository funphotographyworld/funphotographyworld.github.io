/* Portfolio page: category filter, studio/outdoor filter for portraits,
   and a balanced masonry gallery. Photos come from portfolio-data.js. */
{
  const PHOTOS = window.PORTFOLIO || [];
  const CATS = window.CATEGORIES || [];
  const esc = window.FPW.esc;

  const filterRow = document.querySelector("[data-filters]");
  const intro = document.querySelector("[data-cat-intro]");
  const grid = document.querySelector("[data-masonry]");
  const filterBar = document.querySelector(".filters");
  const baseTitle = document.title;

  let current = "all";   // category id or "all"
  let type = "all";      // portraits only: all | studio | outdoor
  let cols = 0;

  /* All work: spread each category evenly through the list so the mix stays varied */
  const allMixed = () => CATS
    .flatMap((c) => {
      const list = PHOTOS.filter((p) => p.category === c.id);
      return list.map((p, i) => ({ p, at: (i + 0.5) / list.length }));
    })
    .sort((a, b) => a.at - b.at)
    .map((x) => x.p);

  const photosFor = () => {
    if (current === "all") return allMixed();
    return PHOTOS.filter((p) => p.category === current && (type === "all" || p.type === type));
  };

  /* ---------- Filter chips ---------- */
  filterRow.innerHTML = [{ id: "all", name: "All work" }, ...CATS].map((c) => {
    const n = c.id === "all" ? PHOTOS.length : PHOTOS.filter((p) => p.category === c.id).length;
    return `<button type="button" class="chip" data-cat="${esc(c.id)}" aria-pressed="false">${esc(c.name)}<span>${n}</span></button>`;
  }).join("");

  /* ---------- Heading, intro and booking link for the chosen category ---------- */
  const renderIntro = () => {
    const cat = CATS.find((c) => c.id === current);
    const list = photosFor();
    if (!cat) {
      intro.innerHTML = `
        <div>
          <h2>All work</h2>
          <p class="muted">A mix from every kind of shoot. Choose a category above to see one at a time.</p>
        </div>`;
      return;
    }
    const portraits = PHOTOS.filter((p) => p.category === "portraits");
    const typeChips = current === "portraits" ? `
      <div class="subfilters" role="group" aria-label="Portrait setting">
        ${[["all", "All portraits", portraits.length],
           ["studio", "Studio", portraits.filter((p) => p.type === "studio").length],
           ["outdoor", "Outdoor", portraits.filter((p) => p.type === "outdoor").length]]
          .map(([id, label, n]) => `<button type="button" class="chip chip--small" data-type="${id}" aria-pressed="${type === id}">${label}<span>${n}</span></button>`).join("")}
      </div>` : "";
    intro.innerHTML = `
      <div>
        <h2>${esc(cat.name)}</h2>
        <p class="muted">${esc(cat.intro || "")}</p>
        ${typeChips}
      </div>
      <a class="btn btn--ink" href="booking.html?service=${encodeURIComponent(cat.id)}">Book this session</a>`;
  };

  /* ---------- Masonry: place each photo in the shortest column ---------- */
  const columnCount = () => (window.innerWidth < 600 ? 2 : 3);

  const renderGrid = () => {
    const list = photosFor();
    cols = columnCount();
    if (!list.length) {
      grid.innerHTML = '<p class="empty">No photos in this category yet. New work is added regularly; <a class="text-link" href="contact.html">get in touch</a> to see more.</p>';
      return;
    }
    const heights = Array(cols).fill(0);
    const columns = Array.from({ length: cols }, () => []);
    list.forEach((p, i) => {
      const k = heights.indexOf(Math.min(...heights));
      heights[k] += p.h / p.w;
      const eager = i < cols * 2;
      columns[k].push(`
        <button type="button" class="gallery__item" data-full="${esc(p.src)}" data-order="${i}">
          <img src="${esc(p.thumb)}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>
        </button>`);
    });
    grid.innerHTML = columns.map((c) => `<div class="masonry__col">${c.join("")}</div>`).join("");
  };

  /* ---------- Switching categories ---------- */
  const select = (id, { scroll = false } = {}) => {
    current = CATS.some((c) => c.id === id) ? id : "all";
    type = "all";
    filterRow.querySelectorAll("[data-cat]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === current)));
    const active = filterRow.querySelector('[aria-pressed="true"]');
    if (active) active.scrollIntoView({ block: "nearest", inline: "nearest" });
    const cat = CATS.find((c) => c.id === current);
    document.title = cat ? `${cat.name} | ${baseTitle}` : baseTitle;
    renderIntro();
    renderGrid();
    if (scroll && filterBar.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: window.scrollY + filterBar.getBoundingClientRect().top - 1 });
    }
  };

  filterRow.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    history.replaceState(null, "", b.dataset.cat === "all" ? location.pathname : `#${b.dataset.cat}`);
    select(b.dataset.cat, { scroll: true });
  });

  intro.addEventListener("click", (e) => {
    const b = e.target.closest("[data-type]");
    if (!b) return;
    type = b.dataset.type;
    intro.querySelectorAll("[data-type]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderGrid();
  });

  window.addEventListener("hashchange", () => select(location.hash.slice(1)));
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (columnCount() !== cols) renderGrid(); }, 150);
  });

  select(location.hash.slice(1));
}
