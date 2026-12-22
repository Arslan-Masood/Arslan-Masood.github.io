(function () {
  "use strict";

  const pageData = window.PHARMA_SYMPOSIA_DATA;
  const profile = window.SITE_DATA && window.SITE_DATA.profile;
  if (!pageData) return;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let activeFilter = "all";

  const FILTERS = [
    { key: "all", label: "All (6)" },
    { key: "pharma", label: "Pharma-Hosted / Co-Hosted" },
    { key: "academic", label: "Academic & Research Hubs" }
  ];

  function renderHeader() {
    if (profile && profile.name) {
      document.getElementById("brand-name").textContent = profile.name;
    }
    document.getElementById("page-eyebrow").textContent = pageData.eyebrow;
    document.getElementById("page-title").textContent = pageData.title;
    document.getElementById("page-subtitle").textContent = pageData.subtitle;
    document.getElementById("official-archive-link").href = pageData.officialUrl;
  }

  function renderCollaborations() {
    const el = document.getElementById("collab-list");
    el.innerHTML = (pageData.collaborations || [])
      .map((c) => {
        const bullets = (c.highlights || [])
          .map((h) => `<li>${escapeHtml(h)}</li>`)
          .join("");
        const links = (c.links || [])
          .map(
            (l) =>
              `<a class="pill-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
          )
          .join("");

        return `
        <article class="symposium-card is-pharma collab-card">
          <div class="symposium-top">
            <span class="badge badge-pharma">Direct R&amp;D Collaboration</span>
            <span class="symposium-date">${escapeHtml(c.period)} · ${escapeHtml(c.location)}</span>
          </div>
          <h3 class="symposium-title">${escapeHtml(c.partner)}</h3>
          <p class="symposium-highlight">${escapeHtml(c.role)}</p>
          <p class="symposium-summary">${escapeHtml(c.summary)}</p>
          ${bullets ? `<ul class="timeline-bullets collab-bullets">${bullets}</ul>` : ""}
          ${links ? `<div class="event-links">${links}</div>` : ""}
        </article>`;
      })
      .join("");
  }

  function renderConsortiumIntro() {
    document.getElementById("symposia-heading").textContent =
      pageData.consortiumSectionTitle;
    document.getElementById("consortium-intro").textContent =
      pageData.consortiumIntro;

    document.getElementById("consortium-partners").innerHTML = (
      pageData.consortiumPharmaPartners || []
    )
      .map((p) => `<li>${escapeHtml(p)}</li>`)
      .join("");
  }

  function renderFilters() {
    const bar = document.getElementById("symposia-filters");
    bar.innerHTML = FILTERS.map(
      (f) =>
        `<button class="filter-btn${f.key === activeFilter ? " active" : ""}" type="button" data-host-filter="${f.key}" role="tab" aria-selected="${f.key === activeFilter}">${escapeHtml(f.label)}</button>`
    ).join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.hostFilter;
        renderFilters();
        renderSymposia();
      });
    });
  }

  function renderSymposia() {
    const listEl = document.getElementById("symposia-list");
    const countEl = document.getElementById("symposia-count");

    const items = (pageData.symposia || []).filter(
      (s) => activeFilter === "all" || s.hostType === activeFilter
    );

    countEl.textContent =
      activeFilter === "all"
        ? `Chronological overview of all ${items.length} network meetings (2021–2024)`
        : `Showing ${items.length} ${activeFilter === "pharma" ? "pharma-hosted / co-hosted" : "academic hub"} symposia`;

    listEl.innerHTML = items
      .map((s) => {
        const badgeClass = s.hostType === "pharma" ? "badge-pharma" : "badge-academic";
        const badgeText =
          s.hostType === "pharma" ? `Pharma Host · ${s.host}` : `Host · ${s.host}`;

        return `
        <li class="symposium-card${s.hostType === "pharma" ? " is-pharma" : ""}">
          <div class="symposium-top">
            <span class="symposium-num">Symposium ${escapeHtml(s.number)}</span>
            <span class="symposium-date">${escapeHtml(s.date)} · ${escapeHtml(s.city)}</span>
            <span class="badge ${badgeClass}">${escapeHtml(badgeText)}</span>
          </div>
          <h3 class="symposium-title">${escapeHtml(s.title)}</h3>
          ${s.pharmaHighlight ? `<p class="symposium-highlight">${escapeHtml(s.pharmaHighlight)}</p>` : ""}
          <p class="symposium-summary">${escapeHtml(s.summary)}</p>
          <ul class="tag-list symposium-themes">
            ${(s.themes || []).map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
          </ul>
        </li>`;
      })
      .join("");
  }

  function renderClosing() {
    const c = pageData.closingConference;
    if (!c) return;
    const linksHtml = (c.links || [])
      .map(
        (l) =>
          `<a class="pill-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
      )
      .join("");

    document.getElementById("closing-card").innerHTML = `
      <div class="symposium-top">
        <span class="badge badge-conference">Closing Conference</span>
        <span class="symposium-date">${escapeHtml(c.date)} · ${escapeHtml(c.city)}</span>
      </div>
      <h3 class="symposium-title">${escapeHtml(c.title)}</h3>
      <p class="symposium-summary">${escapeHtml(c.summary)}</p>
      <div class="event-links">${linksHtml}</div>
    `;
  }

  function setupControls() {
    const toggle = document.getElementById("theme-toggle");
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("site-theme", next);
    });

    const year = new Date().getFullYear();
    const name = (profile && profile.name) || "Arslan Masood";
    document.getElementById("footer-copy").textContent = `© ${year} ${name}`;
  }

  renderHeader();
  renderCollaborations();
  renderConsortiumIntro();
  renderFilters();
  renderSymposia();
  renderClosing();
  setupControls();
})();
