(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* -------------------------------------------------------------------------
     Crisp Inline SVG Icons
     ------------------------------------------------------------------------- */
  const ICONS = {
    github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`,
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    twitter: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>`,
    arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
    external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>`,
  };

  /* -------------------------------------------------------------------------
     Minimalist Editorial SVG Previews (Tailored to Aditya's 5 Python Projects)
     ------------------------------------------------------------------------- */
  function getProjectPreview(type) {
    const previews = {
      database: `
        <svg viewBox="0 0 640 380" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Employee Management System MySQL CRUD preview">
          <rect width="640" height="380" fill="#FAFAFA"/>
          <rect x="64" y="48" width="512" height="284" rx="16" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
          <!-- Header bar -->
          <text x="96" y="88" fill="#111111" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">employee_db.employees</text>
          <rect x="442" y="70" width="102" height="24" rx="12" fill="#EFF6FF"/>
          <text x="493" y="86" text-anchor="middle" fill="#2563EB" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">PyMySQL CRUD</text>
          <line x1="64" y1="108" x2="576" y2="108" stroke="#F0F1F3" stroke-width="1.5"/>
          <!-- Table header -->
          <text x="96" y="134" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="10.5">ID</text>
          <text x="148" y="134" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="10.5">NAME</text>
          <text x="296" y="134" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="10.5">DEPT</text>
          <text x="448" y="134" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="10.5">SALARY</text>
          <!-- Rows -->
          <rect x="88" y="148" width="464" height="38" rx="8" fill="#FAFAFA" stroke="#F0F1F3"/>
          <text x="96" y="172" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="12">01</text>
          <text x="148" y="172" fill="#111111" font-family="Inter, sans-serif" font-size="12.5" font-weight="500">Aarav Sharma</text>
          <text x="296" y="172" fill="#52525B" font-family="Inter, sans-serif" font-size="12">Engineering</text>
          <text x="448" y="172" fill="#111111" font-family="JetBrains Mono, monospace" font-size="12">85000.00</text>

          <rect x="88" y="194" width="464" height="38" rx="8" fill="#FFFFFF" stroke="#F0F1F3"/>
          <text x="96" y="218" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="12">02</text>
          <text x="148" y="218" fill="#111111" font-family="Inter, sans-serif" font-size="12.5" font-weight="500">Priya Verma</text>
          <text x="296" y="218" fill="#52525B" font-family="Inter, sans-serif" font-size="12">AI Research</text>
          <text x="448" y="218" fill="#111111" font-family="JetBrains Mono, monospace" font-size="12">92000.00</text>
          <!-- Operation pills -->
          <rect x="96" y="260" width="76" height="28" rx="8" fill="#111111"/>
          <text x="134" y="278" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5">INSERT</text>
          <rect x="184" y="260" width="76" height="28" rx="8" fill="#FFFFFF" stroke="#E5E7EB"/>
          <text x="222" y="278" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-size="10.5">SELECT</text>
          <rect x="272" y="260" width="76" height="28" rx="8" fill="#FFFFFF" stroke="#E5E7EB"/>
          <text x="310" y="278" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-size="10.5">UPDATE</text>
          <rect x="360" y="260" width="76" height="28" rx="8" fill="#FFFFFF" stroke="#E5E7EB"/>
          <text x="398" y="278" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-size="10.5">DELETE</text>
        </svg>`,
      password: `
        <svg viewBox="0 0 640 380" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Password Strength Checker preview">
          <rect width="640" height="380" fill="#FAFAFA"/>
          <rect x="88" y="54" width="464" height="272" rx="16" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
          <text x="124" y="106" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1">PASSWORD EVALUATION</text>
          <rect x="124" y="124" width="392" height="54" rx="10" fill="#FAFAFA" stroke="#111111" stroke-width="1.5"/>
          <text x="148" y="157" fill="#111111" font-family="JetBrains Mono, monospace" font-size="19" font-weight="500">Abc@1234</text>
          <rect x="424" y="138" width="76" height="26" rx="13" fill="#F0FDF4" stroke="#DCFCE7"/>
          <text x="462" y="155" text-anchor="middle" fill="#166534" font-family="Inter, sans-serif" font-size="11" font-weight="600">Strong</text>
          <!-- Strength meter segments (4 / 4) -->
          <rect x="124" y="196" width="92" height="7" rx="3.5" fill="#16A34A"/>
          <rect x="224" y="196" width="92" height="7" rx="3.5" fill="#16A34A"/>
          <rect x="324" y="196" width="92" height="7" rx="3.5" fill="#16A34A"/>
          <rect x="424" y="196" width="92" height="7" rx="3.5" fill="#16A34A"/>
          <!-- Character class chips -->
          <rect x="124" y="226" width="84" height="28" rx="8" fill="#FFFFFF" stroke="#E5E7EB"/>
          <text x="166" y="244" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-size="11">a-z ✓</text>
          <rect x="218" y="226" width="84" height="28" rx="8" fill="#FFFFFF" stroke="#E5E7EB"/>
          <text x="260" y="244" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-size="11">A-Z ✓</text>
          <rect x="312" y="226" width="84" height="28" rx="8" fill="#FFFFFF" stroke="#E5E7EB"/>
          <text x="354" y="244" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-size="11">0-9 ✓</text>
          <rect x="406" y="226" width="110" height="28" rx="8" fill="#FFFFFF" stroke="#E5E7EB"/>
          <text x="461" y="244" text-anchor="middle" fill="#111111" font-family="JetBrains Mono, monospace" font-size="11">Special ✓</text>
          <text x="124" y="290" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="11">score: 4/4  ·  length: 8  ·  stdlib only</text>
        </svg>`,
      emoji: `
        <svg viewBox="0 0 640 380" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Emoji to Text Converter preview">
          <rect width="640" height="380" fill="#FAFAFA"/>
          <!-- Input card -->
          <rect x="72" y="64" width="212" height="252" rx="14" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
          <text x="98" y="102" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1">INPUT UNICODE</text>
          <rect x="98" y="122" width="160" height="44" rx="10" fill="#FAFAFA" stroke="#E5E7EB"/>
          <text x="178" y="151" text-anchor="middle" font-size="22">😂  🥸  🔜</text>
          <rect x="98" y="182" width="160" height="44" rx="10" fill="#FAFAFA" stroke="#E5E7EB"/>
          <text x="178" y="211" text-anchor="middle" font-size="22">🗣️  🥲  🤑</text>
          <text x="98" y="268" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="11">class EmojiConverter</text>
          <text x="98" y="286" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="11">.emoji_to_text()</text>
          <!-- Arrow -->
          <line x1="296" y1="190" x2="342" y2="190" stroke="#111111" stroke-width="2" stroke-linecap="round"/>
          <polyline points="334,182 342,190 334,198" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Output dict card -->
          <rect x="356" y="64" width="212" height="252" rx="14" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/>
          <text x="382" y="102" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1">OUTPUT DICT</text>
          <text x="382" y="136" fill="#111111" font-family="JetBrains Mono, monospace" font-size="12">{</text>
          <text x="394" y="164" fill="#2563EB" font-family="JetBrains Mono, monospace" font-size="11.5">"😂": "tears of joy",</text>
          <text x="394" y="192" fill="#111111" font-family="JetBrains Mono, monospace" font-size="11.5">"🥸": "disguised face",</text>
          <text x="394" y="220" fill="#111111" font-family="JetBrains Mono, monospace" font-size="11.5">"🔜": "SOON arrow",</text>
          <text x="394" y="248" fill="#52525B" font-family="JetBrains Mono, monospace" font-size="11.5">"🤑": "money-mouth"</text>
          <text x="382" y="276" fill="#111111" font-family="JetBrains Mono, monospace" font-size="12">}</text>
        </svg>`,
      date: `
        <svg viewBox="0 0 640 380" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Date Format Converter regex preview">
          <rect width="640" height="380" fill="#FAFAFA"/>
          <rect x="76" y="52" width="488" height="276" rx="16" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
          <!-- Regex pill -->
          <rect x="108" y="82" width="424" height="40" rx="10" fill="#111111"/>
          <text x="320" y="107" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="12">re.sub(r'\\b(\\d{2})-(\\d{2})-(\\d{4})\\b', r'\\3-\\2-\\1')</text>
          <!-- Column headers -->
          <text x="108" y="156" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="0.8">DD-MM-YYYY</text>
          <text x="372" y="156" fill="#2563EB" font-family="JetBrains Mono, monospace" font-size="10.5" letter-spacing="0.8">ISO YYYY-MM-DD</text>
          <!-- Rows -->
          <rect x="108" y="170" width="424" height="38" rx="8" fill="#FAFAFA" stroke="#F0F1F3"/>
          <text x="128" y="194" fill="#52525B" font-family="JetBrains Mono, monospace" font-size="13">15-08-2002</text>
          <text x="312" y="194" fill="#A1A1AA" font-family="Inter, sans-serif" font-size="14">→</text>
          <text x="372" y="194" fill="#111111" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">2002-08-15</text>

          <rect x="108" y="218" width="424" height="38" rx="8" fill="#FFFFFF" stroke="#F0F1F3"/>
          <text x="128" y="242" fill="#52525B" font-family="JetBrains Mono, monospace" font-size="13">04-11-2003</text>
          <text x="312" y="242" fill="#A1A1AA" font-family="Inter, sans-serif" font-size="14">→</text>
          <text x="372" y="242" fill="#111111" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">2003-11-04</text>

          <rect x="108" y="266" width="424" height="38" rx="8" fill="#FAFAFA" stroke="#F0F1F3"/>
          <text x="128" y="290" fill="#52525B" font-family="JetBrains Mono, monospace" font-size="13">27-01-2001</text>
          <text x="312" y="290" fill="#A1A1AA" font-family="Inter, sans-serif" font-size="14">→</text>
          <text x="372" y="290" fill="#111111" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">2001-01-27</text>
        </svg>`,
      notifier: `
        <svg viewBox="0 0 640 380" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Desktop Notifier native alert preview">
          <rect width="640" height="380" fill="#FAFAFA"/>
          <!-- Desktop subtle window frame -->
          <rect x="64" y="46" width="512" height="288" rx="16" fill="#F4F4F5" stroke="#E5E7EB" stroke-width="1.5"/>
          <circle cx="90" cy="70" r="4.5" fill="#D4D4D8"/>
          <circle cx="106" cy="70" r="4.5" fill="#D4D4D8"/>
          <circle cx="122" cy="70" r="4.5" fill="#D4D4D8"/>
          <!-- Native toast notification -->
          <rect x="148" y="114" width="388" height="122" rx="16" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
          <rect x="174" y="140" width="42" height="42" rx="11" fill="#111111"/>
          <circle cx="195" cy="158" r="8" stroke="#FFFFFF" stroke-width="2"/>
          <line x1="195" y1="168" x2="195" y2="171" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
          <text x="232" y="156" fill="#111111" font-family="Inter, sans-serif" font-size="15" font-weight="600">hello Aditya, adityagupta</text>
          <text x="514" y="155" text-anchor="end" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">10s</text>
          <text x="232" y="179" fill="#52525B" font-family="Inter, sans-serif" font-size="12.5">Desktop alert via plyer.notification</text>
          <text x="232" y="208" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="11">31-12-2026  13-15-04</text>
          <!-- Code footer pill -->
          <rect x="148" y="256" width="214" height="32" rx="16" fill="#FFFFFF" stroke="#E5E7EB"/>
          <text x="255" y="276" text-anchor="middle" fill="#52525B" font-family="JetBrains Mono, monospace" font-size="11">getpass.getuser() · plyer</text>
        </svg>`,
      anagram: `
        <svg viewBox="0 0 640 380" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Anagram Checker string sorting preview">
          <rect width="640" height="380" fill="#FAFAFA"/>
          <rect x="82" y="56" width="476" height="268" rx="16" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
          <text x="118" y="96" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1">sorted(str1) == sorted(str2)</text>
          <!-- String 1 tiles -->
          <g font-family="JetBrains Mono, monospace" font-size="18" font-weight="600" text-anchor="middle">
            <rect x="118" y="118" width="48" height="48" rx="10" fill="#FAFAFA" stroke="#E5E7EB"/><text x="142" y="148" fill="#111111">l</text>
            <rect x="176" y="118" width="48" height="48" rx="10" fill="#FAFAFA" stroke="#E5E7EB"/><text x="200" y="148" fill="#111111">i</text>
            <rect x="234" y="118" width="48" height="48" rx="10" fill="#FAFAFA" stroke="#E5E7EB"/><text x="258" y="148" fill="#111111">s</text>
            <rect x="292" y="118" width="48" height="48" rx="10" fill="#FAFAFA" stroke="#E5E7EB"/><text x="316" y="148" fill="#111111">t</text>
            <rect x="350" y="118" width="48" height="48" rx="10" fill="#FAFAFA" stroke="#E5E7EB"/><text x="374" y="148" fill="#111111">e</text>
            <rect x="408" y="118" width="48" height="48" rx="10" fill="#FAFAFA" stroke="#E5E7EB"/><text x="432" y="148" fill="#111111">n</text>
          </g>
          <!-- String 2 tiles -->
          <g font-family="JetBrains Mono, monospace" font-size="18" font-weight="600" text-anchor="middle">
            <rect x="118" y="182" width="48" height="48" rx="10" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/><text x="142" y="212" fill="#111111">s</text>
            <rect x="176" y="182" width="48" height="48" rx="10" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/><text x="200" y="212" fill="#111111">i</text>
            <rect x="234" y="182" width="48" height="48" rx="10" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/><text x="258" y="212" fill="#111111">l</text>
            <rect x="292" y="182" width="48" height="48" rx="10" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/><text x="316" y="212" fill="#111111">e</text>
            <rect x="350" y="182" width="48" height="48" rx="10" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/><text x="374" y="212" fill="#111111">n</text>
            <rect x="408" y="182" width="48" height="48" rx="10" fill="#FFFFFF" stroke="#111111" stroke-width="1.5"/><text x="432" y="212" fill="#111111">t</text>
          </g>
          <!-- Match badge -->
          <rect x="118" y="254" width="144" height="32" rx="16" fill="#F0FDF4" stroke="#DCFCE7"/>
          <text x="190" y="274" text-anchor="middle" fill="#166534" font-family="Inter, sans-serif" font-size="12" font-weight="600">Result: Anagram ✓</text>
          <text x="456" y="274" text-anchor="end" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="11">['e','i','l','n','s','t']</text>
        </svg>`,
    };
    return previews[type] || previews.password;
  }

  /* -------------------------------------------------------------------------
     Render Functions
     ------------------------------------------------------------------------- */
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — Student Portfolio`;

    $("#brand-monogram").textContent = p.monogram;
    $("#brand-name").textContent = p.name;
    $("#availability-text").textContent = p.availability;
    $("#hero-title").textContent = p.headline;
    $("#hero-subtitle").textContent = p.intro;
    $("#profile-location").textContent = p.location;
    $("#profile-focus").textContent = p.focus;
    $("#profile-grad").textContent = p.graduation;
    $("#contact-desc").textContent = p.contactDescription;

    const resumeLink = $("#resume-link");
    if (resumeLink && p.resumeUrl) resumeLink.href = p.resumeUrl;

    const avatar = $("#profile-image");
    if (avatar && p.avatarUrl) {
      avatar.src = p.avatarUrl;
      avatar.alt = p.avatarAlt || `Portrait of ${p.name}`;
    }

    const emailCta = $("#email-cta");
    const copyEmailBtn = $("#copy-email-btn");
    if (p.email) {
      emailCta.href = `mailto:${p.email}`;
      emailCta.removeAttribute("target");
      emailCta.removeAttribute("rel");
      $("#email-display").textContent = p.email;
      copyEmailBtn.hidden = false;
    } else {
      const gh = p.socials.find((s) => s.icon === "github");
      emailCta.href = gh ? gh.url : "#contact";
      emailCta.setAttribute("target", "_blank");
      emailCta.setAttribute("rel", "noopener noreferrer");
      $("#email-display").textContent = gh ? "Message via GitHub" : "Connect";
      copyEmailBtn.hidden = true;
    }

    $("#current-year").textContent = new Date().getFullYear();
    $("#footer-copy").innerHTML = `© ${new Date().getFullYear()} ${escapeHtml(p.name)}. Built cleanly for GitHub Pages.`;

    const socialMarkup = p.socials
      .map(
        (s) => `
          <a href="${escapeHtml(s.url)}" class="social-link" target="_blank" rel="noopener noreferrer">
            ${ICONS[s.icon] || ""}
            <span>${escapeHtml(s.label)}</span>
          </a>
        `
      )
      .join("");

    $("#hero-socials").innerHTML = socialMarkup;
    $("#contact-socials").innerHTML = socialMarkup;

    $("#stats-strip").innerHTML = data.stats
      .map(
        (item) => `
          <div class="stat-item reveal">
            <span class="stat-value">${escapeHtml(item.value)}</span>
            <span class="stat-label">${escapeHtml(item.label)}</span>
          </div>
        `
      )
      .join("");
  }

  let activeCategory = "All";

  function renderProjectFilters() {
    const container = $("#project-filters");
    container.innerHTML = data.categories
      .map(
        (cat) => `
          <button
            type="button"
            class="filter-btn ${cat === activeCategory ? "active" : ""}"
            role="tab"
            aria-selected="${cat === activeCategory ? "true" : "false"}"
            data-category="${escapeHtml(cat)}"
          >${escapeHtml(cat)}</button>
        `
      )
      .join("");

    $$(".filter-btn", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    const filtered =
      activeCategory === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    const useFeatured = filtered.length >= 3 && filtered.length % 2 === 1;

    grid.innerHTML = filtered
      .map(
        (p, index) => `
          <article class="project-card ${useFeatured && index === 0 ? "project-card--featured" : ""} reveal is-visible">
            <div class="project-preview" data-project-id="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="Read case study for ${escapeHtml(p.title)}">
              ${getProjectPreview(p.previewType)}
            </div>
            <div class="project-body">
              <div class="project-meta">
                <span class="project-category">${escapeHtml(p.category)}</span>
                <span class="mono">${escapeHtml(p.year)}</span>
              </div>
              <h3 class="project-title">
                <button type="button" data-project-id="${escapeHtml(p.id)}">${escapeHtml(p.title)}</button>
              </h3>
              <p class="project-summary">${escapeHtml(p.summary)}</p>
              <div class="tag-list">
                ${p.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="project-footer">
                <button type="button" class="project-case-btn" data-project-id="${escapeHtml(p.id)}">
                  Case Study ${ICONS.arrowRight}
                </button>
                <div class="project-links">
                  ${
                    p.repoUrl
                      ? `<a href="${escapeHtml(p.repoUrl)}" class="project-ext-link" target="_blank" rel="noopener noreferrer">Code ${ICONS.external}</a>`
                      : ""
                  }
                  ${
                    p.reportUrl
                      ? `<a href="${escapeHtml(p.reportUrl)}" class="project-ext-link" target="_blank" rel="noopener noreferrer">Report ${ICONS.external}</a>`
                      : ""
                  }
                  ${
                    p.liveUrl
                      ? `<a href="${escapeHtml(p.liveUrl)}" class="project-ext-link" target="_blank" rel="noopener noreferrer">Demo ${ICONS.external}</a>`
                      : ""
                  }
                </div>
              </div>
            </div>
          </article>
        `
      )
      .join("");

    $$("[data-project-id]", grid).forEach((el) => {
      const open = () => openProjectModal(el.dataset.projectId);
      el.addEventListener("click", open);
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      }
    });
  }

  function renderSkills() {
    $("#skills-grid").innerHTML = data.skills
      .map(
        (group) => `
          <div class="skill-group reveal">
            <div class="skill-group-header">
              <h3 class="skill-group-title">${escapeHtml(group.title)}</h3>
              <span class="skill-group-count">${String(group.items.length).padStart(2, "0")}</span>
            </div>
            <p class="skill-group-desc">${escapeHtml(group.description)}</p>
            <div class="skill-chips">
              ${group.items.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>
        `
      )
      .join("");
  }

  function renderEducation() {
    $("#education-timeline").innerHTML = data.education
      .map(
        (edu) => `
          <div class="timeline-item reveal">
            <span class="timeline-dot" aria-hidden="true"></span>
            <div class="edu-card">
              <div>
                <div class="edu-period">${escapeHtml(edu.period)}</div>
                ${edu.gpa ? `<span class="edu-gpa">${escapeHtml(edu.gpa)}</span>` : ""}
              </div>
              <div>
                <h3 class="edu-school">${escapeHtml(edu.school)}</h3>
                <p class="edu-degree">${escapeHtml(edu.degree)}</p>
                <p class="edu-location">${escapeHtml(edu.location)}</p>
                ${
                  edu.highlights?.length
                    ? `<ul class="edu-highlights">${edu.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`
                    : ""
                }
                ${
                  edu.coursework?.length
                    ? `<div class="tag-list edu-coursework">${edu.coursework.map((c) => `<span class="tag">${escapeHtml(c)}</span>`).join("")}</div>`
                    : ""
                }
              </div>
            </div>
          </div>
        `
      )
      .join("");

    $("#achievements-grid").innerHTML = data.achievements
      .map(
        (item) => `
          <article class="achievement-card reveal">
            <div class="achievement-year">${escapeHtml(item.year)}</div>
            <h4 class="achievement-title">${escapeHtml(item.title)}</h4>
            <p class="achievement-detail">${escapeHtml(item.detail)}</p>
          </article>
        `
      )
      .join("");
  }

  /* -------------------------------------------------------------------------
     Project Case Study Modal
     ------------------------------------------------------------------------- */
  const modal = $("#project-modal");
  const modalDialog = $(".modal-dialog", modal);
  const modalCloseBtn = $("#modal-close");
  let lastFocused = null;

  function openProjectModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    lastFocused = document.activeElement;
    $("#modal-meta").textContent = `${project.category} · ${project.year}`;
    $("#modal-title").textContent = project.title;

    const cs = project.caseStudy || {};
    $("#modal-body").innerHTML = `
      <div class="modal-preview">${getProjectPreview(project.previewType)}</div>
      <div>
        <div class="modal-section-label">Overview</div>
        <p class="modal-text">${escapeHtml(cs.overview || project.summary)}</p>
      </div>
      ${
        cs.problem
          ? `<div>
              <div class="modal-section-label">Problem</div>
              <p class="modal-text">${escapeHtml(cs.problem)}</p>
            </div>`
          : ""
      }
      ${
        cs.solution
          ? `<div>
              <div class="modal-section-label">Approach</div>
              <p class="modal-text">${escapeHtml(cs.solution)}</p>
            </div>`
          : ""
      }
      ${
        cs.outcomes?.length
          ? `<div>
              <div class="modal-section-label">Outcomes</div>
              <ul class="modal-outcomes">
                ${cs.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
              </ul>
            </div>`
          : ""
      }
      <div>
        <div class="modal-section-label">Tech Stack</div>
        <div class="tag-list">
          ${project.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
      <div class="modal-actions">
        ${
          project.repoUrl
            ? `<a href="${escapeHtml(project.repoUrl)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">${ICONS.github} View on GitHub</a>`
            : ""
        }
        ${
          project.reportUrl
            ? `<a href="${escapeHtml(project.reportUrl)}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">Project Report (PDF) ${ICONS.external}</a>`
            : ""
        }
        ${
          project.liveUrl
            ? `<a href="${escapeHtml(project.liveUrl)}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">Live Demo ${ICONS.external}</a>`
            : ""
        }
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalDialog.focus();
  }

  function closeProjectModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  modalCloseBtn.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });

  /* -------------------------------------------------------------------------
     Copy Email + Toast Feedback
     ------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  $("#copy-email-btn").addEventListener("click", async () => {
    const email = data.profile.email;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = email;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showToast(`Copied ${email}`);
    }
  });

  /* -------------------------------------------------------------------------
     Header Scroll State, Reading Progress & Active Nav Tracking
     ------------------------------------------------------------------------- */
  const header = $("#site-header");
  const progressBar = $("#scroll-progress");

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle("scrolled", scrollTop > 12);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  function setupActiveNav() {
    const sections = $$("main section[id]");
    const navLinks = $$(".site-nav .nav-link");
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* -------------------------------------------------------------------------
     Mobile Menu Toggle
     ------------------------------------------------------------------------- */
  const menuToggle = $("#menu-toggle");
  const mobileMenu = $("#mobile-menu");

  function setMenuOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
  }

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  $$(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      setMenuOpen(false);
    }
  });

  /* -------------------------------------------------------------------------
     Progressive Scroll Reveal
     ------------------------------------------------------------------------- */
  function setupReveal() {
    const targets = $$(".reveal");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* -------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------- */
  renderProfile();
  renderProjectFilters();
  renderProjects();
  renderSkills();
  renderEducation();
  setupActiveNav();
  setupReveal();
})();
