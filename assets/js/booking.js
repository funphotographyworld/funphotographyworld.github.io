/* Booking page: fills the session list, checks the form, then opens WhatsApp
   with the request written out, ready to send to the photographer.
   Nothing here confirms a booking: she confirms availability and payment herself. */
{
  const SERVICES = window.SERVICES || [];
  const { esc, waLink, waIcon } = window.FPW;

  const wrap = document.querySelector("[data-booking]");
  const form = wrap.querySelector("form");
  const select = form.elements.service;

  /* Session choices, with the one from the link (booking.html?service=…) pre-selected */
  const wanted = new URLSearchParams(location.search).get("service");
  select.insertAdjacentHTML("beforeend", SERVICES.map((s) =>
    `<option value="${esc(s.name)}"${s.id === wanted ? " selected" : ""}>${esc(s.name)}</option>`).join("") +
    '<option value="Not sure yet">Not sure yet</option>');

  /* No dates in the past */
  const today = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  form.elements.date.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

  const LABELS = {
    name: "Name", phone: "Phone / WhatsApp", email: "Email", service: "Session",
    date: "Preferred date", time: "Preferred time", location: "Location",
    people: "Number of people", budget: "Budget or package", message: "Details"
  };

  const readForm = () => {
    const d = {};
    Object.keys(LABELS).forEach((k) => { d[k] = (form.elements[k].value || "").trim(); });
    if (d.date) {
      d.date = new Date(`${d.date}T00:00`).toLocaleDateString("en-GB",
        { weekday: "short", day: "numeric", month: "long", year: "numeric" });
    }
    return d;
  };

  const message = (d) => [
    "Hello Funex, I'd like to book a session with Fun Photography World.", "",
    ...Object.keys(LABELS).filter((k) => d[k]).map((k) => `${LABELS[k]}: ${d[k]}`)
  ].join("\n");

  const summary = (d) => `<dl>${Object.keys(LABELS).filter((k) => d[k] && k !== "message")
    .map((k) => `<dt>${LABELS[k]}</dt><dd>${esc(d[k])}</dd>`).join("")}</dl>`;

  const showSent = (d, link) => {
    const panel = document.createElement("div");
    panel.className = "result";
    panel.innerHTML = `
      <h2 tabindex="-1">Almost done: press send in WhatsApp</h2>
      <p>Thank you, ${esc(d.name.split(/\s+/)[0])}. Your request is written out in WhatsApp, ready to send to Funex. She'll reply to confirm availability, your package and payment.</p>
      <p><strong>Your booking isn't confirmed until she confirms it.</strong></p>
      <div class="hero__actions">
        <a class="btn btn--ink" href="${esc(link)}" target="_blank" rel="noopener">${waIcon} Open WhatsApp again</a>
        <button type="button" class="link-btn" data-edit style="color:var(--black)">Edit my request</button>
      </div>
      ${summary(d)}`;
    form.hidden = true;
    wrap.querySelector(".result")?.remove();
    form.after(panel);
    panel.querySelector("[data-edit]").addEventListener("click", () => {
      panel.remove(); form.hidden = false; form.elements.name.focus();
    });
    panel.querySelector("h2").focus();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const d = readForm();
    const link = waLink(message(d));
    // Opens WhatsApp (the app on phones, WhatsApp Web on computers)
    const win = window.open(link, "_blank");
    if (win) win.opener = null;
    showSent(d, link);
  });
}
