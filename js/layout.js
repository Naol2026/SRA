(() => {
  const page = document.body.dataset.page || "home";
  const links = [
    ["home", "Home", "index.html"],
    ["discover", "Discover", "discover.html"],
    ["favorites", "Favorites", "favorites.html"],
    ["requests", "My Requests", "my-requests.html"],
    ["register", "Register", "register.html"]
  ];

  const header = document.querySelector("#site-header");
  if (header) {
    header.innerHTML = `
      <header class="site-header">
        <div class="nav-shell">
          <a class="brand" href="index.html" aria-label="SRA home">
            <span class="brand-mark"><span></span></span><span class="brand-name">SRA</span>
          </a>
          <button class="menu-toggle" id="menu-toggle" aria-label="Open navigation" aria-expanded="false">☰</button>
          <nav class="main-nav" id="main-nav" aria-label="Main navigation">
            <button class="drawer-close" id="drawer-close" type="button" aria-label="Close navigation">×</button>
            ${links.map(([key, label, url]) => `<a class="${page === key ? "active" : ""}" href="${url}">${label}</a>`).join("")}
          </nav>
          <div class="nav-backdrop" id="nav-backdrop"></div>
          <div class="nav-actions">
            <a class="nav-avatar" href="feedback.html" aria-label="Share feedback">S</a>
          </div>
        </div>
      </header>`;

    const toggle = document.querySelector("#menu-toggle");
    const nav = document.querySelector("#main-nav");
    const backdrop = document.querySelector("#nav-backdrop");
    const setMenu = (open) => {
      nav.classList.toggle("nav-open", open);
      backdrop.classList.toggle("show", open);
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setMenu(true));
    document.querySelector("#drawer-close").addEventListener("click", () => setMenu(false));
    backdrop.addEventListener("click", () => setMenu(false));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    window.matchMedia("(min-width: 681px)").addEventListener("change", () => setMenu(false));
  }

  const footer = document.querySelector("#site-footer");
  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <a class="brand footer-brand" href="index.html">
            <span class="brand-mark"><span></span></span><span class="brand-name">SRA</span>
          </a>
          <p>Discover skilled workers and help shape a marketplace built around real community needs.</p>
          <div class="footer-links">
            <a href="discover.html">Discover workers</a>
            <a href="register.html">Register</a>
            <a href="feedback.html">Share feedback</a>
          </div>
          <small>© ${new Date().getFullYear()} SRA · Early MVP preview</small>
        </div>
      </footer>`;
  }
})();
