(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    scholar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8.5 11v5M8.5 8h.01M12 11v5h2a2.5 2.5 0 0 0 0-5h-2z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    university:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M4 18h16M6 18V9M10 18V9M14 18V9M18 18V9M12 3L2 8h20L12 3z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>'
  };

  const PUB_TYPE_LABELS = {
    all: "All",
    journal: "Journal",
    conference: "Conference & Workshop",
    preprint: "Preprint",
    thesis: "Thesis"
  };

  const EVENT_CATEGORY_LABELS = {
    all: "All",
    talk: "Talk",
    conference: "Conference",
    publication: "Publication",
    milestone: "Milestone",
    award: "Award"
  };

  const EVENT_FILTER_GROUPS = [
    { key: "all", label: "All" },
    { key: "talks", label: "Talks & Conferences", match: ["talk", "conference"] },
    { key: "publications", label: "Publications", match: ["publication"] },
    { key: "milestones", label: "Milestones & Awards", match: ["milestone", "award"] }
  ];

  const TALK_TYPE_LABELS = {
    all: "All",
    invited: "Invited Talk",
    talk: "Conference Talk",
    poster: "Poster"
  };

  const INITIAL_EVENTS_VISIBLE = 5;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatAuthor(name, authorNames) {
    const escaped = escapeHtml(name);
    const lower = name.toLowerCase();
    if ((authorNames || []).some((alias) => alias.toLowerCase() === lower)) {
      return `<strong>${escaped}</strong>`;
    }
    return escaped;
  }

  /* Profile
     ------------------------------------------------------------------------ */
  function renderProfile() {
    const p = data.profile;
    if (!p) return;

    document.getElementById("brand-name").textContent = p.name;

    const heroBanner = document.getElementById("hero-banner");
    if (heroBanner && p.coverPhoto) {
      const resolvedCover = new URL(p.coverPhoto, document.baseURI).href;
      heroBanner.classList.add("has-cover");
      heroBanner.style.setProperty("--hero-cover-url", `url("${resolvedCover}")`);
    }

    document.getElementById("profile-location").textContent = p.location;
    document.getElementById("profile-name").innerHTML = p.credentials
      ? `${escapeHtml(p.name)}<span class="cred">, ${escapeHtml(p.credentials)}</span>`
      : escapeHtml(p.name);
    document.getElementById("profile-role").textContent = p.role;
    document.getElementById("profile-affiliation").textContent = p.affiliation;

    const avatarWrap = document.getElementById("hero-avatar-wrap");
    if (p.photo) {
      avatarWrap.innerHTML = `<img class="avatar-photo" src="${escapeHtml(p.photo)}" alt="Portrait of ${escapeHtml(p.name)}" />`;
      const img = avatarWrap.querySelector("img");
      img.addEventListener("error", () => {
        avatarWrap.innerHTML = `<div class="avatar-monogram">${escapeHtml(p.initials || "AM")}</div>`;
      });
    } else {
      avatarWrap.innerHTML = `<div class="avatar-monogram">${escapeHtml(p.initials || "AM")}</div>`;
    }

    const linksEl = document.getElementById("profile-links");
    const allLinks = [...(p.links || [])];
    if (p.email) {
      allLinks.unshift({ label: "Email", url: `mailto:${p.email}`, icon: "email" });
    }
    linksEl.innerHTML = allLinks
      .map((l) => {
        const isMail = l.url.startsWith("mailto:");
        const attrs = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
        return `<a class="profile-link" href="${escapeHtml(l.url)}"${attrs}>${ICONS[l.icon] || ""}<span>${escapeHtml(l.label)}</span></a>`;
      })
      .join("");

    if (p.cvPdf) {
      const pdfBtn = document.getElementById("cv-pdf-btn");
      pdfBtn.href = p.cvPdf;
      pdfBtn.classList.remove("hidden");
    }

    document.getElementById("profile-bio").innerHTML = (p.bio || [])
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join("");

    document.getElementById("profile-interests").innerHTML = (p.interests || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
  }

  /* News & Events
     ------------------------------------------------------------------------ */
  let activeEventFilter = "all";
  let showAllEvents = false;

  function renderEventFilters() {
    const bar = document.getElementById("events-filters");
    bar.innerHTML = EVENT_FILTER_GROUPS.map(
      (g) =>
        `<button class="filter-btn${g.key === activeEventFilter ? " active" : ""}" type="button" data-event-filter="${g.key}" role="tab" aria-selected="${g.key === activeEventFilter}">${escapeHtml(g.label)}</button>`
    ).join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeEventFilter = btn.dataset.eventFilter;
        showAllEvents = false;
        renderEventFilters();
        renderEvents();
      });
    });
  }

  function renderEvents() {
    const listEl = document.getElementById("events-list");
    const countEl = document.getElementById("events-count");
    const moreWrap = document.getElementById("events-more-wrap");
    const toggleBtn = document.getElementById("events-toggle-btn");

    const allEvents = data.events || [];
    const group = EVENT_FILTER_GROUPS.find((g) => g.key === activeEventFilter);
    const filtered =
      !group || group.key === "all"
        ? allEvents
        : allEvents.filter((ev) => group.match.includes(ev.category));

    const visible = showAllEvents
      ? filtered
      : filtered.slice(0, INITIAL_EVENTS_VISIBLE);

    countEl.textContent =
      filtered.length === allEvents.length
        ? `${filtered.length} updates & milestones`
        : `Showing ${filtered.length} matching ${filtered.length === 1 ? "event" : "events"}`;

    listEl.innerHTML = visible
      .map((ev) => {
        const badgeLabel = EVENT_CATEGORY_LABELS[ev.category] || ev.category;
        const linksHtml = (ev.links || [])
          .map(
            (l) =>
              `<a class="pill-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
          )
          .join("");

        return `
        <li class="event-item">
          <div class="event-date">${escapeHtml(ev.date)}</div>
          <div class="event-body">
            <div class="event-top">
              <span class="badge badge-${escapeHtml(ev.category)}">${escapeHtml(badgeLabel)}</span>
              ${ev.location ? `<span class="event-location">${escapeHtml(ev.location)}</span>` : ""}
            </div>
            <h3 class="event-title">${escapeHtml(ev.title)}</h3>
            ${ev.description ? `<p class="event-desc">${escapeHtml(ev.description)}</p>` : ""}
            ${linksHtml ? `<div class="event-links">${linksHtml}</div>` : ""}
          </div>
        </li>`;
      })
      .join("");

    if (filtered.length > INITIAL_EVENTS_VISIBLE) {
      moreWrap.classList.remove("hidden");
      toggleBtn.textContent = showAllEvents
        ? "Show fewer events"
        : `Show all ${filtered.length} events`;
    } else {
      moreWrap.classList.add("hidden");
    }
  }

  /* Research Focus
     ------------------------------------------------------------------------ */
  function renderResearch() {
    const el = document.getElementById("research-grid");
    el.innerHTML = (data.researchThemes || [])
      .map(
        (t) => `
      <article class="research-card">
        <h3>${escapeHtml(t.title)}</h3>
        <p>${escapeHtml(t.summary)}</p>
      </article>`
      )
      .join("");
  }

  /* Publications
     ------------------------------------------------------------------------ */
  let activePubFilter = "all";

  function renderPubFilters() {
    const types = ["all", "journal", "conference", "preprint", "thesis"];
    const bar = document.getElementById("pub-filters");
    bar.innerHTML = types
      .map(
        (type) =>
          `<button class="filter-btn${type === activePubFilter ? " active" : ""}" type="button" data-filter="${type}" role="tab" aria-selected="${type === activePubFilter}">${PUB_TYPE_LABELS[type]}</button>`
      )
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePubFilter = btn.dataset.filter;
        renderPubFilters();
        renderPublications();
      });
    });
  }

  function renderPublications() {
    const listEl = document.getElementById("pub-list");
    const countEl = document.getElementById("pub-count");
    const authorNames = data.profile.authorNames || [data.profile.name];

    const pubs = (data.publications || []).filter(
      (pub) => activePubFilter === "all" || pub.type === activePubFilter
    );

    countEl.textContent =
      activePubFilter === "all"
        ? `Showing all ${pubs.length} works`
        : `Showing ${pubs.length} ${PUB_TYPE_LABELS[activePubFilter].toLowerCase()} ${pubs.length === 1 ? "entry" : "entries"}`;

    listEl.innerHTML = pubs
      .map((pub) => {
        const authorsHtml = (pub.authors || [])
          .map((a) => formatAuthor(a, authorNames))
          .join(", ");

        const linksHtml = (pub.links || [])
          .map((l) => {
            const cls = l.accent ? "pill-link pill-link-accent" : "pill-link";
            return `<a class="${cls}" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`;
          })
          .join("");

        const titleUrl = pub.url || (pub.links && pub.links.length ? pub.links[0].url : null);
        const titleHtml = titleUrl
          ? `<a class="pub-title-link" href="${escapeHtml(titleUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.title)}</a>`
          : escapeHtml(pub.title);

        const bibToggle = pub.bibtex
          ? `<button class="bibtex-toggle" type="button" data-bib-id="${escapeHtml(pub.id)}" aria-expanded="false">BibTeX</button>`
          : "";

        const bibBox = pub.bibtex
          ? `<div class="bibtex-box hidden" id="bib-${escapeHtml(pub.id)}">
               <button class="copy-bib-btn" type="button" data-copy-id="${escapeHtml(pub.id)}">Copy</button>
               <pre>${escapeHtml(pub.bibtex)}</pre>
             </div>`
          : "";

        return `
        <li class="pub-item">
          <div class="pub-meta-top">
            <span class="pub-year">${escapeHtml(pub.year)}</span>
            <span class="badge badge-${escapeHtml(pub.type)}">${escapeHtml(PUB_TYPE_LABELS[pub.type] || pub.type)}</span>
          </div>
          <h3 class="pub-title">${titleHtml}</h3>
          <p class="pub-authors">${authorsHtml}</p>
          <p class="pub-venue">${escapeHtml(pub.venue)}</p>
          ${pub.summary ? `<p class="pub-summary">${escapeHtml(pub.summary)}</p>` : ""}
          <div class="pub-actions">${linksHtml}${bibToggle}</div>
          ${bibBox}
        </li>`;
      })
      .join("");

    listEl.querySelectorAll(".bibtex-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(`bib-${btn.dataset.bibId}`);
        const isHidden = box.classList.toggle("hidden");
        btn.setAttribute("aria-expanded", String(!isHidden));
      });
    });

    listEl.querySelectorAll(".copy-bib-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const pub = data.publications.find((p) => p.id === btn.dataset.copyId);
        if (!pub || !pub.bibtex) return;
        try {
          await navigator.clipboard.writeText(pub.bibtex);
          btn.textContent = "Copied";
          setTimeout(() => (btn.textContent = "Copy"), 1600);
        } catch {
          btn.textContent = "Select text";
        }
      });
    });
  }

  /* Invited Talks & Presentations
     ------------------------------------------------------------------------ */
  let activeTalkFilter = "all";

  function renderTalkFilters() {
    const types = ["all", "invited", "talk", "poster"];
    const bar = document.getElementById("talks-filters");
    bar.innerHTML = types
      .map(
        (type) =>
          `<button class="filter-btn${type === activeTalkFilter ? " active" : ""}" type="button" data-talk-filter="${type}" role="tab" aria-selected="${type === activeTalkFilter}">${TALK_TYPE_LABELS[type]}</button>`
      )
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTalkFilter = btn.dataset.talkFilter;
        renderTalkFilters();
        renderTalks();
      });
    });
  }

  function renderTalks() {
    const listEl = document.getElementById("talks-list");
    const countEl = document.getElementById("talks-count");
    const allTalks = data.talks || [];
    const talks = allTalks.filter(
      (t) => activeTalkFilter === "all" || t.type === activeTalkFilter
    );

    countEl.textContent =
      activeTalkFilter === "all"
        ? `Showing all ${talks.length} talks & presentations`
        : `Showing ${talks.length} ${TALK_TYPE_LABELS[activeTalkFilter].toLowerCase()} ${talks.length === 1 ? "entry" : "entries"}`;

    listEl.innerHTML = talks
      .map((t) => {
        const badgeLabel = TALK_TYPE_LABELS[t.type] || t.type;
        const linksHtml = (t.links || [])
          .map(
            (l) =>
              `<a class="pill-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
          )
          .join("");

        return `
        <li class="event-item">
          <div class="event-date">${escapeHtml(t.date)}</div>
          <div class="event-body">
            <div class="event-top">
              <span class="badge badge-${escapeHtml(t.type)}">${escapeHtml(badgeLabel)}</span>
              ${t.location ? `<span class="event-location">${escapeHtml(t.location)}</span>` : ""}
            </div>
            <h3 class="event-title">${escapeHtml(t.title)}</h3>
            <p class="talk-venue">${escapeHtml(t.venue)}</p>
            ${linksHtml ? `<div class="event-links">${linksHtml}</div>` : ""}
          </div>
        </li>`;
      })
      .join("");
  }

  /* Experience, Education & Honors
     ------------------------------------------------------------------------ */
  function renderExperience() {
    const el = document.getElementById("experience-list");
    el.innerHTML = (data.experience || [])
      .map(
        (exp) => `
      <article class="timeline-item">
        <div class="timeline-period">${escapeHtml(exp.period)}</div>
        <div class="timeline-body">
          <h3>${escapeHtml(exp.role)}</h3>
          <p class="timeline-org">
            ${escapeHtml(exp.organization)}
            ${exp.location ? `<span class="timeline-loc"> · ${escapeHtml(exp.location)}</span>` : ""}
          </p>
          ${
            exp.details && exp.details.length
              ? `<ul class="timeline-bullets">${exp.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>`
              : ""
          }
        </div>
      </article>`
      )
      .join("");
  }

  function renderEducationAndHonors() {
    const eduEl = document.getElementById("education-list");
    eduEl.innerHTML = (data.education || [])
      .map(
        (edu) => `
      <article class="timeline-item">
        <div class="timeline-period">${escapeHtml(edu.period)}</div>
        <div class="timeline-body">
          <h3>${escapeHtml(edu.degree)}</h3>
          <p class="timeline-org">
            ${escapeHtml(edu.institution)}
            ${edu.location ? `<span class="timeline-loc"> · ${escapeHtml(edu.location)}</span>` : ""}
          </p>
          ${edu.details ? `<p class="timeline-text">${escapeHtml(edu.details)}</p>` : ""}
        </div>
      </article>`
      )
      .join("");

    const honorsEl = document.getElementById("honors-list");
    if (data.honors && data.honors.length) {
      honorsEl.innerHTML = `
        <h3 class="honors-heading">Fellowships &amp; Consortium Training</h3>
        ${data.honors
          .map((h) => {
            const linksHtml = (h.links || [])
              .map((l) => {
                if (l.internal) {
                  return `<a class="pill-link pill-link-accent" href="${escapeHtml(l.url)}">${escapeHtml(l.label)}</a>`;
                }
                return `<a class="pill-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`;
              })
              .join("");

            return `
          <div class="honor-item">
            <div class="honor-title">${escapeHtml(h.title)}</div>
            <div class="honor-org">${escapeHtml(h.organization)}</div>
            ${h.detail ? `<p class="honor-detail">${escapeHtml(h.detail)}</p>` : ""}
            ${linksHtml ? `<div class="honor-links">${linksHtml}</div>` : ""}
          </div>`;
          })
          .join("")}`;
    } else {
      honorsEl.classList.add("hidden");
    }
  }

  /* Software
     ------------------------------------------------------------------------ */
  function renderSoftware() {
    const el = document.getElementById("software-grid");
    el.innerHTML = (data.software || [])
      .map(
        (repo) => `
      <a class="software-card" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="software-top">
            <span class="software-name">${escapeHtml(repo.name)} ↗</span>
            <span class="software-lang">${escapeHtml(repo.language)}</span>
          </div>
          <p class="software-desc">${escapeHtml(repo.description)}</p>
        </div>
      </a>`
      )
      .join("");
  }

  /* Controls
     ------------------------------------------------------------------------ */
  function setupControls() {
    const toggle = document.getElementById("theme-toggle");
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("site-theme", next);
    });

    document.getElementById("print-btn").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("events-toggle-btn").addEventListener("click", () => {
      showAllEvents = !showAllEvents;
      renderEvents();
    });

    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${data.profile.name}`;
  }

  renderProfile();
  renderEventFilters();
  renderEvents();
  renderResearch();
  renderPubFilters();
  renderPublications();
  renderTalkFilters();
  renderTalks();
  renderExperience();
  renderEducationAndHonors();
  renderSoftware();
  setupControls();
})();
