(() => {
  const navEl = document.getElementById("glass-nav");
  if (!navEl) return;

  const navLinks = Array.from(navEl.querySelectorAll(".glass-nav__link"));
  const portfolioStage = document.getElementById("portfolio-stage");
  const arsenalEl = document.getElementById("arsenal");
  const workScrollStage = document.getElementById("work-scroll-stage");
  const workEl = document.getElementById("work");
  const experienceEl = document.getElementById("experience");
  const contactEl = document.getElementById("contact");

  const getScrollTargetY = (key) => {
    const vh = window.innerHeight || 810;
    if (key === "hero") return 0;

    if (key === "arsenal") {
      if (portfolioStage && window.getComputedStyle(portfolioStage).height !== "auto") {
        return Math.max(0, portfolioStage.offsetTop + portfolioStage.offsetHeight - vh);
      }
      return arsenalEl ? arsenalEl.offsetTop : 0;
    }

    if (key === "work") {
      if (workScrollStage && window.innerWidth > 1024) {
        return Math.max(0, workScrollStage.offsetTop + workScrollStage.offsetHeight - vh);
      }
      const targetEl = workScrollStage || workEl;
      return targetEl ? Math.max(0, Math.round(targetEl.getBoundingClientRect().top + window.scrollY)) : 0;
    }

    if (key === "experience") {
      return experienceEl ? experienceEl.offsetTop : 0;
    }

    if (key === "contact") {
      return contactEl ? contactEl.offsetTop : 0;
    }

    return 0;
  };

  navLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetKey = btn.dataset.nav;
      const topY = getScrollTargetY(targetKey);
      window.scrollTo({ top: topY, behavior: "smooth" });
    });
  });

  const updateActiveNav = () => {
    const y = window.scrollY;
    const vh = window.innerHeight || 810;
    let activeKey = "hero";

    const contactTop = contactEl ? contactEl.offsetTop - vh * 0.42 : Infinity;
    const expTop = experienceEl ? experienceEl.offsetTop - vh * 0.42 : Infinity;
    const workTop = workScrollStage ? workScrollStage.offsetTop - vh * 0.3 : Infinity;
    const arsenalSplit = portfolioStage
      ? portfolioStage.offsetTop + Math.max(120, (portfolioStage.offsetHeight - vh) * 0.5)
      : vh * 0.5;

    if (y >= contactTop) {
      activeKey = "contact";
    } else if (y >= expTop) {
      activeKey = "experience";
    } else if (y >= workTop) {
      activeKey = "work";
    } else if (y >= arsenalSplit) {
      activeKey = "arsenal";
    }

    // Show floating glass navbar once user starts scrolling toward Page 2 (scrollY > 36px)
    navEl.classList.toggle("is-visible", y > 36);

    navLinks.forEach((btn) => {
      const isMatch = btn.dataset.nav === activeKey;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-current", isMatch ? "page" : "false");
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  window.addEventListener("resize", updateActiveNav, { passive: true });
  updateActiveNav();
})();
