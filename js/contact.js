(() => {
  // Recommended: Paste your deployed Google Apps Script Web App URL here to log leads in Google Sheets + get instant Gmail notifications
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw4_iEmlSqJKZzxD7R3fg1PyWrEOuZH8rV4cem9YmoTiTmPMX-ZkQirWHpg7U907ZQ/exec";
  // Optional backup: Paste a Web3Forms access key (https://web3forms.com)
  const WEB3FORMS_ACCESS_KEY = "";
  const TARGET_EMAIL = "spiderhead798@gmail.com";

  const section = document.getElementById("contact");
  const card = document.getElementById("contact-card");
  const form = document.getElementById("contact-form");
  const successBox = document.getElementById("contact-success");
  const successText = document.getElementById("contact-success-text");
  const sendAnotherBtn = document.getElementById("contact-send-another");
  const submitBtn = document.getElementById("contact-submit");
  const errorEl = document.getElementById("contact-error");
  const nameInput = document.getElementById("contact-name");
  const replyInput = document.getElementById("contact-reply");
  const messageInput = document.getElementById("contact-message");
  const serviceGroup = document.getElementById("contact-service-chips");
  const budgetGroup = document.getElementById("contact-budget-chips");
  const copyEmailBtn = document.getElementById("contact-copy-email");
  const mailtoFallback = document.getElementById("contact-mailto-fallback");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!section || !form) return;

  const getSelectedServices = () => {
    if (!serviceGroup) return [];
    return Array.from(serviceGroup.querySelectorAll(".contact-chip.is-selected")).map(
      (b) => b.dataset.service || b.textContent.trim()
    );
  };

  const getSelectedBudget = () => {
    if (!budgetGroup) return "Not specified";
    const active = budgetGroup.querySelector(".contact-chip.is-selected");
    return active ? active.dataset.budget || active.textContent.trim() : "Not specified";
  };

  const buildMailtoHref = () => {
    const services = getSelectedServices().join(", ") || "Creative Project";
    const budget = getSelectedBudget();
    const name = (nameInput && nameInput.value.trim()) || "";
    const reply = (replyInput && replyInput.value.trim()) || "";
    const brief = (messageInput && messageInput.value.trim()) || "";

    const subject = encodeURIComponent(`Project Inquiry: ${services}${name ? ` — ${name}` : ""}`);
    const body = encodeURIComponent(
      `Hi Pranav,\n\nServices: ${services}\nBudget: ${budget}\nName: ${name || "-"}\nReply To: ${reply || "-"}\n\nProject Brief:\n${brief || "-"}\n`
    );
    return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
  };

  const syncMailto = () => {
    if (mailtoFallback) {
      mailtoFallback.href = buildMailtoHref();
    }
  };

  if (serviceGroup) {
    serviceGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".contact-chip");
      if (!btn) return;
      const next = !btn.classList.contains("is-selected");
      btn.classList.toggle("is-selected", next);
      btn.setAttribute("aria-pressed", String(next));
      syncMailto();
    });
  }

  if (budgetGroup) {
    budgetGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".contact-chip");
      if (!btn) return;
      budgetGroup.querySelectorAll(".contact-chip").forEach((c) => {
        const active = c === btn;
        c.classList.toggle("is-selected", active);
        c.setAttribute("aria-checked", String(active));
      });
      syncMailto();
    });
  }

  [nameInput, replyInput, messageInput].forEach((inp) => {
    if (inp) {
      inp.addEventListener("input", () => {
        if (errorEl) errorEl.textContent = "";
        syncMailto();
      });
    }
  });

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(TARGET_EMAIL);
        }
        copyEmailBtn.textContent = "Copied!";
        copyEmailBtn.classList.add("is-copied");
        window.setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
          copyEmailBtn.classList.remove("is-copied");
        }, 1800);
      } catch (_) {
        copyEmailBtn.textContent = TARGET_EMAIL;
      }
    });
  }

  if (card && !prefersReducedMotion) {
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      card.style.setProperty("--mx", `${px.toFixed(1)}%`);
      card.style.setProperty("--my", `${py.toFixed(1)}%`);
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (errorEl) errorEl.textContent = "";

    const name = nameInput ? nameInput.value.trim() : "";
    const reply = replyInput ? replyInput.value.trim() : "";
    const brief = messageInput ? messageInput.value.trim() : "";
    const services = getSelectedServices().join(", ") || "General Inquiry";
    const budget = getSelectedBudget();

    if (!name) {
      if (errorEl) errorEl.textContent = "Please enter your name or brand name.";
      if (nameInput) nameInput.focus();
      return;
    }
    if (!reply) {
      if (errorEl) errorEl.textContent = "Please enter your email, Discord, or Instagram handle so I can reply.";
      if (replyInput) replyInput.focus();
      return;
    }
    if (!brief) {
      if (errorEl) errorEl.textContent = "Please share a short project brief or link.";
      if (messageInput) messageInput.focus();
      return;
    }

    const labelEl = submitBtn ? submitBtn.querySelector(".contact-submit__label") : null;
    if (submitBtn) submitBtn.disabled = true;
    if (labelEl) labelEl.textContent = "Sending Brief...";

    try {
      let ok = false;
      if (GOOGLE_SCRIPT_URL) {
        const res = await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            name,
            contact: reply,
            services,
            budget,
            message: brief,
            page: window.location.href,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (res.ok) {
          try {
            const data = await res.json();
            ok = Boolean(!data || data.ok !== false);
          } catch (_) {
            ok = true;
          }
        }
      } else if (WEB3FORMS_ACCESS_KEY) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `Portfolio Inquiry: ${services} — ${name}`,
            from_name: name,
            contact: reply,
            services,
            budget,
            message: brief,
          }),
        });
        const data = await res.json();
        ok = Boolean(res.ok && data && data.success);
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: `Portfolio Project Inquiry — ${name} (${services})`,
            _template: "table",
            Name: name,
            "Reply To": reply,
            Services: services,
            Budget: budget,
            "Project Brief": brief,
          }),
        });
        const data = await res.json();
        ok = Boolean(res.ok && (data.success === "true" || data.success === true));
      }

      if (ok) {
        form.hidden = true;
        if (successBox) successBox.hidden = false;
        if (successText) {
          successText.innerHTML = `Thanks, <strong>${name.replace(/[<>&]/g, "")}</strong> — your brief for <strong>${services.replace(/[<>&]/g, "")}</strong> has been sent directly to <strong>${TARGET_EMAIL}</strong>.`;
        }
      } else {
        throw new Error("Submission service unavailable");
      }
    } catch (_) {
      syncMailto();
      if (errorEl) {
        errorEl.innerHTML = `Direct send unavailable right now (activate once on live host or offline) — click <strong>Prefer email app? ↗</strong> or message on WhatsApp.`;
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (labelEl) labelEl.textContent = "Send Project Brief";
    }
  });

  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener("click", () => {
      form.reset();
      if (successBox) successBox.hidden = true;
      form.hidden = false;
      syncMailto();
    });
  }

  syncMailto();

  if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
    section.classList.add("is-revealed");
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          section.classList.add("is-revealed");
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(section);
  }
})();
