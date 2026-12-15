(() => {
  // All 34 works across the 6 portfolio categories
  const WORK_ITEMS = [
    // 1. Social Media Content (9 items: 7 local 20s clips + 2 YouTube Shorts)
    {
      id: "sm-luffy-typo",
      category: "Social Media Content",
      title: "Luffy Typography Edit",
      subtitle: "Kinetic Type Reel",
      type: "video",
      thumb: "assets/work/thumbs/luffy-typography-edit.webp",
      src: "assets/work/media/luffy-typography-edit.mp4",
      featured: true,
    },
    {
      id: "sm-mid-piece",
      category: "Social Media Content",
      title: "Mid Piece — Fast-Cut Edit",
      subtitle: "Short-Form Reel",
      type: "video",
      thumb: "assets/work/thumbs/mid-piece.webp",
      src: "assets/work/media/mid-piece.mp4",
      featured: true,
    },
    {
      id: "sm-going-mary",
      category: "Social Media Content",
      title: "Going Merry Tribute Edit",
      subtitle: "Emotional Pacing & SFX",
      type: "video",
      thumb: "assets/work/thumbs/going-mary.webp",
      src: "assets/work/media/going-mary.mp4",
      featured: false,
    },
    {
      id: "sm-rps",
      category: "Social Media Content",
      title: "Rock Paper Scissor — Rhythm Cut",
      subtitle: "Short-Form Storytelling",
      type: "video",
      thumb: "assets/work/thumbs/rock-paper-scissor.webp",
      src: "assets/work/media/rock-paper-scissor.mp4",
      featured: true,
    },
    {
      id: "sm-dwhc",
      category: "Social Media Content",
      title: "DWHC #1 — Event Recap Reel",
      subtitle: "Beat-Synced Social Edit",
      type: "video",
      thumb: "assets/work/thumbs/dwhc-1-might-get-copyright-claim-on-song.webp",
      src: "assets/work/media/dwhc-1-might-get-copyright-claim-on-song.mp4",
      featured: false,
    },
    {
      id: "sm-curry",
      category: "Social Media Content",
      title: "Indian Chicken Curry in London",
      subtitle: "Creator Vlog Short",
      type: "video",
      thumb: "assets/work/thumbs/trying-indian-chicken-curry-in-london.webp",
      src: "assets/work/media/trying-indian-chicken-curry-in-london.mp4",
      featured: false,
    },
    {
      id: "sm-podcast",
      category: "Social Media Content",
      title: "Podcast Short — Kinetic Captions",
      subtitle: "Retention Hook & Subtitles",
      type: "video",
      thumb: "assets/work/thumbs/lv-0-20261109202054.webp",
      src: "assets/work/media/lv-0-20261109202054.mp4",
      featured: false,
    },
    {
      id: "sm-yt-hiyori",
      category: "Social Media Content",
      title: "Hiyori Or Robin?",
      subtitle: "YouTube Shorts",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/JWgvM_c_vU4/maxresdefault.jpg",
      url: "https://youtube.com/shorts/JWgvM_c_vU4",
      featured: true,
    },
    {
      id: "sm-yt-ep8",
      category: "Social Media Content",
      title: "The Secret Hidden In Episode 8 Of One Piece!",
      subtitle: "YouTube Shorts",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/oGdE-2SoZj0/maxresdefault.jpg",
      url: "https://youtube.com/shorts/oGdE-2SoZj0",
      featured: false,
    },

    // 2. Brand & Product Promotion (8 items: 7 local 20s clips + 1 YouTube)
    {
      id: "bp-launch-trailer",
      category: "Brand & Product Promotion",
      title: "Brand Launch Trailer",
      subtitle: "Product Promo Film",
      type: "video",
      thumb: "assets/work/thumbs/launch-trailer.webp",
      src: "assets/work/media/launch-trailer.mp4",
      featured: true,
    },
    {
      id: "bp-onedex-ad",
      category: "Brand & Product Promotion",
      title: "Onedex — High-Conversion Ad",
      subtitle: "Commercial Ad Spot",
      type: "video",
      thumb: "assets/work/thumbs/onedex-ad.webp",
      src: "assets/work/media/onedex-ad.mp4",
      featured: true,
    },
    {
      id: "bp-onedex-promo",
      category: "Brand & Product Promotion",
      title: "Onedex — Product Showcase",
      subtitle: "Brand Promo Reel",
      type: "video",
      thumb: "assets/work/thumbs/onedex-promo.webp",
      src: "assets/work/media/onedex-promo.mp4",
      featured: false,
    },
    {
      id: "bp-empire-tower",
      category: "Brand & Product Promotion",
      title: "Empire Tower — Real Estate Promo",
      subtitle: "Architectural Showcase",
      type: "video",
      thumb: "assets/work/thumbs/empire-tower.webp",
      src: "assets/work/media/empire-tower.mp4",
      featured: true,
    },
    {
      id: "bp-luffy-entrance",
      category: "Brand & Product Promotion",
      title: "Luffy Entrance — Merch Drop",
      subtitle: "Product Teaser",
      type: "video",
      thumb: "assets/work/thumbs/luffy-entrance-promotion.webp",
      src: "assets/work/media/luffy-entrance-promotion.mp4",
      featured: false,
    },
    {
      id: "bp-bubble-zoro",
      category: "Brand & Product Promotion",
      title: "Bubble Zoro — Apparel Promo",
      subtitle: "Product Reel",
      type: "video",
      thumb: "assets/work/thumbs/bubble-zoro.webp",
      src: "assets/work/media/bubble-zoro.mp4",
      featured: false,
    },
    {
      id: "bp-nami-robin",
      category: "Brand & Product Promotion",
      title: "Nami or Robin — Collectibles Promo",
      subtitle: "Square Brand Spot",
      type: "video",
      thumb: "assets/work/thumbs/nami-or-robin.webp",
      src: "assets/work/media/nami-or-robin.mp4",
      featured: false,
    },
    {
      id: "bp-yt-ohmyfood",
      category: "Brand & Product Promotion",
      title: "OhMyFood Customer App — Homemade Food",
      subtitle: "YouTube Commercial",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/sM2A-_Fk6i0/maxresdefault.jpg",
      url: "https://youtu.be/sM2A-_Fk6i0",
      featured: true,
    },

    // 3. YouTube & Long-form Content (5 YouTube links)
    {
      id: "yt-mystery",
      category: "YouTube & Long-form Content",
      title: "A Decades Long Mystery Solved | One Piece 1199",
      subtitle: "YouTube Long-form",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/ohrYh_so1z4/maxresdefault.jpg",
      url: "https://youtu.be/ohrYh_so1z4",
      featured: true,
    },
    {
      id: "yt-college",
      category: "YouTube & Long-form Content",
      title: "BKBIET Pilani — Official College Promo",
      subtitle: "YouTube Film",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/FNLgRHjW20E/maxresdefault.jpg",
      url: "https://youtu.be/FNLgRHjW20E",
      featured: true,
    },
    {
      id: "yt-dwhc",
      category: "YouTube & Long-form Content",
      title: "Life, Faith, and Everything In Between | DWHC",
      subtitle: "YouTube Documentary",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/wiA4dEftjjU/maxresdefault.jpg",
      url: "https://youtu.be/wiA4dEftjjU",
      featured: false,
    },
    {
      id: "yt-luffy1198",
      category: "YouTube & Long-form Content",
      title: "Is This Even Luffy!? | One Piece 1198",
      subtitle: "YouTube Breakdown",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/NtjDDDU3OUY/maxresdefault.jpg",
      url: "https://youtu.be/NtjDDDU3OUY",
      featured: false,
    },
    {
      id: "yt-marineford",
      category: "YouTube & Long-form Content",
      title: "Marineford Was Just a Discord Server Part-2",
      subtitle: "YouTube Comedy Edit",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/xkjCQbgWXbA/maxresdefault.jpg",
      url: "https://youtu.be/xkjCQbgWXbA",
      featured: false,
    },

    // 4. Motion Graphics & Animation (5 items: 2 local clips + 3 YouTube links)
    {
      id: "mg-luffy-card",
      category: "Motion Graphics & Animation",
      title: "Luffy Card Explained — 3D Motion",
      subtitle: "2D/3D Motion Breakdown",
      type: "video",
      thumb: "assets/work/thumbs/luffy-card-explained.webp",
      src: "assets/work/media/luffy-card-explained.mp4",
      featured: true,
    },
    {
      id: "mg-promo-reel",
      category: "Motion Graphics & Animation",
      title: "Promotional Reel 1 — Kinetic GFX",
      subtitle: "Motion Graphics Reel",
      type: "video",
      thumb: "assets/work/thumbs/promotional-reel-1.webp",
      src: "assets/work/media/promotional-reel-1.mp4",
      featured: false,
    },
    {
      id: "mg-yt-delivery",
      category: "Motion Graphics & Animation",
      title: "OhMyFood Delivery App — Animated Ad",
      subtitle: "YouTube Motion Spot",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/UYw0VrTAZwM/maxresdefault.jpg",
      url: "https://youtu.be/UYw0VrTAZwM",
      featured: true,
    },
    {
      id: "mg-yt-chef",
      category: "Motion Graphics & Animation",
      title: "OhMyFood Chef App Trailer",
      subtitle: "YouTube Motion Trailer",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/NMtcZIqWhX0/maxresdefault.jpg",
      url: "https://youtu.be/NMtcZIqWhX0",
      featured: false,
    },
    {
      id: "mg-yt-zoro",
      category: "Motion Graphics & Animation",
      title: "Did Zoro FINALLY Master It!? | One Piece 1194",
      subtitle: "YouTube Animated Edit",
      type: "youtube",
      thumb: "https://i.ytimg.com/vi/xS_GColgINk/maxresdefault.jpg",
      url: "https://youtu.be/xS_GColgINk",
      featured: false,
    },

    // 5. Graphic Design (5 local images)
    {
      id: "gd-presentation",
      category: "Graphic Design",
      title: "Personal Brand Key Visual",
      subtitle: "Editorial Grunge Poster",
      type: "image",
      thumb: "assets/work/thumbs/presentation.webp",
      src: "assets/work/media/presentation.webp",
      featured: false,
    },
    {
      id: "gd-dont-do-that",
      category: "Graphic Design",
      title: "OhMyFood — Don't Do That! Hook",
      subtitle: "Social Carousel Creative",
      type: "image",
      thumb: "assets/work/thumbs/saveclip-app-726814431-18089860895199924-6129695.webp",
      src: "assets/work/media/saveclip-app-726814431-18089860895199924-6129695.webp",
      featured: true,
    },
    {
      id: "gd-big-ben",
      category: "Graphic Design",
      title: "OhMyFood — Time For Something New",
      subtitle: "Launch Teaser Poster",
      type: "image",
      thumb: "assets/work/thumbs/saveclip-app-731677117-18090958343199924-6075553.webp",
      src: "assets/work/media/saveclip-app-731677117-18090958343199924-6075553.webp",
      featured: true,
    },
    {
      id: "gd-one-chef",
      category: "Graphic Design",
      title: "OhMyFood — One Chef. Countless Flavours.",
      subtitle: "Brand Story Creative",
      type: "image",
      thumb: "assets/work/thumbs/saveclip-app-900852769-18111998888199924-2967320.webp",
      src: "assets/work/media/saveclip-app-900852769-18111998888199924-2967320.webp",
      featured: false,
    },
    {
      id: "gd-50-off",
      category: "Graphic Design",
      title: "OhMyFood — 50% Off First Meal",
      subtitle: "Performance Ad Creative",
      type: "image",
      thumb: "assets/work/thumbs/saveclip-app-946694351-18115212404199924-7865570.webp",
      src: "assets/work/media/saveclip-app-946694351-18115212404199924-7865570.webp",
      featured: false,
    },

    // 6. Thumbnail Design (2 local images)
    {
      id: "td-gaban-1189",
      category: "Thumbnail Design",
      title: "Prime Gaban? — One Piece 1189",
      subtitle: "High-CTR YouTube Thumbnail",
      type: "image",
      thumb: "assets/work/thumbs/chapter-thumbnail.webp",
      src: "assets/work/media/chapter-thumbnail.webp",
      featured: true,
    },
    {
      id: "td-rayleigh-1190",
      category: "Thumbnail Design",
      title: "Rayleigh or Gaban? — One Piece 1190",
      subtitle: "High-CTR YouTube Thumbnail",
      type: "image",
      thumb: "assets/work/thumbs/chapter-thumbnail-1.webp",
      src: "assets/work/media/chapter-thumbnail-1.webp",
      featured: true,
    },
  ];

  const CATEGORIES = [
    "All",
    "Social Media Content",
    "Brand & Product Promotion",
    "YouTube & Long-form Content",
    "Motion Graphics & Animation",
    "Graphic Design",
    "Thumbnail Design",
  ];

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const workScrollStage = document.getElementById("work-scroll-stage");
  const workSection = document.getElementById("work");
  const workIntroEl = document.getElementById("work-intro");
  const stackEl = document.getElementById("work-stack");
  const showcaseEl = document.getElementById("work-showcase");
  const gridEl = document.getElementById("work-grid");
  const catListEl = document.getElementById("work-cat-list");
  const countEl = document.getElementById("work-shipped-count");
  const modalEl = document.getElementById("work-modal");
  const modalCatEl = document.getElementById("work-modal-cat");
  const modalTitleEl = document.getElementById("work-modal-title");
  const modalStageEl = document.getElementById("work-modal-stage");
  const modalNoteEl = document.getElementById("work-modal-note");
  const modalCloseBtn = document.getElementById("work-modal-close");
  const modalBackdrop = document.getElementById("work-modal-backdrop");
  const modalPrevBtn = document.getElementById("work-modal-prev");
  const modalNextBtn = document.getElementById("work-modal-next");

  if (!workSection || !stackEl || !showcaseEl || !gridEl || !catListEl) return;

  if (countEl) {
    countEl.textContent = prefersReducedMotion ? String(WORK_ITEMS.length).padStart(3, "0") : "000";
  }

  let mobileRevealed = false;
  const runMobileCounter = () => {
    if (!countEl || prefersReducedMotion) return;
    const startMs = performance.now();
    const durMs = 680;
    const tickCount = (now) => {
      const t = Math.min(1, (now - startMs) / durMs);
      const val = Math.round((1 - Math.pow(1 - t, 3)) * WORK_ITEMS.length);
      countEl.textContent = String(val).padStart(3, "0");
      if (t < 1) requestAnimationFrame(tickCount);
    };
    requestAnimationFrame(tickCount);
  };

  let pinnedCategory = "All";
  let hoverCategory = null;
  let currentModalList = [];
  let currentModalIndex = 0;

  const extractYouTubeId = (url) => {
    if (!url) return "";
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:shorts\/|embed\/|watch\?v=))([A-Za-z0-9_-]{11})/);
    return match ? match[1] : "";
  };

  const openProject = (item, listForNav) => {
    if (!modalEl || !modalStageEl) return;
    currentModalList = listForNav && listForNav.length ? listForNav : WORK_ITEMS;
    currentModalIndex = Math.max(0, currentModalList.findIndex((x) => x.id === item.id));
    renderModalItem(currentModalList[currentModalIndex] || item);
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-modal-open");
    document.body.style.overflow = "hidden";
  };

  const renderModalItem = (item) => {
    if (!item || !modalStageEl) return;
    if (modalCatEl) modalCatEl.textContent = item.category;
    if (modalTitleEl) modalTitleEl.textContent = item.title;

    modalStageEl.innerHTML = "";
    modalStageEl.classList.remove("is-youtube", "is-short");

    if (item.type === "proof") {
      if (modalNoteEl) modalNoteEl.textContent = item.subtitle || "Verified Client Review Screenshot";
      const img = document.createElement("img");
      img.className = "work-modal__img";
      img.src = item.src;
      img.alt = item.title;
      modalStageEl.appendChild(img);
      return;
    }

    if (item.type === "youtube") {
      const videoId = extractYouTubeId(item.url);
      const isShort = Boolean(item.url && item.url.includes("/shorts/"));
      modalStageEl.classList.add("is-youtube");
      if (isShort) modalStageEl.classList.add("is-short");

      if (modalNoteEl) {
        modalNoteEl.innerHTML = "";
        const txt = document.createTextNode(`${item.subtitle} · Playing on site · `);
        const link = document.createElement("a");
        link.className = "work-modal__ext-link";
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Open on YouTube ↗";
        modalNoteEl.appendChild(txt);
        modalNoteEl.appendChild(link);
      }

      if (videoId) {
        const iframe = document.createElement("iframe");
        iframe.className = "work-modal__iframe";
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
        iframe.title = item.title;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        modalStageEl.appendChild(iframe);
      } else {
        const img = document.createElement("img");
        img.className = "work-modal__img";
        img.src = item.thumb;
        img.alt = item.title;
        modalStageEl.appendChild(img);
      }
      return;
    }

    if (modalNoteEl) {
      modalNoteEl.textContent =
        item.type === "video" ? "Local preview (trimmed to first 20s for web)" : item.subtitle;
    }

    if (item.type === "video") {
      const video = document.createElement("video");
      video.className = "work-modal__video";
      video.src = item.src;
      video.poster = item.thumb;
      video.preload = "auto";
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      modalStageEl.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.className = "work-modal__img";
      img.src = item.src;
      img.alt = item.title;
      modalStageEl.appendChild(img);
    }
  };

  const closeModal = () => {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-modal-open");
    if (modalStageEl) modalStageEl.innerHTML = "";
    document.body.style.overflow = "";
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  if (modalPrevBtn) {
    modalPrevBtn.addEventListener("click", () => {
      if (!currentModalList.length) return;
      currentModalIndex = (currentModalIndex - 1 + currentModalList.length) % currentModalList.length;
      renderModalItem(currentModalList[currentModalIndex]);
    });
  }
  if (modalNextBtn) {
    modalNextBtn.addEventListener("click", () => {
      if (!currentModalList.length) return;
      currentModalIndex = (currentModalIndex + 1) % currentModalList.length;
      renderModalItem(currentModalList[currentModalIndex]);
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalEl && modalEl.classList.contains("is-open")) {
      closeModal();
    }
  });

  // 1. Build 3D Stack Cards (use div[role=button] so Chromium preserves 3D children; outer element stays stationary at target!)
  const stackItems = WORK_ITEMS.filter((item) => item.featured);
  const stackCardEls = [];
  stackItems.forEach((item, idx) => {
    const card = document.createElement("div");
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.className = "stack-card";
    card.style.zIndex = String(stackItems.length - idx);
    card.setAttribute("aria-label", `${item.title} (${item.category})`);

    const fb = item.type === "youtube" ? item.thumb.replace("maxresdefault.jpg", "hqdefault.jpg") : "";
    card.innerHTML = `
      <span class="stack-card__inner">
        <img class="stack-card__img" src="${item.thumb}" ${fb ? `data-fallback="${fb}" onerror="this.onerror=null;this.src=this.dataset.fallback;"` : ""} alt="${item.title}" loading="${idx < 5 ? "eager" : "lazy"}" decoding="async" />
        <span class="stack-card__overlay">
          <span class="stack-card__cat">${item.category}</span>
          <span class="stack-card__title">${item.title}</span>
        </span>
      </span>
    `;
    card.addEventListener("pointerenter", () => card.classList.add("is-popped"));
    card.addEventListener("pointerleave", () => card.classList.remove("is-popped"));
    card.addEventListener("click", () => openProject(item, stackItems));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProject(item, stackItems);
      }
    });
    stackEl.appendChild(card);
    stackCardEls.push(card);
  });

  // 2. Render Pulled-Out Category Showcase Grid
  const renderShowcase = (category) => {
    if (!category || category === "All") {
      stackEl.classList.remove("is-dimmed");
      showcaseEl.classList.remove("is-visible");
      gridEl.innerHTML = "";
      return;
    }

    const matching = WORK_ITEMS.filter((item) => item.category === category);
    stackEl.classList.add("is-dimmed");
    showcaseEl.classList.add("is-visible");
    gridEl.innerHTML = "";

    matching.forEach((item, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "showcase-card";
      card.style.setProperty("--card-i", String(i));
      const badgeClass =
        item.type === "youtube" ? "showcase-card__badge showcase-card__badge--yt" : "showcase-card__badge";
      const badgeText =
        item.type === "youtube" ? "YouTube ▶" : item.type === "video" ? "Clip ▶" : "Design ↗";

      const fb = item.type === "youtube" ? item.thumb.replace("maxresdefault.jpg", "hqdefault.jpg") : "";
      card.innerHTML = `
        <span class="showcase-card__inner">
          <span class="showcase-card__media">
            <img class="showcase-card__img" src="${item.thumb}" ${fb ? `data-fallback="${fb}" onerror="this.onerror=null;this.src=this.dataset.fallback;"` : ""} alt="${item.title}" loading="lazy" decoding="async" />
            <span class="${badgeClass}">${badgeText}</span>
          </span>
          <span class="showcase-card__body">
            <span class="showcase-card__title">${item.title}</span>
            <span class="showcase-card__sub">${item.subtitle}</span>
          </span>
        </span>
      `;
      card.addEventListener("click", () => openProject(item, matching));
      gridEl.appendChild(card);
    });
  };

  // 3. Build Right-Side Category Filter List with Superscript Counts
  const catButtons = [];
  const syncCategoryButtons = (activeCat) => {
    catButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.category === activeCat);
    });
  };

  CATEGORIES.forEach((cat) => {
    const count = cat === "All" ? WORK_ITEMS.length : WORK_ITEMS.filter((w) => w.category === cat).length;
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "work__cat-btn" + (cat === "All" ? " is-active" : "");
    btn.dataset.category = cat;
    btn.innerHTML = `<span>${cat}</span><sup>${count}</sup>`;

    btn.addEventListener("mouseenter", () => {
      hoverCategory = cat;
      syncCategoryButtons(cat);
      renderShowcase(cat);
    });

    btn.addEventListener("click", () => {
      pinnedCategory = cat;
      hoverCategory = null;
      syncCategoryButtons(cat);
      renderShowcase(cat);
    });

    li.appendChild(btn);
    catListEl.appendChild(li);
    catButtons.push(btn);
  });

  const stageContainer = workSection.querySelector(".work__container");
  if (stageContainer) {
    stageContainer.addEventListener("mouseleave", () => {
      if (hoverCategory !== null) {
        hoverCategory = null;
        syncCategoryButtons(pinnedCategory);
        renderShowcase(pinnedCategory);
      }
    });
  }

  // 4. Curved 3D Ribbon Sweep -> Diagonal Card Stack Choreography (matching ref_for_3rd_page.mp4 00:00-00:07!)
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const lerp = (a, b, t) => a + (b - a) * t;

  let targetWP = 0;
  let smoothWP = prefersReducedMotion ? 1 : 0;
  let lastAppliedWP = -1;

  const computeWorkScroll = () => {
    if (!workScrollStage || prefersReducedMotion || window.innerWidth <= 1024) {
      targetWP = 1;
      return;
    }
    const rect = workScrollStage.getBoundingClientRect();
    const vh = window.innerHeight || 810;
    const totalTrack = Math.max(1, workScrollStage.offsetHeight - vh + vh * 0.72);
    const scrolled = vh * 0.72 - rect.top;
    targetWP = clamp01(scrolled / totalTrack);
  };

  const applyRibbonAndStack = (p, force = false) => {
    if (!force && Math.abs(p - lastAppliedWP) < 0.0004) return;
    lastAppliedWP = p;

    const N = stackCardEls.length;
    if (!N) return;

    const vw = window.innerWidth || 1440;
    const vh = window.innerHeight || 810;
    const isMobile = vw <= 680;
    const stepX = isMobile ? Math.min(15, vw * 0.036) : vw * 0.0205;
    const stepY = isMobile ? 9 : vh * 0.0235;

    const settleT = easeInOutCubic(clamp01(p / 0.82));
    const catIn = easeOutCubic(clamp01((p - 0.56) / 0.3));
    workSection.style.setProperty("--work-cat-opacity", catIn.toFixed(3));
    workSection.style.setProperty("--work-cat-y", `${(24 * (1 - catIn)).toFixed(1)}px`);

    // Reference-video kinetic intro headline: visible during ribbon sweep, sweeps blurred away as stack settles
    const introIn = easeOutCubic(clamp01(p / 0.14 + 0.35));
    const introOut = easeInOutCubic(clamp01((p - 0.38) / 0.28));
    const introOpacity = Math.max(0, introIn * (1 - introOut));
    const introShiftX = -110 * introOut;
    const introShiftY = (1 - introIn) * 26 - introOut * 28;
    const introBlur = introOut * 14;
    const introScale = 1 - introOut * 0.06;
    workSection.style.setProperty("--work-intro-opacity", introOpacity.toFixed(3));
    workSection.style.setProperty("--work-intro-x", `${introShiftX.toFixed(1)}px`);
    workSection.style.setProperty("--work-intro-y", `${introShiftY.toFixed(1)}px`);
    workSection.style.setProperty("--work-intro-blur", `${introBlur.toFixed(1)}px`);
    workSection.style.setProperty("--work-intro-scale", introScale.toFixed(3));
    if (workIntroEl) {
      workIntroEl.classList.toggle("is-active", p > 0.02 && introOut < 0.95);
    }

    // Staggered line-by-line statement reveal & ticking project counter matching reference video
    const isCompactViewport = vw <= 1024;
    if (!isCompactViewport) {
      const revealOn = p >= 0.48 || prefersReducedMotion;
      workSection.classList.toggle("is-revealed", revealOn);
      if (countEl) {
        const countT = revealOn
          ? prefersReducedMotion
            ? 1
            : easeOutCubic(clamp01((p - 0.46) / 0.36))
          : 0;
        const num = Math.round(countT * WORK_ITEMS.length);
        countEl.textContent = String(num).padStart(3, "0");
      }
    } else if (prefersReducedMotion) {
      workSection.classList.add("is-revealed");
    }

    stackCardEls.forEach((card, idx) => {
      const spread = idx - (N - 1) / 2;

      // Final settled 3D diagonal stack position (centered cleanly on mobile, right-offset on desktop)
      const centerShiftX = isCompactViewport ? 0 : Math.min(76, vw * 0.044);
      const endX = spread * stepX + centerShiftX;
      const endY = -spread * stepY;
      const endZ = 24 + (N - 1 - idx) * 5;
      const endRY = isMobile ? -28 : -34;
      const endRX = 7;
      const endRZ = isMobile ? 0 : -2;
      const endScale = 1;

      if (settleT >= 0.999) {
        card.style.opacity = "";
        card.style.transform = `translate3d(calc(-50% + ${endX.toFixed(1)}px), calc(-50% + ${endY.toFixed(1)}px), ${endZ.toFixed(1)}px) rotateY(${endRY}deg) rotateX(${endRX}deg) rotateZ(${endRZ}deg) scale(${endScale})`;
        return;
      }

      const u = idx / Math.max(1, N - 1);
      const sweepPhase = p * 1.45 - u * 0.55;
      const arcAngle = (u - 0.5) * 1.75 + (1 - settleT) * 1.15 - sweepPhase * 0.6;
      const arcRadiusX = vw * 0.34;
      const arcRadiusY = vh * 0.31;

      const ribX = Math.sin(arcAngle) * arcRadiusX - (1 - settleT) * vw * 0.16;
      const ribY = -Math.cos(arcAngle) * arcRadiusY * 0.72 + vh * 0.12 + (1 - settleT) * vh * 0.18;
      const ribZ = Math.cos(arcAngle) * 130 + 65;
      const ribRY = Math.sin(arcAngle) * -28;
      const ribRZ = Math.sin(arcAngle) * 12;
      const ribScale = 1.06 + Math.max(0, Math.cos(arcAngle)) * 0.18;

      const x = lerp(ribX, endX, settleT);
      const y = lerp(ribY, endY, settleT);
      const z = lerp(ribZ, endZ, settleT);
      const rY = lerp(ribRY, endRY, settleT);
      const rX = lerp(2, endRX, settleT);
      const rZ = lerp(ribRZ, endRZ, settleT);
      const sc = lerp(ribScale, endScale, settleT);

      const alpha = clamp01(p * 3.5 + (1 - u) * 0.35);
      card.style.opacity = alpha.toFixed(3);
      card.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rY.toFixed(1)}deg) rotateX(${rX.toFixed(1)}deg) rotateZ(${rZ.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
    });
  };

  computeWorkScroll();
  applyRibbonAndStack(prefersReducedMotion || window.innerWidth <= 1024 ? 1 : 0, true);

  if (!prefersReducedMotion && typeof IntersectionObserver !== "undefined") {
    const mobileObserver = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth <= 1024 && entries.some((entry) => entry.isIntersecting)) {
          if (!mobileRevealed) {
            mobileRevealed = true;
            workSection.classList.add("is-revealed");
            runMobileCounter();
          }
          mobileObserver.disconnect();
        }
      },
      { threshold: 0.06 }
    );
    mobileObserver.observe(workSection);
  } else if (window.innerWidth <= 1024) {
    workSection.classList.add("is-revealed");
  }

  window.openPortfolioProofs = (proofList, startIdx = 0) => {
    if (!modalEl || !modalStageEl || !Array.isArray(proofList) || !proofList.length) return;
    currentModalList = proofList;
    currentModalIndex = Math.max(0, Math.min(proofList.length - 1, startIdx));
    renderModalItem(currentModalList[currentModalIndex]);
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-modal-open");
    document.body.style.overflow = "hidden";
  };

  window.navigateToPortfolioCategory = (categoryName) => {
    const validCat = CATEGORIES.includes(categoryName) ? categoryName : "All";
    pinnedCategory = validCat;
    hoverCategory = null;
    syncCategoryButtons(validCat);
    renderShowcase(validCat);

    const vh = window.innerHeight || 810;
    let topY;
    if (workScrollStage && window.innerWidth > 1024) {
      topY = Math.max(0, workScrollStage.offsetTop + workScrollStage.offsetHeight - vh);
    } else {
      const targetEl = workScrollStage || workSection;
      topY = Math.max(0, Math.round(targetEl.getBoundingClientRect().top + window.scrollY));
    }

    window.scrollTo({ top: topY, behavior: "smooth" });
  };

  if (!prefersReducedMotion) {
    let workTickRaf = null;
    const scheduleWorkTick = () => {
      if (workTickRaf !== null) return;
      const stepWork = () => {
        workTickRaf = null;
        if (!document.body.classList.contains("is-modal-open")) {
          if (window.innerWidth <= 1024) {
            smoothWP = 1;
            applyRibbonAndStack(smoothWP);
            return;
          }
          smoothWP += (targetWP - smoothWP) * 0.09;
          applyRibbonAndStack(smoothWP);
          if (Math.abs(targetWP - smoothWP) > 0.0008) {
            workTickRaf = requestAnimationFrame(stepWork);
          }
        }
      };
      workTickRaf = requestAnimationFrame(stepWork);
    };

    window.addEventListener(
      "scroll",
      () => {
        computeWorkScroll();
        if (window.innerWidth > 1024) scheduleWorkTick();
      },
      { passive: true }
    );
    window.addEventListener(
      "resize",
      () => {
        computeWorkScroll();
        applyRibbonAndStack(window.innerWidth <= 1024 ? 1 : smoothWP, true);
      },
      { passive: true }
    );
  }
})();
