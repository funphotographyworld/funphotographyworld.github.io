/* Booking page: fills the session list, checks the form, and sends the request
   by email (Web3Forms) with a WhatsApp copy. Nothing here confirms a booking:
   the photographer confirms availability and payment herself. */
{
  const SITE = window.SITE || {};
  const SERVICES = window.SERVICES || [];
  const { esc, waLink } = window.FPW;

  const wrap = document.querySelector("[data-booking]");
  const form = wrap.querySelector("form");
  const select = form.elements.service;
  const submitBtn = form.querySelector('[type="submit"]');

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
      d.dateText = new Date(`${d.date}T00:00`).toLocaleDateString("en-GB",
        { weekday: "short", day: "numeric", month: "long", year: "numeric" });
    }
    return d;
  };

  const whatsappText = (d) => [
    "Hello Fun Photography World, I'd like to book a session.", "",
    ...Object.keys(LABELS)
      .filter((k) => d[k])
      .map((k) => `${LABELS[k]}: ${k === "date" ? d.dateText : d[k]}`)
  ].join("\n");

  const summary = (d) => `<dl>${Object.keys(LABELS).filter((k) => d[k] && k !== "message")
    .map((k) => `<dt>${LABELS[k]}</dt><dd>${esc(k === "date" ? d.dateText : d[k])}</dd>`).join("")}</dl>`;

  const waIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M3.6 20.4l1.2-4A8.5 8.5 0 1 1 8 19.3z"/><path d="M9.1 8.3c.2-.4.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .5.6 1.1 1.5 2 2.6 2.6.2.1.4.1.5 0l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.6.4-1.4.6-2.2.4-2.6-.7-4.8-2.9-5.5-5.5-.2-.8 0-1.6.4-2.2z" fill="currentColor" stroke="none"/></svg>';

  /* After submitting: "sent" (email delivered) or "whatsapp" (no email set up yet) */
  const showResult = (mode, d) => {
    const first = esc(d.name.split(/\s+/)[0]);
    const link = waLink(whatsappText(d));
    const panel = document.createElement("div");
    panel.className = "result";
    panel.innerHTML = mode === "sent" ? `
        <h2 tabindex="-1">Request sent</h2>
        <p>Thank you, ${first}. Funex has your request and will contact you on WhatsApp or email to confirm availability, your package and payment.</p>
        <p><strong>Your booking isn't confirmed until then.</strong></p>
        <div class="hero__actions">
          <a class="btn btn--ink" href="${esc(link)}" target="_blank" rel="noopener">${waIcon} Also send on WhatsApp</a>
          <a class="text-link" href="index.html">Back to home</a>
        </div>
        ${summary(d)}` : `
        <h2 tabindex="-1">One more step: send it on WhatsApp</h2>
        <p>Thank you, ${first}. Tap the button to open WhatsApp with your request already written, then press send. Funex will reply to confirm availability, your package and payment.</p>
        <p><strong>Your booking isn't confirmed until she confirms it.</strong></p>
        <div class="hero__actions">
          <a class="btn btn--ink" href="${esc(link)}" target="_blank" rel="noopener">${waIcon} Send on WhatsApp</a>
          <button type="button" class="link-btn" data-edit style="color:var(--black)">Edit my request</button>
        </div>
        ${summary(d)}`;
    form.hidden = true;
    wrap.querySelector(".result")?.remove();
    form.after(panel);
    const edit = panel.querySelector("[data-edit]");
    if (edit) edit.addEventListener("click", () => { panel.remove(); form.hidden = false; form.elements.name.focus(); });
    panel.querySelector("h2").focus();
    panel.scrollIntoView({ block: "start" });
  };

  const showError = (d) => {
    form.querySelector(".form-alert")?.remove();
    form.insertAdjacentHTML("afterbegin", `
      <p class="form-alert" role="alert">Your request couldn't be sent. Check your internet connection and try again, or
        <a class="text-link" href="${esc(waLink(whatsappText(d)))}" target="_blank" rel="noopener">send it on WhatsApp</a> instead.</p>`);
    form.querySelector(".form-alert").scrollIntoView({ block: "center" });
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    form.querySelector(".form-alert")?.remove();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const d = readForm();
    if (form.elements.botcheck.checked) { showResult("sent", d); return; } // spam bot

    if (!SITE.bookingFormKey) { showResult("whatsapp", d); return; }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SITE.bookingFormKey,
          subject: `Booking request: ${d.service} on ${d.dateText} (${d.name})`,
          from_name: "Fun Photography World website",
          name: d.name, email: d.email, phone: d.phone, session: d.service,
          preferred_date: d.dateText, preferred_time: d.time || "Not given",
          location: d.location, number_of_people: d.people || "Not given",
          budget_or_package: d.budget || "Not given", details: d.message || "None"
        })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) showResult("sent", d);
      else showError(d);
    } catch {
      showError(d);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send booking request";
    }
  });
}
