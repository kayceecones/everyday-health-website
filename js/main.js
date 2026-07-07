/* ============================================================================
   EVERYDAY HEALTH — SITE BEHAVIOR
   Reads from SITE_CONTENT (js/content.js) and renders it into the page,
   plus handles nav toggle, FAQ accordion, and the contact form.
   Edit js/content.js for text/pricing changes — this file is layout/logic only.
   ============================================================================ */

(function () {
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $all = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([key, val]) => {
        if (key === "class") node.className = val;
        else if (key === "html") node.innerHTML = val;
        else node.setAttribute(key, val);
      });
    }
    (children || []).forEach((child) => {
      if (typeof child === "string") node.appendChild(document.createTextNode(child));
      else if (child) node.appendChild(child);
    });
    return node;
  }

  /* ---------------- Header ---------------- */
  function renderHeader() {
    const mount = $("#site-header");
    if (!mount) return;
    const c = SITE_CONTENT.business;
    const currentPage = document.body.dataset.page;

    const initials = c.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

    const navLinksEl = el("div", { class: "nav-links", id: "nav-links" });
    SITE_CONTENT.nav.forEach((item) => {
      const isActive = item.href.replace(".html", "") === currentPage;
      navLinksEl.appendChild(
        el("a", { href: item.href, class: isActive ? "active" : "" }, [item.label])
      );
    });

    const header = el("div", { class: "container nav-inner" }, [
      el("a", { href: "index.html", class: "logo" }, [
        el("span", { class: "logo-mark" }, [initials]),
        el("span", {}, [c.name]),
      ]),
      el("button", {
        class: "nav-toggle",
        id: "nav-toggle",
        "aria-expanded": "false",
        "aria-controls": "nav-links",
        "aria-label": "Toggle navigation menu",
      }, [el("span", { class: "nav-toggle-bars" })]),
      el("div", { class: "nav-right" }, [
        navLinksEl,
        el("a", { href: "contact.html", class: "btn btn-primary nav-cta" }, ["Get Started"]),
      ]),
    ]);
    mount.appendChild(header);

    const toggle = $("#nav-toggle");
    const links = $("#nav-links");
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* ---------------- Footer ---------------- */
  function renderFooter() {
    const mount = $("#site-footer");
    if (!mount) return;
    const b = SITE_CONTENT.business;
    const f = SITE_CONTENT.footer;

    const navCol = el("div", { class: "footer-col" }, [
      el("h4", {}, ["Explore"]),
      ...SITE_CONTENT.nav.map((item) => el("a", { href: item.href }, [item.label])),
    ]);

    const contactCol = el("div", { class: "footer-col" }, [
      el("h4", {}, ["Contact"]),
      el("p", {}, [b.addressLine1]),
      el("p", {}, [b.addressLine2]),
      el("a", { href: `tel:${b.phone.replace(/[^\d+]/g, "")}` }, [b.phone]),
      el("a", { href: `mailto:${b.email}` }, [b.email]),
    ]);

    const hoursCol = el("div", { class: "footer-col" }, [
      el("h4", {}, ["Hours"]),
      el("p", {}, [b.hours]),
      el("p", {}, [b.city]),
    ]);

    const aboutCol = el("div", { class: "footer-col" }, [
      el("div", { class: "footer-logo" }, [b.name]),
      el("p", {}, [b.tagline]),
    ]);

    const grid = el("div", { class: "footer-grid" }, [aboutCol, navCol, contactCol, hoursCol]);
    const disclaimer = el("div", { class: "footer-disclaimer" }, [f.disclaimer]);
    const bottom = el("div", { class: "footer-bottom" }, [
      el("span", {}, [`© ${new Date().getFullYear()} ${f.copyright}`]),
      el("span", {}, ["Made in San Francisco, CA"]),
    ]);

    const wrap = el("div", { class: "container" }, [grid, disclaimer, bottom]);
    mount.appendChild(wrap);
  }

  /* ---------------- Home: Hero ---------------- */
  function renderHero() {
    const mount = $("#hero-root");
    if (!mount) return;
    const h = SITE_CONTENT.hero;

    mount.appendChild(
      el("div", { class: "container hero-inner" }, [
        el("div", {}, [
          el("span", { class: "eyebrow" }, [h.eyebrow]),
          el("h1", {}, [h.headline]),
          el("p", { class: "subhead" }, [h.subheadline]),
          el("div", { class: "hero-ctas" }, [
            el("a", { href: h.ctaPrimaryHref, class: "btn btn-primary" }, [h.ctaPrimaryText]),
            el("a", { href: h.ctaSecondaryHref, class: "btn btn-secondary" }, [h.ctaSecondaryText]),
          ]),
          el("p", { class: "hero-reassurance" }, [h.reassurance]),
        ]),
        el("div", { class: "hero-visual" }, [
          el("div", { class: "hero-visual-card" }, [
            el("div", { class: "row" }, [el("span", {}, ["Membership"]), el("span", {}, ["Active"])]),
            el("div", { class: "row" }, [el("span", {}, ["Your doctor"]), el("span", {}, ["Dr. Whitfield"])]),
            el("div", { class: "row" }, [el("span", {}, ["Next visit"]), el("span", {}, ["This week"])]),
            el("div", { class: "row" }, [el("span", {}, ["Message doctor"]), el("span", {}, ["→"])]),
          ]),
        ]),
      ])
    );
  }

  /* ---------------- Home: Stats ---------------- */
  function renderStats() {
    const mount = $("#stats-root");
    if (!mount) return;
    const grid = el("div", { class: "container stats" });
    SITE_CONTENT.stats.forEach((s) => {
      grid.appendChild(
        el("div", { class: "stat" }, [
          el("div", { class: "number" }, [s.number]),
          el("div", { class: "label" }, [s.label]),
        ])
      );
    });
    mount.appendChild(grid);
  }

  /* ---------------- How It Works ---------------- */
  function renderHowItWorks(limit) {
    const mount = $("#how-it-works-root");
    if (!mount) return;
    const data = SITE_CONTENT.howItWorks;
    const steps = limit ? data.steps.slice(0, limit) : data.steps;

    const grid = el("div", { class: "steps-grid" });
    steps.forEach((s) => {
      grid.appendChild(
        el("div", { class: "step-card" }, [
          el("div", { class: "step-number" }, [s.number]),
          el("h3", {}, [s.title]),
          el("p", {}, [s.description]),
        ])
      );
    });

    const children = [grid];
    if (!limit) {
      children.push(el("div", { class: "note-box" }, [data.note]));
    }

    mount.appendChild(el("div", { class: "container" }, children));
  }

  function renderHowItWorksIntro() {
    const mount = $("#how-it-works-intro");
    if (!mount) return;
    mount.textContent = SITE_CONTENT.howItWorks.intro;
  }

  /* ---------------- Membership ---------------- */
  function renderPricing() {
    const mount = $("#pricing-root");
    if (!mount) return;
    const m = SITE_CONTENT.membership;

    const grid = el("div", { class: "pricing-grid" });
    m.tiers.forEach((tier) => {
      const featuresList = el(
        "ul",
        { class: "pricing-features" },
        tier.features.map((f) => el("li", {}, [f]))
      );
      const cardChildren = [];
      if (tier.highlighted && tier.badge) {
        cardChildren.push(el("div", { class: "pricing-badge" }, [tier.badge]));
      }
      cardChildren.push(
        el("h3", {}, [tier.name]),
        el("div", { class: "price-row" }, [
          el("span", { class: "price" }, [tier.price]),
          el("span", { class: "period" }, [tier.period]),
        ]),
        el("p", { class: "description" }, [tier.description]),
        featuresList,
        el("a", { href: "contact.html", class: `btn ${tier.highlighted ? "btn-primary" : "btn-secondary"} btn-block` }, [tier.cta])
      );
      grid.appendChild(el("div", { class: `pricing-card${tier.highlighted ? " highlighted" : ""}` }, cardChildren));
    });

    mount.appendChild(grid);
    const noteMount = $("#pricing-family-note");
    if (noteMount) noteMount.textContent = m.familyNote;
  }

  function renderComparisonTable() {
    const mount = $("#comparison-table-root");
    if (!mount) return;
    const t = SITE_CONTENT.membership.comparisonTable;

    const thead = el("thead", {}, [
      el("tr", {}, t.headers.map((h) => el("th", {}, [h]))),
    ]);
    const tbody = el(
      "tbody",
      {},
      t.rows.map((row) => el("tr", {}, row.map((cell) => el("td", {}, [cell]))))
    );

    mount.appendChild(el("div", { class: "table-scroll" }, [el("table", { class: "comparison-table" }, [thead, tbody])]));
  }

  /* ---------------- Providers ---------------- */
  function renderProviders(mountId, limit) {
    const mount = $("#" + mountId);
    if (!mount) return;
    const list = limit ? SITE_CONTENT.providers.list.slice(0, limit) : SITE_CONTENT.providers.list;

    const grid = el("div", { class: "providers-grid" });
    list.forEach((p) => {
      grid.appendChild(
        el("div", { class: "provider-card" }, [
          el("div", { class: "provider-top" }, [
            el("div", { class: "provider-avatar" }, [p.initials]),
            el("div", {}, [
              el("div", { class: "provider-name" }, [p.name]),
              el("div", { class: "provider-specialty" }, [p.specialty]),
            ]),
          ]),
          el("p", { class: "provider-bio" }, [p.bio]),
          el("span", { class: `provider-status ${p.accepting ? "accepting" : "full"}` }, [
            el("span", { class: "dot" }),
            p.accepting ? "Accepting new patients" : "Panel currently full",
          ]),
        ])
      );
    });
    mount.appendChild(grid);
  }

  /* ---------------- FAQ ---------------- */
  function renderFAQ() {
    const mount = $("#faq-root");
    if (!mount) return;
    const list = el("div", { class: "faq-list" });

    SITE_CONTENT.faq.forEach((item, i) => {
      const answer = el("div", { class: "faq-answer" }, [
        el("div", { class: "faq-answer-inner" }, [item.answer]),
      ]);
      const button = el(
        "button",
        { class: "faq-question", "aria-expanded": "false", type: "button" },
        [item.question, el("span", { class: "faq-icon" }, ["+"])]
      );
      const faqItem = el("div", { class: "faq-item", "data-open": "false" }, [button, answer]);

      button.addEventListener("click", () => {
        const isOpen = faqItem.getAttribute("data-open") === "true";
        faqItem.setAttribute("data-open", String(!isOpen));
        button.setAttribute("aria-expanded", String(!isOpen));
      });

      list.appendChild(faqItem);
    });

    mount.appendChild(list);
  }

  /* ---------------- About ---------------- */
  function renderAbout() {
    const mount = $("#about-root");
    if (!mount) return;
    const a = SITE_CONTENT.about;

    const bodyEl = el("div", { class: "about-body" }, a.body.map((p) => el("p", {}, [p])));
    const missionEl = el("div", { class: "note-box mt-32" }, [
      el("strong", {}, [a.missionTitle + ": "]),
      a.mission,
    ]);
    const valuesGrid = el(
      "div",
      { class: "values-grid" },
      a.values.map((v) => el("div", { class: "value-card" }, [el("h3", {}, [v.title]), el("p", {}, [v.description])]))
    );

    mount.appendChild(el("div", { class: "container" }, [
      el("h2", { class: "text-center" }, [a.heading]),
      bodyEl,
      missionEl,
      valuesGrid,
    ]));
  }

  /* ---------------- Small intro text mounts ---------------- */
  function renderMembershipIntro() {
    const intro = $("#membership-intro");
    const billing = $("#membership-billing-note");
    if (intro) intro.textContent = SITE_CONTENT.membership.intro;
    if (billing) billing.textContent = SITE_CONTENT.membership.billingNote;
  }

  function renderProvidersIntro() {
    const mount = $("#providers-intro");
    if (mount) mount.textContent = SITE_CONTENT.providers.intro;
  }

  /* ---------------- Contact ---------------- */
  function renderContactIntro() {
    const headingMount = $("#contact-heading");
    const subMount = $("#contact-subheading");
    if (headingMount) headingMount.textContent = SITE_CONTENT.contact.heading;
    if (subMount) subMount.textContent = SITE_CONTENT.contact.subheading;
  }

  function renderContactInfoCard() {
    const mount = $("#contact-info-root");
    if (!mount) return;
    const b = SITE_CONTENT.business;
    mount.appendChild(
      el("div", { class: "contact-info-card" }, [
        el("h3", {}, ["Reach us directly"]),
        el("div", { class: "contact-info-row" }, [
          el("span", { class: "icon" }, ["📍"]),
          el("div", {}, [
            el("div", { class: "label" }, ["Address"]),
            el("div", { class: "value" }, [b.addressLine1 + ", " + b.addressLine2]),
          ]),
        ]),
        el("div", { class: "contact-info-row" }, [
          el("span", { class: "icon" }, ["📞"]),
          el("div", {}, [el("div", { class: "label" }, ["Phone"]), el("div", { class: "value" }, [b.phone])]),
        ]),
        el("div", { class: "contact-info-row" }, [
          el("span", { class: "icon" }, ["✉️"]),
          el("div", {}, [el("div", { class: "label" }, ["Email"]), el("div", { class: "value" }, [b.email])]),
        ]),
        el("div", { class: "contact-info-row" }, [
          el("span", { class: "icon" }, ["🕒"]),
          el("div", {}, [el("div", { class: "label" }, ["Hours"]), el("div", { class: "value" }, [b.hours])]),
        ]),
      ])
    );
  }

  function renderContactForm() {
    const select = $("#interest-select");
    if (!select) return;
    SITE_CONTENT.contact.formInterestOptions.forEach((opt) => {
      select.appendChild(el("option", { value: opt }, [opt]));
    });
  }

  function initContactFormValidation() {
    const form = $("#contact-form");
    if (!form) return;
    const successBox = $("#form-success");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      $all("[required]", form).forEach((input) => {
        const row = input.closest(".form-row");
        const filled = input.type === "checkbox" ? input.checked : input.value.trim() !== "";
        const emailOk = input.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
        const isValid = filled && emailOk;
        if (row) row.classList.toggle("invalid", !isValid);
        if (!isValid) valid = false;
      });

      if (valid) {
        successBox.textContent = SITE_CONTENT.contact.successMessage;
        successBox.classList.add("visible");
        form.reset();
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        successBox.classList.remove("visible");
      }
    });
  }

  /* ---------------- Init ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();

    renderHero();
    renderStats();
    renderHowItWorksIntro();
    renderHowItWorks(document.body.dataset.page === "home" ? 4 : null);
    renderMembershipIntro();
    renderPricing();
    renderComparisonTable();
    renderProvidersIntro();
    renderProviders("providers-root", document.body.dataset.page === "home" ? 3 : null);
    renderFAQ();
    renderAbout();
    renderContactIntro();
    renderContactInfoCard();
    renderContactForm();
    initContactFormValidation();
  });
})();
