(() => {
  let workers = window.SRA_FREELANCERS || [];
  const occupations = window.SRA_OCCUPATIONS || [];
  const $ = (selector, scope = document) => scope.querySelector(selector);

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const readStore = (key) => {
    try { return JSON.parse(localStorage.getItem(key) || "[]"); }
    catch { return []; }
  };
  const writeStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const favoriteIds = () => readStore("sra-favorites");
  const occupationList = (worker) => Array.isArray(worker.occupation)
    ? worker.occupation.filter(Boolean)
    : (worker.occupation ? [worker.occupation] : []);

  function contactLinks(contact = {}) {
    const links = [];
    const phone = String(contact.phone || "").trim();
    const whatsapp = String(contact.whatsapp || "").trim();
    const telegram = String(contact.telegram || "").trim();

    if (phone) {
      const tel = phone.replace(/[^+\d]/g, "");
      if (tel) links.push({ label: "Call", value: phone, href: `tel:${tel}` });
    }
    if (whatsapp) {
      let href = whatsapp;
      if (!/^https?:\/\//i.test(href)) {
        const number = whatsapp.replace(/[^\d]/g, "");
        href = number ? `https://wa.me/${number}` : "";
      }
      if (href) links.push({ label: "WhatsApp", value: whatsapp, href });
    }
    if (telegram) {
      let href = telegram;
      if (!/^https?:\/\//i.test(href)) {
        const username = telegram.replace(/^@/, "").replace(/[^a-zA-Z0-9_]/g, "");
        href = username ? `https://t.me/${username}` : "";
      }
      if (href) links.push({ label: "Telegram", value: telegram, href });
    }
    return links;
  }

  function contactPanel(worker) {
    const contacts = contactLinks(worker.contact);
    if (!contacts.length) {
      return `<div class="contact-panel"><p>Contact information has not been added yet.</p></div>`;
    }
    return `
      <div class="contact-panel">
        <span class="contact-heading">Contact ${escapeHTML(worker.name)}</span>
        <div class="contact-links">
          ${contacts.map((item) => `
            <a href="${escapeHTML(item.href)}" target="${item.label === "Call" ? "_self" : "_blank"}" rel="noopener noreferrer">
              <span class="contact-type">${escapeHTML(item.label)}</span>
              <span>${escapeHTML(item.value)}</span>
            </a>`).join("")}
        </div>
      </div>`;
  }

  function workerCard(worker) {
    const saved = favoriteIds().includes(worker.id);
    const profile = `worker-profile.html?id=${encodeURIComponent(worker.id)}`;
    const id = escapeHTML(worker.id);
    const occText = occupationList(worker).join(" · ") || "Skilled Worker";
    const photo = worker.photo
      ? `<img src="${escapeHTML(worker.photo)}" alt="Photo of ${escapeHTML(worker.name)}" loading="lazy">`
      : `<div class="worker-photo-placeholder" aria-hidden="true">♙</div>`;
    const certificate = /^https:\/\//i.test(worker.certificate || "")
      ? `<a href="${escapeHTML(worker.certificate)}" target="_blank" rel="noopener noreferrer">View Doc</a>`
      : "Not added";

    const rows = [
      ["ID No", id],
      ["Area", escapeHTML(worker.area || "Not added")],
      ["Experience", escapeHTML(worker.experience || "Not added")],
      ["Certificate", certificate]
    ];

    return `
      <article class="id-card" aria-label="${escapeHTML(worker.name)} ID card">
        <div class="id-hero">
          <span class="id-active ${worker.active ? "" : "is-off"}">${worker.active ? "Active" : "Not active"}</span>
          <button class="favorite-btn ${saved ? "is-saved" : ""}" data-favorite="${id}" aria-label="${saved ? "Remove from" : "Add to"} favorites">${saved ? "♥" : "♡"}</button>
          <div class="id-brand-top">SRA WORKER ID</div>
          <a class="id-avatar-ring" href="${profile}">${photo}</a>
        </div>
        <div class="id-body">
          <h3 class="id-name"><a href="${profile}">${escapeHTML(worker.name)}</a></h3>
          <p class="id-role">${escapeHTML(occText)}</p>
          <dl class="id-meta">
            ${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}
          </dl>
          <button class="contact-trigger" type="button" data-contact-toggle="${id}" aria-expanded="false">Show contact info</button>
          <div data-contact-slot="${id}" hidden>${contactPanel(worker)}</div>
        </div>
        <div class="id-footer-accent" aria-hidden="true"></div>
      </article>`;
  }

  function renderWorkers(target, list) {
    if (!target) return;
    target.innerHTML = list.map(workerCard).join("");

    target.querySelectorAll("[data-favorite]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.favorite;
        const ids = favoriteIds();
        writeStore("sra-favorites", ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
        if (document.body.dataset.page === "favorites") renderFavorites();
        else renderWorkers(target, list);
      });
    });

    target.querySelectorAll("[data-contact-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.contactToggle;
        const slot = target.querySelector(`[data-contact-slot="${CSS.escape(id)}"]`);
        const willOpen = slot.hidden;
        slot.hidden = !willOpen;
        button.setAttribute("aria-expanded", String(willOpen));
        button.textContent = willOpen ? "Hide contact info" : "Show contact info";
      });
    });
  }

  function renderFavorites() {
    const target = $("#favorite-workers");
    if (!target) return;
    const list = workers.filter((worker) => favoriteIds().includes(worker.id));
    renderWorkers(target, list);
    $("#favorites-empty")?.classList.toggle("hidden", list.length > 0);
  }

  function renderDiscover() {
    const target = $("#discover-workers");
    if (!target) return;
    const occupationSelect = $("#occupation-filter");
    const searchInput = $("#worker-search");
    const areaInput = $("#location-filter");
    occupations.forEach((occupation) => occupationSelect.add(new Option(occupation, occupation)));

    const params = new URLSearchParams(window.location.search);
    occupationSelect.value = params.get("occupation") || "";
    searchInput.value = params.get("q") || "";

    function update() {
      const query = searchInput.value.trim().toLowerCase();
      const selectedOccupation = occupationSelect.value;
      const area = areaInput.value.trim().toLowerCase();
      const results = workers.filter((worker) => {
        const workerOccupations = occupationList(worker);
        const matchesOccupation = !selectedOccupation || workerOccupations.includes(selectedOccupation);
        const searchable = [worker.name, ...workerOccupations, worker.area].join(" ").toLowerCase();
        return matchesOccupation && (!area || String(worker.area || "").toLowerCase().includes(area)) && (!query || searchable.includes(query));
      });
      renderWorkers(target, results);
      $("#results-count").textContent = `${results.length} worker${results.length === 1 ? "" : "s"} found`;
      $("#no-results").classList.toggle("hidden", results.length > 0);
    }

    [searchInput, occupationSelect, areaInput].forEach((element) => element.addEventListener("input", update));
    $("#clear-filters").addEventListener("click", () => {
      searchInput.value = ""; occupationSelect.value = ""; areaInput.value = ""; update();
    });
    update();
  }

  function renderRequests() {
    const target = $("#requests-list");
    if (!target) return;
    const requests = readStore("sra-requests");
    $("#requests-empty").classList.toggle("hidden", requests.length > 0);
    target.innerHTML = requests.slice().reverse().map((request) => `
      <article class="request-card">
        <div>
          <span class="status-pill">${escapeHTML(request.status || "Submitted")}</span>
          <h3>${escapeHTML(request.workerName)}</h3>
          <p>${escapeHTML(request.occupation)} · ${escapeHTML(request.location)}</p>
          <p class="muted">${escapeHTML(request.description)}</p>
          <small>${escapeHTML(request.date)}</small>
        </div>
      </article>`).join("");
  }

  function renderWorkerProfile() {
    const target = $("#worker-profile-content");
    if (!target) return;
    const id = new URLSearchParams(window.location.search).get("id");
    const worker = workers.find((item) => item.id === id);
    if (!worker) {
      target.innerHTML = `<div class="empty-state"><h2>Worker profile not found</h2><a class="btn btn-primary" href="discover.html">Back to Discover</a></div>`;
      return;
    }
    target.innerHTML = `
      <a class="back-link" href="discover.html">← Back to workers</a>
      <div class="id-single">
        <div id="profile-card"></div>
      </div>`;
    renderWorkers($("#profile-card"), [worker]);
  }

  function showRequestForm(worker) {
    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="request-title">
        <button class="modal-close" aria-label="Close">×</button>
        <span class="eyebrow">Contact through SRA</span>
        <h2 id="request-title">Request ${escapeHTML(worker.name)}</h2>
        <p class="muted">This MVP saves the request in this browser only.</p>
        <form id="request-form">
          <label>Your name<input name="customer" required></label>
          <label>Phone or email<input name="contact" required></label>
          <label>Job location<input name="location" required placeholder="Area / neighborhood"></label>
          <label>Describe the work<textarea name="description" rows="3" required></textarea></label>
          <button class="btn btn-primary btn-full">Submit request</button>
        </form>
      </section>`;
    document.body.append(modal);
    const close = () => modal.remove();
    $(".modal-close", modal).addEventListener("click", close);
    modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
    $("#request-form", modal).addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const record = {
        customer: form.get("customer"),
        contact: form.get("contact"),
        location: form.get("location"),
        description: form.get("description"),
        workerId: worker.id,
        workerName: worker.name,
        occupation: occupationList(worker).join(", "),
        status: "Submitted",
        date: new Date().toLocaleString()
      };
      const requests = readStore("sra-requests");
      requests.push(record);
      writeStore("sra-requests", requests);
      await sendToEndpoint("job_request", record);
      close();
      alert("Your demo request has been saved in this browser.");
    });
  }

  async function sendToEndpoint(type, data) {
    const endpoint = window.SRA_CONFIG?.formEndpoint;
    if (!endpoint) return false;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ type, data })
      });
      return response.ok;
    } catch (error) {
      console.warn("SRA form endpoint could not be reached.", error);
      return false;
    }
  }

  const shrinkPhoto = async (file) => {
    if (!file || !file.size) return "";
    if (window.createImageBitmap) {
      const image = await createImageBitmap(file);
      const scale = Math.min(1, 700 / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/jpeg", 0.8).split(",")[1];
    }
    return "";
  };

  function setupForms() {
    const occupationSelect = $("#worker-occupation");
    if (occupationSelect) occupations.forEach((occupation) => occupationSelect.add(new Option(occupation, occupation)));

    const registerSelect = $("#r-occupation");
    if (registerSelect) {
      registerSelect.add(new Option("—", ""));
      occupations.forEach((occupation) => registerSelect.add(new Option(occupation, occupation)));
    }

    const workerForm = $("#worker-form");
    workerForm?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(workerForm).entries());
      data.createdAt = new Date().toISOString();
      const all = readStore("sra-worker-interest");
      all.push(data);
      writeStore("sra-worker-interest", all);
      await sendToEndpoint("worker_interest", data);
      workerForm.reset();
      const message = $("#worker-message");
      message.textContent = "Thank you. Your interest has been saved in this browser's demo storage.";
      message.classList.add("success-text");
    });

  const registerForm = $("#register-form");
    registerForm?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const message = $("#register-message");

      const fdCheck = new FormData(registerForm);
      const name = (fdCheck.get("name") || "").trim();
      const occupationVal = (fdCheck.get("occupation") || "").trim();
      const years = (fdCheck.get("experience") || "").trim();
      const area = (fdCheck.get("area") || "").trim();
      const phone = (fdCheck.get("phone") || "").trim();
      const telegram = (fdCheck.get("telegram") || "").trim();
      const whatsapp = (fdCheck.get("whatsapp") || "").trim();
      const email = (fdCheck.get("email") || "").trim();

      if (!name || !occupationVal || !years || !area) {
        message.textContent = "Please fill in name, occupation, years of experience, and working area.";
        return;
      }
      if (!phone && !telegram && !whatsapp && !email) {
        message.textContent = "Please provide at least one contact method: phone, Telegram, WhatsApp, or email.";
        return;
      }

      const endpoint = window.SRA_CONFIG?.formEndpoint;
      if (!endpoint) {
        message.textContent = "Not sent: registration endpoint is not connected yet.";
        return;
      }
      const button = registerForm.querySelector("button[type='submit']");
      button.disabled = true;
      message.textContent = "Sending…";
      try {
        const fd = new FormData(registerForm);
        const data = Object.fromEntries(fd.entries());
        const file = fd.get("photo");
        if (file instanceof File && file.size) {
          data.photoData = await shrinkPhoto(file);
        }
        delete data.photo;

        data.occupation = [data.occupation, data.other].filter(Boolean).join(", ");
        if (data.experience) data.experience = `${data.experience} years`;
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ type: "register", data })
        });
        const payload = await response.json();
        if (!payload.ok) throw new Error();
        registerForm.reset();
        message.textContent = "Registered. Your profile will appear after review.";
        message.classList.add("success-text");
      } catch {
        message.textContent = "Could not send. Please check your connection and try again.";
      } finally {
        button.disabled = false;
      }
    });
  }

  const page = document.body.dataset.page;
  (async () => {
    const endpoint = window.SRA_CONFIG?.formEndpoint;
    if (endpoint && ["home", "discover", "favorites", "worker"].includes(page)) {
      try {
        const list = await (await fetch(endpoint, { signal: AbortSignal.timeout(8000) })).json();
        if (Array.isArray(list) && list.length) workers = list;
      } catch (error) {
        console.warn("Using local worker list.", error);
      }
    }
    if (page === "home") {
      const icons = ["ϟ", "⌁", "⚒", "▰", "✦", "❄"];
      const popular = occupations.slice(0, 6);
      $("#home-services").innerHTML = popular.map((occupation, index) => `
        <a class="service-card" href="discover.html?occupation=${encodeURIComponent(occupation)}">
          <span class="service-icon icon-${index}">${icons[index]}</span>
          <strong>${escapeHTML(occupation)}</strong>
          <span class="service-arrow">→</span>
        </a>`).join("");
      renderWorkers($("#home-workers"), workers.slice(0, 3));
      $("#home-search")?.addEventListener("submit", (event) => {
        event.preventDefault();
        window.location.href = `discover.html?q=${encodeURIComponent($("#home-query").value)}`;
      });
    }
    if (page === "discover") renderDiscover();
    if (page === "favorites") renderFavorites();
    if (page === "requests") renderRequests();
    if (page === "worker") renderWorkerProfile();
    if (["join", "register"].includes(page)) setupForms();
  })();
})();
