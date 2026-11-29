/* Reviews page: shows approved reviews with the average rating, and lets
   clients rate their shoot. A new review opens in WhatsApp, ready to send to
   the photographer; it appears here once she approves it and it's added to
   site-data.js. */
{
  const SERVICES = window.SERVICES || [];
  const { esc, waLink, waIcon, stars, starSvg, REVIEWS, average } = window.FPW;

  /* ---------- Summary and list ---------- */
  const summary = document.querySelector("[data-review-summary]");
  const list = document.querySelector("[data-review-list]");

  const monthYear = (d) => {
    if (!d) return "";
    const [y, m] = String(d).split("-");
    return m ? new Date(+y, +m - 1, 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" }) : y;
  };

  if (REVIEWS.length) {
    summary.innerHTML = `
      <p class="score">${average.toFixed(1)}</p>
      <div>${stars(average)}<p class="muted">Average from ${REVIEWS.length} review${REVIEWS.length > 1 ? "s" : ""}</p></div>`;
    list.innerHTML = REVIEWS.map((r) => `
      <li class="review-card">
        ${stars(+r.rating || 5)}
        <blockquote>${esc(r.quote)}</blockquote>
        <p class="review-card__by"><strong>${esc(r.name)}</strong>${r.occasion ? `, ${esc(r.occasion)}` : ""}</p>
        ${r.date ? `<p class="review-card__date">${esc(monthYear(r.date))}</p>` : ""}
      </li>`).join("");
  } else {
    summary.innerHTML = `
      <div>
        <p class="lead">No reviews yet.</p>
        <p class="muted">Had a shoot with Funex? Be the first to rate it.</p>
      </div>`;
    list.hidden = true;
  }

  /* ---------- Star rating input ---------- */
  const WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];
  const box = document.querySelector("[data-rate]");
  const form = box.querySelector("form");
  const starInput = form.querySelector("[data-star-input]");
  const starText = form.querySelector("[data-star-text]");

  starInput.innerHTML = [1, 2, 3, 4, 5].map((n) => `
    <input type="radio" id="star-${n}" name="rating" value="${n}" required class="visually-hidden">
    <label for="star-${n}" data-n="${n}">${starSvg(true)}<span class="visually-hidden">${n} star${n > 1 ? "s" : ""}, ${WORDS[n]}</span></label>`).join("");

  const paint = (n) => starInput.querySelectorAll("label").forEach((l) => l.classList.toggle("is-on", +l.dataset.n <= n));
  const chosen = () => +(form.elements.rating.value || 0);
  starInput.addEventListener("change", () => {
    paint(chosen());
    starText.textContent = `${chosen()} out of 5: ${WORDS[chosen()]}`;
  });
  starInput.addEventListener("mouseover", (e) => { const l = e.target.closest("label"); if (l) paint(+l.dataset.n); });
  starInput.addEventListener("mouseleave", () => paint(chosen()));

  /* Session list */
  form.elements.session.insertAdjacentHTML("beforeend",
    SERVICES.map((s) => `<option value="${esc(s.name)}">${esc(s.name)}</option>`).join(""));

  /* ---------- Send on WhatsApp ---------- */
  const message = (d) => [
    "Hello Funex, here's my review of my Fun Photography World shoot.", "",
    `Rating: ${"★".repeat(d.rating)}${"☆".repeat(5 - d.rating)} (${d.rating} out of 5)`,
    `Name: ${d.name}`,
    ...(d.session ? [`Session: ${d.session}`] : []),
    `Review: ${d.review}`, "",
    "I'm happy for this review to appear on your website."
  ].join("\n");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const d = {
      rating: chosen(),
      name: form.elements.name.value.trim(),
      session: form.elements.session.value,
      review: form.elements.review.value.trim()
    };
    const link = waLink(message(d));
    const win = window.open(link, "_blank");
    if (win) win.opener = null;

    const panel = document.createElement("div");
    panel.className = "result";
    panel.innerHTML = `
      <h2 tabindex="-1">Thank you, ${esc(d.name.split(/\s+/)[0])}. Press send in WhatsApp</h2>
      <p>Your ${d.rating}-star review is written out in WhatsApp, ready to send to Funex. It will appear on this page once she approves it.</p>
      <div class="hero__actions">
        <a class="btn btn--ink" href="${esc(link)}" target="_blank" rel="noopener">${waIcon} Open WhatsApp again</a>
        <button type="button" class="link-btn" data-edit style="color:var(--black)">Edit my review</button>
      </div>`;
    form.hidden = true;
    box.querySelector(".result")?.remove();
    form.after(panel);
    panel.querySelector("[data-edit]").addEventListener("click", () => { panel.remove(); form.hidden = false; });
    panel.querySelector("h2").focus();
  });
}
