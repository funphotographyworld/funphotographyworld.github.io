/* Fun Photography World: shared behaviour for every page.
   Reads content from site-data.js and portfolio-data.js. */
{
  const SITE = window.SITE || {};
  const SERVICES = window.SERVICES || [];
  const TESTIMONIALS = window.TESTIMONIALS || [];
  const CATEGORIES = window.CATEGORIES || [];
  const PORTFOLIO = window.PORTFOLIO || [];

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const icon = {
    arrowL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'
  };

  /* ---------- Contact details everywhere ---------- */
  const waLink = (msg) =>
    `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg || SITE.whatsappMessage || "")}`;
  const social = (k) => SITE[k] || {};
  const links = {
    whatsapp: waLink(),
    phone: `tel:${SITE.phoneIntl || (SITE.phone || "").replace(/\s+/g, "")}`,
    email: `mailto:${SITE.email}`,
    instagram: social("instagram").url,
    tiktok: social("tiktok").url,
    facebook: social("facebook").url
  };
  const text = {
    phone: SITE.phone, email: SITE.email, location: SITE.location,
    serviceArea: SITE.serviceArea,
    instagram: social("instagram").name, tiktok: social("tiktok").name, facebook: social("facebook").name,
    year: String(new Date().getFullYear())
  };
  document.querySelectorAll("[data-link]").forEach((a) => {
    const href = links[a.dataset.link];
    if (!href) {                       // no profile link yet: show as plain text
      a.removeAttribute("href");
      a.removeAttribute("aria-label");
      return;
    }
    a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
  });
  document.querySelectorAll("[data-site]").forEach((el) => {
    const v = text[el.dataset.site];
    if (v) el.textContent = v;
  });

  /* ---------- Header ---------- */
  const header = document.querySelector(".site-header");
  if (header && document.body.classList.contains("has-hero")) {
    header.classList.add("is-over-hero");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Floating WhatsApp button waits until the hero (which has its own buttons) is scrolled past */
  const wa = document.querySelector(".wa-float");
  const hero = document.querySelector(".hero");
  if (wa && hero && "IntersectionObserver" in window) {
    const heroWatch = new IntersectionObserver(([entry]) => {
      wa.classList.toggle("is-hidden", entry.intersectionRatio > 0.35);
    }, { threshold: [0, 0.35, 1] });
    heroWatch.observe(hero);
  }

  const menu = document.querySelector(".mobile-nav");
  const openBtn = document.querySelector(".menu-btn");
  if (menu && openBtn) {
    const closeBtn = menu.querySelector(".mobile-nav__close");
    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      setTimeout(() => (open ? closeBtn : openBtn).focus(), 40);
    };
    openBtn.addEventListener("click", () => setOpen(true));
    closeBtn.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) setOpen(false);
    });
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  /* ---------- Services ---------- */
  const photosIn = (cat) => PORTFOLIO.filter((p) => p.category === cat);
  document.querySelectorAll('[data-render="services"]').forEach((list) => {
    list.innerHTML = SERVICES.map((s) => {
      const n = s.samples ? photosIn(s.samples).length : 0;
      const label = `See ${n} ${s.name} photos`;
      const media = n
        ? `<button type="button" class="service__media" data-samples="${esc(s.samples)}" aria-label="${esc(label)}">
             <img src="${esc(s.image)}" alt="" loading="lazy" width="720" height="900">
             <span class="service__count">${n} photos</span>
           </button>`
        : `<div class="service__media"><img src="${esc(s.image)}" alt="" loading="lazy" width="720" height="900"></div>`;
      return `
      <li class="service">
        ${media}
        <div>
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.text)}</p>
          <span class="service__price">${esc(s.price)}</span>
          <div class="service__links">
            ${n ? `<button type="button" class="link-btn" data-samples="${esc(s.samples)}">See samples<span class="visually-hidden"> of ${esc(s.name)}</span></button>` : ""}
            <a class="text-link" href="booking.html?service=${encodeURIComponent(s.id)}">Enquire<span class="visually-hidden"> about ${esc(s.name)}</span></a>
          </div>
        </div>
      </li>`;
    }).join("");
  });

  /* ---------- Services page: one row per service ---------- */
  document.querySelectorAll('[data-render="service-rows"]').forEach((list) => {
    list.innerHTML = SERVICES.map((s) => {
      const n = s.samples ? photosIn(s.samples).length : 0;
      return `
      <li class="service-row" id="${esc(s.id)}">
        <div class="service-row__media">
          ${n ? `<button type="button" class="service__media" data-samples="${esc(s.samples)}" aria-label="See ${n} ${esc(s.name)} photos">
                   <img src="${esc(s.image)}" alt="" loading="lazy" width="720" height="900"><span class="service__count">${n} photos</span>
                 </button>`
              : `<div class="service__media"><img src="${esc(s.image)}" alt="" loading="lazy" width="720" height="900"></div>`}
        </div>
        <div>
          <h2>${esc(s.name)}</h2>
          <p>${esc(s.text)}</p>
          <span class="service__price">${esc(s.price)}</span>
          <div class="row-actions">
            <a class="btn btn--ink" href="booking.html?service=${encodeURIComponent(s.id)}">${s.samples ? "Book this session" : "Ask about prints"}</a>
            ${n ? `<button type="button" class="link-btn" data-samples="${esc(s.samples)}">See ${n} samples<span class="visually-hidden"> of ${esc(s.name)}</span></button>` : ""}
          </div>
        </div>
      </li>`;
    }).join("");
  });

  /* ---------- Reviews ---------- */
  const reviewBox = document.querySelector('[data-render="reviews"]');
  if (reviewBox && TESTIMONIALS.length) {
    let i = 0;
    const fig = reviewBox.querySelector(".review");
    const count = reviewBox.querySelector(".reviews__count");
    const show = () => {
      const t = TESTIMONIALS[i];
      fig.innerHTML = `
        <blockquote>${esc(t.quote)}</blockquote>
        <figcaption><strong>${esc(t.name)}</strong>, ${esc(t.occasion)}</figcaption>
        ${t.placeholder ? '<span class="review__note">Placeholder: add a real client review in site-data.js</span>' : ""}`;
      count.textContent = `${i + 1} of ${TESTIMONIALS.length}`;
    };
    reviewBox.querySelector("[data-prev]").addEventListener("click", () => { i = (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length; show(); });
    reviewBox.querySelector("[data-next]").addEventListener("click", () => { i = (i + 1) % TESTIMONIALS.length; show(); });
    if (TESTIMONIALS.length < 2) reviewBox.querySelector(".reviews__controls").hidden = true;
    show();
  } else if (reviewBox) {
    reviewBox.closest("section").hidden = true;
  }

  /* ---------- Lightbox for any [data-lightbox] gallery ---------- */
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Photo viewer");
  box.innerHTML = `
    <div class="lightbox__bar"><p><span class="lightbox__title"></span><span class="lightbox__count"></span></p>
      <button type="button" class="lightbox__close" aria-label="Close photo viewer">${icon.close}</button></div>
    <div class="lightbox__stage"><img alt=""></div>
    <p class="lightbox__caption"></p>
    <button type="button" class="lightbox__prev" aria-label="Previous photo">${icon.arrowL}</button>
    <button type="button" class="lightbox__next" aria-label="Next photo">${icon.arrowR}</button>`;
  document.body.appendChild(box);

  const lbImg = box.querySelector("img");
  const lbCount = box.querySelector(".lightbox__count");
  const lbTitle = box.querySelector(".lightbox__title");
  const lbCaption = box.querySelector(".lightbox__caption");
  let items = [], index = 0, returnFocus = null, title = "";

  const render = () => {
    const it = items[index];
    lbImg.src = it.src;
    lbImg.alt = it.alt;
    lbCaption.textContent = it.alt;
    lbTitle.textContent = title;
    lbCount.textContent = `${index + 1} / ${items.length}`;
    const next = items[(index + 1) % items.length];
    if (next) { const pre = new Image(); pre.src = next.src; }
  };
  const step = (d) => { index = (index + d + items.length) % items.length; render(); };
  /* open(list of {src, alt}, start index, element to refocus, optional title) */
  const open = (list, start, from, heading) => {
    items = list; index = start || 0; returnFocus = from; title = heading || "";
    render();
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
    box.querySelector(".lightbox__close").focus();
  };
  const close = () => {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
    lbImg.removeAttribute("src");
    if (returnFocus) returnFocus.focus();
  };

  document.addEventListener("click", (e) => {
    const item = e.target.closest("[data-lightbox] [data-full]");
    if (item) {
      const els = [...item.closest("[data-lightbox]").querySelectorAll("[data-full]")]
        .filter((el) => !el.hidden)
        .sort((x, y) => (+x.dataset.order || 0) - (+y.dataset.order || 0)); // reading order, not column order
      const list = els.map((el) => ({ src: el.dataset.full, alt: el.querySelector("img").alt }));
      open(list, els.indexOf(item), item);
      return;
    }
    const samples = e.target.closest("[data-samples]");
    if (samples) {
      const cat = samples.dataset.samples;
      const list = photosIn(cat).map((p) => ({ src: p.src, alt: p.alt }));
      const name = (CATEGORIES.find((c) => c.id === cat) || {}).name;
      if (list.length) open(list, 0, samples, name);
    }
  });
  box.querySelector(".lightbox__close").addEventListener("click", close);
  box.querySelector(".lightbox__prev").addEventListener("click", () => step(-1));
  box.querySelector(".lightbox__next").addEventListener("click", () => step(1));
  box.querySelector(".lightbox__stage").addEventListener("click", (e) => { if (e.target !== lbImg) close(); });
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "Tab") {
      const f = [...box.querySelectorAll("button")];
      const at = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(at + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  let touchX = null;
  box.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  window.FPW = { esc, waLink, open };
}
