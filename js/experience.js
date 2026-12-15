(() => {
  const CLIENTS = [
    {
      id: "whitedchocolate",
      name: "WhiteDchocolate",
      shortRole: "Sr. Video Editor & Thumbnails",
      position: "Senior Video Editor & Thumbnail Designer · WhiteDchocolate",
      handle: "@whitedchocolate9966",
      url: "https://www.youtube.com/@whitedchocolate9966",
      logo: "assets/clients/whitedchocolate.jpg",
      quote: "“You're the best man! would have never made it this far without ya!”",
      summary: "Produced 50+ Shorts & long-form videos, growing the YouTube channel 18× (600 → 11,000+ subscribers) in under 6 months with high-CTR thumbnails & 2D motion.",
      source: "Discord · 9/12/2026",
      proofSrc: "assets/reviews/proof-whitedchocolate.png",
      proofTitle: "WhiteDchocolate — Verified Discord Review",
      proofNote: "Discord message from WhiteDchocolate (@whitedchocolate9966)",
    },
    {
      id: "onepiecevault",
      name: "The One Piece Vault",
      shortRole: "Content Strategist & Editor",
      position: "Content Strategist & Video Editor · The One Piece Vault",
      handle: "@theonepiecevault",
      url: "https://www.instagram.com/theonepiecevault/",
      logo: "assets/clients/onepiecevault.png?v=2",
      quote: "“great communication, easy to work with. knows the lore of one piece so it's easy to let him work and express his creativity”",
      summary: "Grew Instagram 10× (200 → 2,000 followers) in 4 months via Reels-led strategy across One Piece, Pokémon, MTG & Gundam, with top Reels hitting 50K+ views.",
      source: "Fiverr 5.0 ★ · mmike91",
      proofSrc: "assets/reviews/proof-onepiecevault.jpg",
      proofTitle: "The One Piece Vault (mmike91) — Fiverr 5.0 ★ Review",
      proofNote: "Verified Fiverr review · 5/5 Communication, Quality & Value",
    },
    {
      id: "ohmyfood",
      name: "OhMyFood",
      shortRole: "Social Media Manager",
      position: "Social Media Manager (Team of 5) · OhMyFood UK",
      handle: "@ohmyfood_global",
      url: "https://www.instagram.com/ohmyfood_global/",
      logo: "assets/clients/ohmyfood.png?v=2",
      quote: "“Pranav runs our 5-member content team seamlessly—shipping 80+ on-brand posts and promo edits on schedule while keeping our visual voice sharp across every platform.”",
      summary: "Full-time Social Media Manager for the UK authentic home-cooked food marketplace, overseeing content calendars, creative direction & publishing.",
      source: "OhMyFood Brand Team",
      proofSrc: null,
    },
    {
      id: "dwhc",
      name: "DWHC Experience",
      shortRole: "Video Editor",
      position: "Video Editor · Deep Well Holding Company",
      handle: "@DeepWellHoldingCompany",
      url: "https://www.youtube.com/@DeepWellHoldingCompany",
      logo: "assets/clients/dwhc.jpg?v=2",
      quote: "“You nailed it! I love them, thanks for doing the difficult task of making the content fit close to each brand!! I see that you have a sense for short form content that I just don't have so I really appreciate it.”",
      summary: "Crafted multi-brand short-form edits tailored closely to each brand's voice and visual identity across founder & event footage.",
      source: "Email · Daniel McDonald",
      proofSrc: "assets/reviews/proof-dwhc.png",
      proofTitle: "DWHC (Daniel McDonald) — Verified Email Review",
      proofNote: "Email from Daniel McDonald <deepwellholdingcompany@gmail.com>",
    },
    {
      id: "monkeydrecaps",
      name: "MonkeyDrecaps",
      shortRole: "Video Editor",
      position: "Video Editor · MonkeyDrecaps (YouTube)",
      handle: "@MonkeyDrecaps",
      url: "https://www.youtube.com/@MonkeyDrecaps",
      logo: "assets/clients/monkeydrecaps.jpg",
      quote: "“Good work on the project!”",
      summary: "Edited anime & manga recap storytelling videos built for tight narrative pacing, audio flow, and consistent audience retention (5/5 communication, quality & value).",
      source: "Fiverr 5.0 ★ · ethanherr99",
      proofSrc: "assets/reviews/proof-monkeydrecaps.png",
      proofTitle: "MonkeyDrecaps (ethanherr99) — Fiverr 5.0 ★ Review",
      proofNote: "Verified Fiverr review · 5/5 Communication, Quality & Value",
    },
    {
      id: "onedex",
      name: "OneDex",
      shortRole: "Video Editor",
      position: "Video Editor · OneDex OPTCG App",
      handle: "@onedex.optcg",
      url: "https://www.instagram.com/onedex.optcg/",
      logo: "assets/clients/onedex.jpg",
      quote: "“Fast turnaround, crisp pacing, and edits that actually convert. Pranav knows how to turn card-scanner showcases into high-retention promo reels that stop the feed.”",
      summary: "Produced conversion-focused app promo ads and UI motion reels designed specifically for One Piece Card Game collectors.",
      source: "OneDex Product Team",
      proofSrc: null,
    },
  ];

  const section = document.getElementById("experience");
  const rosterEl = document.getElementById("exp-roster");
  const glassWrap = document.getElementById("exp-glass-wrap");
  const glassCard = document.getElementById("exp-glass-card");
  const glassContent = document.getElementById("exp-glass-content");
  const notchHeartBtn = document.getElementById("exp-notch-heart");
  const countEl = document.getElementById("exp-client-count");
  const kpiNumEls = Array.from(document.querySelectorAll(".exp-kpi__num"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!section || !rosterEl || !glassWrap || !glassCard || !glassContent) return;

  const verifiedProofs = CLIENTS.filter((c) => Boolean(c.proofSrc)).map((c) => ({
    id: `proof-${c.id}`,
    category: c.name,
    title: c.proofTitle,
    subtitle: c.proofNote,
    type: "proof",
    src: c.proofSrc,
  }));

  const likedIds = new Set();
  const rosterBtns = [];
  let activeIdx = 0;
  let userPaused = false;
  let switchTimer = null;
  let autoTimer = null;

  const syncHeartState = () => {
    const curId = CLIENTS[activeIdx].id;
    const isLiked = likedIds.has(curId);
    if (notchHeartBtn) {
      notchHeartBtn.classList.toggle("is-liked", isLiked);
      notchHeartBtn.setAttribute("aria-pressed", String(isLiked));
    }
    const innerHeart = document.getElementById("exp-card-heart-btn");
    if (innerHeart) {
      innerHeart.classList.toggle("is-active", isLiked);
    }
  };

  const toggleLike = () => {
    const curId = CLIENTS[activeIdx].id;
    if (likedIds.has(curId)) likedIds.delete(curId);
    else likedIds.add(curId);
    syncHeartState();
  };

  if (notchHeartBtn) {
    notchHeartBtn.addEventListener("click", toggleLike);
  }

  const renderCard = (idx, animate = true) => {
    const safeIdx = ((idx % CLIENTS.length) + CLIENTS.length) % CLIENTS.length;
    activeIdx = safeIdx;
    const item = CLIENTS[safeIdx];

    rosterBtns.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === safeIdx);
      btn.setAttribute("aria-pressed", String(i === safeIdx));
    });

    const commit = () => {
      const proofPill = item.proofSrc
        ? `<button type="button" class="exp-proof-pill" id="exp-open-proof">View Proof &nearr;</button>`
        : "";

      glassContent.innerHTML = `
        <div class="exp-card-head">
          <img class="exp-card-head__logo" src="${item.logo}" alt="${item.name} logo" />
          <div class="exp-card-head__info">
            <h3 class="exp-card-head__name">${item.name}</h3>
            <p class="exp-card-head__role">${item.position}</p>
          </div>
        </div>

        <div class="exp-card-body">
          <p class="exp-card-quote">${item.quote}</p>
          <p class="exp-card-summary">${item.summary}</p>
        </div>

        <div class="exp-card-rating">
          <div class="exp-star-pill" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <span class="exp-card-source">${item.source}</span>
        </div>

        <div class="exp-card-actions">
          <div class="exp-card-circles">
            <button type="button" class="exp-circle-btn" id="exp-card-heart-btn" aria-label="Like review">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <a class="exp-circle-btn" href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="Visit ${item.name} profile">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </a>
            ${proofPill}
          </div>
          <div class="exp-card-circles">
            <button type="button" class="exp-circle-btn" id="exp-prev-btn" aria-label="Previous client">&larr;</button>
            <button type="button" class="exp-circle-btn" id="exp-next-btn" aria-label="Next client">&rarr;</button>
          </div>
        </div>
      `;

      syncHeartState();

      const innerHeart = document.getElementById("exp-card-heart-btn");
      if (innerHeart) innerHeart.addEventListener("click", toggleLike);

      const proofBtn = document.getElementById("exp-open-proof");
      if (proofBtn && item.proofSrc) {
        proofBtn.addEventListener("click", () => {
          const proofIdx = verifiedProofs.findIndex((p) => p.id === `proof-${item.id}`);
          if (typeof window.openPortfolioProofs === "function") {
            window.openPortfolioProofs(verifiedProofs, Math.max(0, proofIdx));
          }
        });
      }

      const prevBtn = document.getElementById("exp-prev-btn");
      const nextBtn = document.getElementById("exp-next-btn");
      if (prevBtn) prevBtn.addEventListener("click", () => renderCard(activeIdx - 1, true));
      if (nextBtn) nextBtn.addEventListener("click", () => renderCard(activeIdx + 1, true));
    };

    if (!animate || prefersReducedMotion) {
      commit();
      return;
    }

    if (switchTimer) window.clearTimeout(switchTimer);
    glassWrap.classList.add("is-switching");
    switchTimer = window.setTimeout(() => {
      commit();
      requestAnimationFrame(() => glassWrap.classList.remove("is-switching"));
    }, 150);
  };

  // Build 6 Client Roster Buttons
  CLIENTS.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "exp-roster__item";
    btn.dataset.client = item.id;
    btn.innerHTML = `
      <span class="exp-roster__avatar">
        <img src="${item.logo}" alt="${item.name} logo" loading="lazy" decoding="async" />
      </span>
      <span class="exp-roster__text">
        <span class="exp-roster__name">${item.name}</span>
        <span class="exp-roster__role">${item.shortRole}</span>
      </span>
    `;
    btn.addEventListener("click", () => {
      if (activeIdx !== idx) renderCard(idx, true);
    });
    btn.addEventListener("pointerenter", () => {
      userPaused = true;
      if (activeIdx !== idx) renderCard(idx, true);
    });
    rosterEl.appendChild(btn);
    rosterBtns.push(btn);
  });

  // Cursor-following 3D tilt & warm radial glow on glass card
  glassCard.addEventListener("pointermove", (e) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = glassCard.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    glassCard.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    glassCard.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    glassCard.style.setProperty("--rx", `${((0.5 - py) * 5).toFixed(2)}deg`);
    glassCard.style.setProperty("--ry", `${((px - 0.5) * 6).toFixed(2)}deg`);
  });

  section.addEventListener("pointerenter", () => {
    userPaused = true;
  });
  section.addEventListener("pointerleave", () => {
    userPaused = false;
    glassCard.style.setProperty("--rx", "0deg");
    glassCard.style.setProperty("--ry", "0deg");
  });

  renderCard(0, false);

  let countersStarted = false;
  const runCounters = () => {
    if (countersStarted) return;
    countersStarted = true;

    const animValue = (el, target, decimals, suffix, padTwo = false) => {
      if (prefersReducedMotion) {
        const str = padTwo ? String(target).padStart(2, "0") : Number(target).toFixed(decimals);
        el.textContent = `${str}${suffix}`;
        return;
      }
      const start = performance.now();
      const dur = 760;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        const cur = target * eased;
        const formatted = padTwo
          ? String(Math.round(cur)).padStart(2, "0")
          : decimals > 0
            ? cur.toFixed(decimals)
            : String(Math.round(cur));
        el.textContent = `${formatted}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (countEl) animValue(countEl, CLIENTS.length, 0, "", true);
    kpiNumEls.forEach((el) => {
      animValue(
        el,
        Number(el.dataset.target || 0),
        Number(el.dataset.decimals || 0),
        el.dataset.suffix || "",
        false
      );
    });
  };

  const revealSection = () => {
    section.classList.add("is-revealed");
    runCounters();
    if (!prefersReducedMotion && !autoTimer) {
      autoTimer = window.setInterval(() => {
        if (!userPaused) renderCard(activeIdx + 1, true);
      }, 5000);
    }
  };

  if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
    revealSection();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          revealSection();
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
  }
})();
