(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stage = document.getElementById("portfolio-stage");
  const hero = document.getElementById("hero");
  const heroSocials = hero ? hero.querySelector(".hero__socials") : null;
  const heroRoleDock = document.getElementById("hero-role-dock");
  const heroRoleBtns = heroRoleDock ? Array.from(heroRoleDock.querySelectorAll("[data-role-idx]")) : [];
  const canvas = document.getElementById("hero-bg-canvas");
  const arsenalCanvas = document.getElementById("arsenal-bg-canvas");
  const heroPortraitWrap = document.getElementById("hero-portrait-wrap");
  const heroPortraitInner = document.getElementById("hero-portrait-inner");
  const heroLooks = heroPortraitInner ? heroPortraitInner.querySelectorAll(".hero__portrait-look") : [];
  const arsenal = document.getElementById("arsenal");
  const arsenalStage = document.getElementById("arsenal-stage");
  const arsenalHeadRig = document.getElementById("arsenal-head-rig");
  const arsenalHotspot = document.getElementById("arsenal-hotspot");
  const arsenalTapPrompt = document.getElementById("arsenal-tap-prompt");
  const arsenalSkillCount = document.getElementById("arsenal-skill-count");
  const headCablesGroup = document.getElementById("arsenal-head-cables");
  const skillWiresGroup = document.getElementById("arsenal-skill-wires");
  const mobileWiresSvg = document.getElementById("arsenal-mobile-wires");
  const skillNodes = document.querySelectorAll(".skill-node");

  if (!hero) return;

  const layers = hero.querySelectorAll("[data-parallax]");
  let targetX = 0;
  let targetY = 0;
  let smoothX = 0;
  let smoothY = 0;
  let pointerActive = false;

  // Scroll transition state
  let targetScrollP = 0;
  let smoothScrollP = 0;
  let morphTarget = { scale: 1.043, dx: 0, dy: 0 };
  let shockwave = 0;

  // Hero expressive profession look-loop state
  let activeLookIndex = 0;
  let lookTimer = null;
  let leavingTimer = null;
  let lookPausedByScroll = false;

  // Cartoon / comic-ink cel-shaded cable builder + spring physics
  const SVG_NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs = {}) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    return node;
  };

  // Builds a crisp flat cel-shaded vintage comic cable (bold ink outline + flat vibrant body + sharp shadow + specular ribbon, zero body ticks)
  const makeCartoonCable = (parent, width, palette) => {
    const ink = el("path", { class: "cable-ink", "stroke-width": width + 8.2 });
    const body = el("path", { class: "cable-body", stroke: palette.body, "stroke-width": width });
    const shade = el("path", {
      class: "cable-shade",
      stroke: palette.shade,
      "stroke-width": Math.max(2.6, width * 0.42),
      transform: `translate(0, ${(width * 0.27).toFixed(1)})`,
    });
    const hi = el("path", {
      class: "cable-highlight",
      stroke: palette.hi,
      "stroke-width": Math.max(1.7, width * 0.2),
      transform: `translate(0, ${(-width * 0.26).toFixed(1)})`,
    });
    parent.append(ink, body, shade, hi);
    return [ink, body, shade, hi];
  };

  // Chunky cartoon coupling sleeve / bolted clamp
  const makeCoupler = (parent, w, h, hasDome = false, col = "#80878f") => {
    const g = el("g");
    g.append(
      el("rect", {
        x: -w / 2,
        y: -h / 2,
        width: w,
        height: h,
        rx: 3.5,
        fill: col,
        stroke: "#070606",
        "stroke-width": 3.8,
      }),
      el("rect", {
        x: -w / 2 + 2.5,
        y: -h / 2 + 2.5,
        width: w - 5,
        height: h * 0.34,
        rx: 1.5,
        fill: "#e8edf2",
      }),
      el("rect", {
        x: -w / 2 + 2.5,
        y: h * 0.14,
        width: w - 5,
        height: h * 0.28,
        rx: 1,
        fill: "#4a5057",
      })
    );
    if (hasDome) {
      g.append(
        el("circle", {
          cx: 0,
          cy: -h / 2 - 2.5,
          r: 6,
          fill: "#ff9d1c",
          stroke: "#070606",
          "stroke-width": 2.8,
        }),
        el("circle", { cx: -1.6, cy: -h / 2 - 4, r: 1.9, fill: "#fff0b3" })
      );
    }
    parent.appendChild(g);
    return g;
  };

  // Vibrant comic-book cel-shaded palette inspired by reference illustration & portfolio accent colors
  const PAL = {
    orange: { body: "#ff480a", shade: "#9e1c00", hi: "#ffb885" },
    amber: { body: "#ffaa1c", shade: "#ad5300", hi: "#ffe49e" },
    steel: { body: "#a6adb6", shade: "#555c65", hi: "#f0f4f8" },
    teal: { body: "#14b898", shade: "#096654", hi: "#82f2dc" },
    coral: { body: "#eb424a", shade: "#8c131d", hi: "#ffa1a6" },
    cobalt: { body: "#2f84eb", shade: "#134287", hi: "#94c9ff" },
    dark: { body: "#454143", shade: "#181617", hi: "#8e868a" },
    copper: { body: "#d96e30", shade: "#78310b", hi: "#f7bc94" },
  };

  // Head suspension harness: smooth cel-shaded comic pipes tucked inside open skull cavity
  const HEAD_CABLE_SPECS = [
    { x0: 592, y0: 322, cx1: 566, cy1: 282, cx2: 578, cy2: 238, x1: 598, y1: 202, w: 13, pal: PAL.steel, sleeveT: 0.45, phase: 0.2 },
    { x0: 618, y0: 325, cx1: 636, cy1: 286, cx2: 604, cy2: 236, x1: 624, y1: 199, w: 12, pal: PAL.orange, sleeveT: 0.25, phase: 1.0 },
    { x0: 648, y0: 326, cx1: 626, cy1: 288, cx2: 664, cy2: 240, x1: 652, y1: 197, w: 10.5, pal: PAL.amber, sleeveT: 0.72, phase: 1.9 },
    { x0: 678, y0: 235, cx1: 670, cy1: 215, cx2: 690, cy2: 210, x1: 684, y1: 196, w: 7, pal: PAL.teal, sleeveT: null, phase: 2.6 },
    { x0: 748, y0: 235, cx1: 758, cy1: 214, cx2: 734, cy2: 208, x1: 744, y1: 196, w: 7, pal: PAL.steel, sleeveT: null, phase: 3.1 },
    { x0: 778, y0: 326, cx1: 804, cy1: 286, cx2: 764, cy2: 238, x1: 776, y1: 197, w: 11.5, pal: PAL.orange, sleeveT: 0.65, phase: 3.8 },
    { x0: 810, y0: 325, cx1: 790, cy1: 282, cx2: 826, cy2: 234, x1: 806, y1: 199, w: 13, pal: PAL.steel, sleeveT: 0.35, phase: 4.6 },
    { x0: 834, y0: 322, cx1: 858, cy1: 280, cx2: 848, cy2: 236, x1: 828, y1: 202, w: 10.5, pal: PAL.amber, sleeveT: 0.55, phase: 5.2 },
    // Thin loose wire looping across bottom cavity
    { x0: 606, y0: 318, cx1: 644, cy1: 342, cx2: 786, cy2: 342, x1: 824, y1: 318, w: 5.5, pal: PAL.cobalt, sleeveT: null, phase: 1.4, staticEnd: true },
  ];

  // 6 skill cable bundles: smooth cel-shaded comic tubes + intertwined secondary pipes + loose wire + couplers
  const SKILL_WIRE_SPECS = [
    {
      id: "1",
      main: { x0: 660, y0: 248, c1x: 560, c1y: 222, c2x: 440, c2y: 306, x1: 310, y1: 332, w: 15, pal: PAL.steel, couplerT: 0.44, dome: false },
      sec: { x0: 660, y0: 264, c1x: 545, c1y: 282, c2x: 425, c2y: 266, x1: 310, y1: 326, w: 10, pal: PAL.orange },
      loose: { x0: 662, y0: 274, c1x: 560, c1y: 338, c2x: 425, c2y: 356, x1: 318, y1: 340, w: 5, pal: PAL.amber },
      phase: 0.0,
    },
    {
      id: "4",
      main: { x0: 660, y0: 262, c1x: 515, c1y: 274, c2x: 345, c2y: 445, x1: 130, y1: 498, w: 15, pal: PAL.amber, couplerT: 0.56, dome: true },
      sec: { x0: 662, y0: 276, c1x: 495, c1y: 342, c2x: 315, c2y: 410, x1: 130, y1: 492, w: 11, pal: PAL.coral },
      loose: { x0: 666, y0: 286, c1x: 520, c1y: 415, c2x: 315, c2y: 528, x1: 142, y1: 506, w: 5, pal: PAL.cobalt },
      phase: 1.1,
    },
    {
      id: "6",
      main: { x0: 668, y0: 282, c1x: 555, c1y: 348, c2x: 472, c2y: 586, x1: 310, y1: 640, w: 15, pal: PAL.teal, couplerT: 0.5, dome: false },
      sec: { x0: 678, y0: 288, c1x: 580, c1y: 420, c2x: 410, c2y: 530, x1: 310, y1: 632, w: 10, pal: PAL.coral },
      loose: { x0: 686, y0: 292, c1x: 615, c1y: 485, c2x: 455, c2y: 665, x1: 320, y1: 648, w: 5, pal: PAL.steel },
      phase: 2.3,
    },
    {
      id: "2",
      main: { x0: 770, y0: 248, c1x: 878, c1y: 175, c2x: 1020, c2y: 154, x1: 1174, y1: 194, w: 15, pal: PAL.orange, couplerT: 0.46, dome: false },
      sec: { x0: 770, y0: 262, c1x: 890, c1y: 230, c2x: 1015, c2y: 138, x1: 1174, y1: 188, w: 10, pal: PAL.steel },
      loose: { x0: 768, y0: 270, c1x: 880, c1y: 268, c2x: 1035, c2y: 236, x1: 1166, y1: 202, w: 5, pal: PAL.teal },
      phase: 0.7,
    },
    {
      id: "3",
      main: { x0: 770, y0: 262, c1x: 925, c1y: 268, c2x: 1085, c2y: 378, x1: 1267, y1: 417, w: 15, pal: PAL.steel, couplerT: 0.52, dome: true },
      sec: { x0: 768, y0: 274, c1x: 915, c1y: 325, c2x: 1105, c2y: 332, x1: 1267, y1: 411, w: 11, pal: PAL.cobalt },
      loose: { x0: 764, y0: 282, c1x: 925, c1y: 392, c2x: 1095, c2y: 452, x1: 1254, y1: 425, w: 5, pal: PAL.amber },
      phase: 1.9,
    },
    {
      id: "5",
      main: { x0: 758, y0: 282, c1x: 895, c1y: 356, c2x: 970, c2y: 576, x1: 1116, y1: 628, w: 15, pal: PAL.orange, couplerT: 0.48, dome: false },
      sec: { x0: 750, y0: 288, c1x: 855, c1y: 415, c2x: 1018, c2y: 525, x1: 1116, y1: 620, w: 10, pal: PAL.steel },
      loose: { x0: 742, y0: 292, c1x: 820, c1y: 482, c2x: 965, c2y: 654, x1: 1104, y1: 636, w: 5, pal: PAL.copper },
      phase: 3.0,
    },
  ];

  // Cubic Bezier evaluator & tangent angle helper for accurate mid-cable couplers
  const cubicPoint = (p0, p1, p2, p3, t) => {
    const mt = 1 - t;
    const x = mt ** 3 * p0.x + 3 * mt ** 2 * t * p1.x + 3 * mt * t ** 2 * p2.x + t ** 3 * p3.x;
    const y = mt ** 3 * p0.y + 3 * mt ** 2 * t * p1.y + 3 * mt * t ** 2 * p2.y + t ** 3 * p3.y;
    const dx = 3 * mt ** 2 * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t ** 2 * (p3.x - p2.x);
    const dy = 3 * mt ** 2 * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t ** 2 * (p3.y - p2.y);
    return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
  };

  const headCableRuntime = [];
  const skillWireRuntime = [];
  const mobileWireRuntime = [];
  let wireGroups = [];
  let mobileWireGeom = [];

  const arsenalWiresSvg = document.getElementById("arsenal-wires");

  if (headCablesGroup) {
    HEAD_CABLE_SPECS.forEach((s) => {
      const paths = makeCartoonCable(headCablesGroup, s.w, s.pal);
      let sleeve = null;
      if (s.sleeveT !== null) {
        sleeve = makeCoupler(headCablesGroup, s.w + 8, 12, false, "#6d747d");
      }
      if (!s.staticEnd) {
        makeCoupler(headCablesGroup, s.w + 7, 10, false, "#4d5359").setAttribute("transform", `translate(${s.x0}, ${s.y0 - 2})`);
        makeCoupler(headCablesGroup, s.w + 7, 10, false, "#4d5359").setAttribute("transform", `translate(${s.x1}, ${s.y1 + 2})`);
      }
      headCableRuntime.push({ spec: s, paths, sleeve, springY: 0, springV: 0 });
    });
  }

  if (skillWiresGroup) {
    SKILL_WIRE_SPECS.forEach((s) => {
      const g = el("g", { class: "arsenal__wire-group", "data-wire": s.id });
      const loose = makeCartoonCable(g, s.loose.w, s.loose.pal);
      const sec = makeCartoonCable(g, s.sec.w, s.sec.pal);
      const main = makeCartoonCable(g, s.main.w, s.main.pal);

      // Socket collars at the mechanical junction box
      const sockAngle = (Math.atan2(s.main.c1y - s.main.y0, s.main.c1x - s.main.x0) * 180) / Math.PI;
      makeCoupler(g, 16, s.main.w + 10, false, "#5a6066").setAttribute(
        "transform",
        `translate(${s.main.x0}, ${s.main.y0}) rotate(${sockAngle.toFixed(1)})`
      );
      // Mid-span mechanical coupling / bolted valve clamp
      const midCoupler = makeCoupler(g, 26, s.main.w + 11, s.main.dome, "#757c85");

      skillWiresGroup.appendChild(g);
      skillWireRuntime.push({
        spec: s,
        group: g,
        main,
        sec,
        loose,
        midCoupler,
        springY: 0,
        springV: 0,
      });
    });
  }

  if (mobileWiresSvg) {
    // 6 crisp cartoon mobile wires radiating from the head junction box to the 2x3 skill grid below
    const MOBILE_WIRE_ORDER = ["1", "4", "6", "2", "3", "5"];
    MOBILE_WIRE_ORDER.forEach((id, i) => {
      const spec = SKILL_WIRE_SPECS.find((w) => w.id === id) || SKILL_WIRE_SPECS[i];
      const g = el("g", { class: "arsenal__wire-group", "data-wire": id });
      const ink = el("path", { class: "cable-ink", "stroke-width": 11 });
      const body = el("path", { class: "cable-body", stroke: spec.main.pal.body, "stroke-width": 6.5 });
      const shade = el("path", { class: "cable-shade", stroke: spec.main.pal.shade, "stroke-width": 2.6, transform: "translate(0, 1.8)" });
      const hi = el("path", { class: "cable-highlight", stroke: spec.main.pal.hi, "stroke-width": 1.4, transform: "translate(0, -1.8)" });
      const sec = el("path", { class: "cable-body", stroke: spec.sec.pal.body, "stroke-width": 2.8, opacity: 0.9 });
      g.append(ink, body, shade, hi, sec);
      mobileWiresSvg.appendChild(g);
      mobileWireRuntime.push({ id, spec, group: g, paths: [ink, body, shade, hi], sec, springY: 0, springV: 0 });
    });
  }

  wireGroups = Array.from(document.querySelectorAll(".arsenal__wire-group"));

  const measureMobileWires = () => {
    if (!mobileWiresSvg || !arsenalStage || !arsenalWiresSvg || window.innerWidth > 760) return;
    const sRect = arsenalStage.getBoundingClientRect();
    if (!sRect.width || !sRect.height) return;
    mobileWiresSvg.setAttribute("viewBox", `0 0 ${Math.round(sRect.width)} ${Math.round(sRect.height)}`);

    const wRect = arsenalWiresSvg.getBoundingClientRect();
    const jx = wRect.width ? wRect.left - sRect.left + wRect.width * (715 / 1440) : sRect.width * 0.5;
    const jy = wRect.height ? wRect.top - sRect.top + wRect.height * (262 / 810) : 230;

    mobileWireGeom = mobileWireRuntime.map((mw) => {
      const node = document.querySelector(`.skill-node[data-skill="${mw.id}"]`);
      const nRect = node ? node.getBoundingClientRect() : null;
      const isLeft = mw.id === "1" || mw.id === "4" || mw.id === "6";
      const rowIdx = mw.id === "1" || mw.id === "2" ? 0 : mw.id === "4" || mw.id === "3" ? 1 : 2;
      const tx = nRect ? nRect.left - sRect.left + (isLeft ? 10 : nRect.width - 10) : (isLeft ? 28 : sRect.width - 28);
      const ty = nRect ? nRect.top - sRect.top + nRect.height * 0.5 : 580 + rowIdx * 90;
      const sideOffset = isLeft ? -(14 + rowIdx * 9) : 14 + rowIdx * 9;
      const edgeX = isLeft ? 14 + rowIdx * 10 : sRect.width - (14 + rowIdx * 10);
      return {
        x0: jx + (isLeft ? -20 : 20),
        y0: jy + (rowIdx - 1) * 5,
        c1x: jx + (isLeft ? -105 : 105) + sideOffset,
        c1y: jy - 6 + rowIdx * 18,
        c2x: edgeX,
        c2y: jy + 150 + rowIdx * 55,
        x1: tx,
        y1: ty,
        isLeft,
      };
    });
  };

  const triggerAllCableBounce = (strength = 1) => {
    headCableRuntime.forEach((c, i) => {
      c.springV += (i % 2 === 0 ? 1 : -1) * 320 * strength;
    });
    skillWireRuntime.forEach((w, i) => {
      w.springV += (i % 2 === 0 ? -1 : 1) * 440 * strength;
    });
    mobileWireRuntime.forEach((m, i) => {
      m.springV += (i % 2 === 0 ? -1 : 1) * 360 * strength;
    });
  };

  const pluckSkillCable = (skillId) => {
    const item = skillWireRuntime.find((w) => w.spec.id === skillId);
    if (item) {
      item.springV -= 520;
    }
    const mItem = mobileWireRuntime.find((m) => m.id === skillId);
    if (mItem) {
      mItem.springV -= 420;
    }
  };

  const renderCablesAt = (t, dt, isStatic = false) => {
    const stiffness = 145;
    const damping = 6.2;
    const isMobileView = window.innerWidth <= 760;
    const stepSpring = (item) => {
      if (isStatic) return;
      const accel = -stiffness * item.springY - damping * item.springV;
      item.springV += accel * dt;
      item.springY += item.springV * dt;
    };

    headCableRuntime.forEach((c) => {
      stepSpring(c);
      const s = c.spec;
      const sway = isStatic ? 0 : Math.sin(t * 2.5 + s.phase) * 7.5 + c.springY * 0.16;
      const yLift = isStatic || s.staticEnd ? 0 : Math.sin(t * 1.8) * 4.5;
      const p0 = { x: s.x0, y: s.y0 };
      const p1 = { x: s.cx1 + sway, y: s.cy1 };
      const p2 = { x: s.cx2 - sway * 0.7, y: s.cy2 + yLift * 0.6 };
      const p3 = { x: s.x1, y: s.y1 + yLift };
      const d = `M${p0.x} ${p0.y} C${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`;
      c.paths.forEach((p) => p.setAttribute("d", d));
      if (c.sleeve) {
        const pt = cubicPoint(p0, p1, p2, p3, s.sleeveT);
        c.sleeve.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${(pt.angle - 90).toFixed(1)})`);
      }
    });

    if (isMobileView && mobileWireRuntime.length) {
      if (!mobileWireGeom.length) measureMobileWires();
      mobileWireRuntime.forEach((m, idx) => {
        stepSpring(m);
        const g = mobileWireGeom[idx];
        if (!g) return;
        const b = isStatic ? 0 : Math.sin(t * 2.3 + m.spec.phase) * 7 + m.springY * 0.08;
        const sx = isStatic ? 0 : Math.cos(t * 1.8 + m.spec.phase) * 5;
        const dMain = `M${g.x0.toFixed(1)} ${g.y0.toFixed(1)} C${(g.c1x + sx).toFixed(1)} ${(g.c1y + b).toFixed(1)}, ${(g.c2x - sx).toFixed(1)} ${(g.c2y + b * 0.7).toFixed(1)}, ${g.x1.toFixed(1)} ${g.y1.toFixed(1)}`;
        m.paths.forEach((p) => p.setAttribute("d", dMain));
        const dSec = `M${g.x0.toFixed(1)} ${(g.y0 + 3).toFixed(1)} C${(g.c1x - sx * 0.9).toFixed(1)} ${(g.c1y + 12 + b * 1.2).toFixed(1)}, ${(g.c2x + sx).toFixed(1)} ${(g.c2y - 6 + b).toFixed(1)}, ${g.x1.toFixed(1)} ${(g.y1 + 2).toFixed(1)}`;
        m.sec.setAttribute("d", dSec);
      });
      return;
    }

    skillWireRuntime.forEach((w) => {
      stepSpring(w);
      const s = w.spec;
      const b = isStatic ? 0 : Math.sin(t * 2.3 + s.phase) * 9.5 + w.springY;
      const sx = isStatic ? 0 : Math.cos(t * 1.7 + s.phase) * 5;

      const m = s.main;
      const mp0 = { x: m.x0, y: m.y0 };
      const mp1 = { x: m.c1x + sx, y: m.c1y + b * 0.78 };
      const mp2 = { x: m.c2x - sx, y: m.c2y + b };
      const mp3 = { x: m.x1, y: m.y1 };
      const dMain = `M${mp0.x} ${mp0.y} C${mp1.x} ${mp1.y}, ${mp2.x} ${mp2.y}, ${mp3.x} ${mp3.y}`;
      w.main.forEach((p) => p.setAttribute("d", dMain));

      const pt = cubicPoint(mp0, mp1, mp2, mp3, m.couplerT);
      w.midCoupler.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${pt.angle.toFixed(1)})`);

      const sc = s.sec;
      const dSec = `M${sc.x0} ${sc.y0} C${sc.c1x - sx * 0.8} ${sc.c1y + b * 1.12}, ${sc.c2x + sx} ${sc.c2y + b * 0.86}, ${sc.x1} ${sc.y1}`;
      w.sec.forEach((p) => p.setAttribute("d", dSec));

      const lo = s.loose;
      const lb = isStatic ? 0 : Math.sin(t * 2.9 + s.phase + 0.9) * 12 + w.springY * 1.3;
      const dLoose = `M${lo.x0} ${lo.y0} C${lo.c1x} ${lo.c1y + lb * 0.9}, ${lo.c2x} ${lo.c2y + lb}, ${lo.x1} ${lo.y1}`;
      w.loose.forEach((p) => p.setAttribute("d", dLoose));
    });
  };

  renderCablesAt(0, 0, true);

  const showHeroLook = (index, silent = false) => {
    if (!heroLooks.length) return;
    const safeIdx = ((index % heroLooks.length) + heroLooks.length) % heroLooks.length;
    if (safeIdx === activeLookIndex && (heroLooks[safeIdx].classList.contains("is-active") || heroLooks[safeIdx].classList.contains("is-base-sync"))) return;

    const prevIdx = activeLookIndex;
    if (leavingTimer) {
      window.clearTimeout(leavingTimer);
      leavingTimer = null;
    }

    heroLooks.forEach((img, i) => {
      img.classList.remove("is-leaving", "is-base-sync");
      if (i === prevIdx) {
        img.classList.remove("is-active");
        img.classList.add("is-leaving");
      } else {
        img.classList.remove("is-active");
      }
    });

    heroRoleBtns.forEach((btn) => {
      const isMatch = Number(btn.dataset.roleIdx) === safeIdx;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    activeLookIndex = safeIdx;
    if (silent) {
      if (heroLooks[safeIdx]) {
        heroLooks[safeIdx].classList.add("is-base-sync");
      }
      leavingTimer = window.setTimeout(() => {
        if (heroLooks[prevIdx]) {
          heroLooks[prevIdx].classList.remove("is-leaving");
        }
      }, 160);
      return;
    }

    leavingTimer = window.setTimeout(() => {
      if (heroLooks[prevIdx]) {
        heroLooks[prevIdx].classList.remove("is-leaving");
      }
      if (heroLooks[safeIdx]) {
        heroLooks[safeIdx].classList.add("is-active");
      }
    }, 95);
  };

  // Start auto-slideshow ONLY after 20 seconds of inactivity on Page 1
  const IDLE_SLIDESHOW_DELAY_MS = 20000;
  let autoStepTimer = null;

  const stopAutoSlideshow = () => {
    if (lookTimer) {
      window.clearTimeout(lookTimer);
      lookTimer = null;
    }
    if (autoStepTimer) {
      window.clearTimeout(autoStepTimer);
      autoStepTimer = null;
    }
  };

  const runAutoSlideshowStep = () => {
    if (prefersReducedMotion || lookPausedByScroll) return;
    showHeroLook((activeLookIndex + 1) % heroLooks.length);
    autoStepTimer = window.setTimeout(runAutoSlideshowStep, 3000);
  };

  const resetIdleSlideshowTimer = () => {
    if (prefersReducedMotion || heroLooks.length < 2) return;
    stopAutoSlideshow();
    if (!lookPausedByScroll) {
      lookTimer = window.setTimeout(runAutoSlideshowStep, IDLE_SLIDESHOW_DELAY_MS);
    }
  };

  heroRoleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetIdx = Number(btn.dataset.roleIdx || 0);
      showHeroLook(targetIdx);
      resetIdleSlideshowTimer();
    });
  });

  if (!prefersReducedMotion && heroLooks.length > 1) {
    resetIdleSlideshowTimer();
    let lastIdleMoveX = 0;
    let lastIdleMoveY = 0;
    window.addEventListener(
      "pointermove",
      (e) => {
        if (Math.hypot(e.clientX - lastIdleMoveX, e.clientY - lastIdleMoveY) > 12) {
          lastIdleMoveX = e.clientX;
          lastIdleMoveY = e.clientY;
          resetIdleSlideshowTimer();
        }
      },
      { passive: true }
    );
    ["pointerdown", "keydown", "wheel", "touchstart"].forEach((evt) => {
      window.addEventListener(evt, resetIdleSlideshowTimer, { passive: true });
    });
  }

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const measureMorphTarget = () => {
    if (!heroPortraitWrap || !arsenalHeadRig || !arsenalStage) return;

    const stickyRect = stage ? stage.firstElementChild.getBoundingClientRect() : hero.getBoundingClientRect();
    const baseHeight = heroPortraitWrap.offsetHeight || stickyRect.height * 0.901;

    const stageRect = arsenalStage.getBoundingClientRect();
    const rigBaseHeight = arsenalHeadRig.offsetHeight || stageRect.height * 0.82;
    const scale = Math.max(0.35, Math.min(1.4, rigBaseHeight / baseHeight));

    const heroCs = window.getComputedStyle(heroPortraitWrap);
    const heroBottomPx = parseFloat(heroCs.bottom) || 0;
    const heroBaseBottomY = stickyRect.bottom - heroBottomPx;
    const heroBaseCenterX = stickyRect.left + stickyRect.width * 0.5;

    const rigBottomY = stageRect.top + arsenalHeadRig.offsetTop + rigBaseHeight;
    const rigCenterX = stageRect.left + stageRect.width * 0.5;

    const dy = rigBottomY - heroBaseBottomY;
    const dx = rigCenterX - heroBaseCenterX;

    morphTarget = { scale, dx, dy };
  };

  const computeScrollTarget = () => {
    if (!stage) {
      targetScrollP = 0;
      return;
    }
    const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
    targetScrollP = clamp01(window.scrollY / maxScroll);
  };

  let skillCountAnimRaf = null;
  const animateSkillCounter = (targetVal) => {
    if (!arsenalSkillCount) return;
    if (skillCountAnimRaf) {
      cancelAnimationFrame(skillCountAnimRaf);
      skillCountAnimRaf = null;
    }
    if (prefersReducedMotion || targetVal === 0) {
      arsenalSkillCount.textContent = String(targetVal).padStart(2, "0");
      return;
    }
    const startMs = performance.now();
    const durMs = 520;
    const step = (now) => {
      const t = Math.min(1, (now - startMs) / durMs);
      const val = Math.round((1 - Math.pow(1 - t, 3)) * targetVal);
      arsenalSkillCount.textContent = String(val).padStart(2, "0");
      if (t < 1) skillCountAnimRaf = requestAnimationFrame(step);
    };
    skillCountAnimRaf = requestAnimationFrame(step);
  };

  const toggleArsenalOpen = (forceState) => {
    if (!arsenal) return;
    const nextOpen = typeof forceState === "boolean" ? forceState : !arsenal.classList.contains("is-open");
    if (nextOpen && !arsenal.classList.contains("is-ready")) return;
    arsenal.classList.toggle("is-open", nextOpen);
    if (arsenalHotspot) {
      arsenalHotspot.setAttribute("aria-expanded", String(nextOpen));
    }
    animateSkillCounter(nextOpen ? 6 : 0);
    if (nextOpen) {
      shockwave = 1;
      measureMobileWires();
      triggerAllCableBounce(1);
      if (typeof wakeMainLoop === "function") wakeMainLoop();
    } else {
      arsenal.classList.remove("has-hover");
      skillNodes.forEach((n) => {
        n.classList.remove("is-hovered");
        stopPreviewVideo(n);
      });
      wireGroups.forEach((w) => w.classList.remove("is-highlighted"));
    }
  };

  if (arsenalHotspot) {
    arsenalHotspot.addEventListener("click", () => toggleArsenalOpen());
  }

  if (arsenalTapPrompt) {
    arsenalTapPrompt.addEventListener("click", () => toggleArsenalOpen(true));
  }

  const stopPreviewVideo = (node) => {
    const vid = node ? node.querySelector(".skill-node__preview-video") : null;
    if (!vid) return;
    vid.classList.remove("is-playing");
    try {
      vid.pause();
      vid.currentTime = 0;
    } catch (_) {}
  };

  const playPreviewVideo = (node) => {
    const vid = node ? node.querySelector(".skill-node__preview-video[data-preview-src]") : null;
    if (!vid) return;
    if (!vid.getAttribute("src") && vid.dataset.previewSrc) {
      vid.src = vid.dataset.previewSrc;
      vid.addEventListener(
        "playing",
        () => {
          if (node.classList.contains("is-hovered")) {
            vid.classList.add("is-playing");
          }
        },
        { once: false }
      );
    } else if (vid.readyState >= 2) {
      vid.classList.add("is-playing");
    }
    vid.play().catch(() => {});
  };

  const navigateSkillToWork = (node) => {
    if (!node) return;
    const targetCategory = node.dataset.workCategory;
    if (typeof window.navigateToPortfolioCategory === "function" && targetCategory) {
      window.navigateToPortfolioCategory(targetCategory);
    }
  };

  let activeHoveredSkillId = null;
  let lastHoverOpenedAt = 0;

  const setHoveredSkill = (skillId) => {
    if (!arsenal || !arsenal.classList.contains("is-open")) return;
    if (!skillId) {
      activeHoveredSkillId = null;
      arsenal.classList.remove("has-hover");
      skillNodes.forEach((n) => {
        n.classList.remove("is-hovered");
        stopPreviewVideo(n);
      });
      wireGroups.forEach((w) => w.classList.remove("is-highlighted"));
      return;
    }

    if (activeHoveredSkillId !== skillId) {
      activeHoveredSkillId = skillId;
      lastHoverOpenedAt = performance.now();
    }

    arsenal.classList.add("has-hover");
    skillNodes.forEach((n) => {
      const match = n.dataset.skill === skillId;
      n.classList.toggle("is-hovered", match);
      if (match) {
        playPreviewVideo(n);
      } else {
        stopPreviewVideo(n);
      }
    });
    wireGroups.forEach((w) => w.classList.toggle("is-highlighted", w.dataset.wire === skillId));
    pluckSkillCable(skillId);
  };

  skillNodes.forEach((node) => {
    const id = node.dataset.skill;
    const trigger = node.querySelector(".skill-node__trigger");
    const card = node.querySelector(".skill-node__card");
    let lastPointerType = "mouse";

    node.addEventListener("pointerdown", (e) => {
      lastPointerType = e.pointerType || "mouse";
    });
    node.addEventListener("mouseenter", () => {
      if (window.innerWidth > 760) setHoveredSkill(id);
    });
    node.addEventListener("mouseleave", () => {
      if (window.innerWidth > 760) setHoveredSkill(null);
    });

    if (card) {
      const closeCardBtn = document.createElement("button");
      closeCardBtn.type = "button";
      closeCardBtn.className = "skill-node__card-close";
      closeCardBtn.setAttribute("aria-label", "Close preview");
      closeCardBtn.innerHTML = "&times;";
      closeCardBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setHoveredSkill(null);
      });
      card.appendChild(closeCardBtn);

      card.addEventListener("click", (e) => {
        if (e.target.closest(".skill-node__card-close")) return;
        e.stopPropagation();
        navigateSkillToWork(node);
      });
    }

    if (trigger) {
      trigger.addEventListener("focus", () => {
        if (window.innerWidth > 760) setHoveredSkill(id);
      });
      trigger.addEventListener("blur", () => {
        if (window.innerWidth > 760 && lastPointerType !== "touch") setHoveredSkill(null);
      });
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isCompact = window.innerWidth <= 760 || lastPointerType === "touch";
        if (isCompact && (!node.classList.contains("is-hovered") || performance.now() - lastHoverOpenedAt < 280)) {
          setHoveredSkill(id);
          return;
        }
        navigateSkillToWork(node);
      });
    }
  });

  if (arsenal) {
    arsenal.addEventListener("click", (e) => {
      if (!e.target.closest(".skill-node") && arsenal.classList.contains("has-hover")) {
        setHoveredSkill(null);
      }
    });
  }

  if (!prefersReducedMotion) {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = hero.getBoundingClientRect();
        targetX = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
        targetY = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
        pointerActive = true;
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      targetX = 0;
      targetY = 0;
      pointerActive = false;
    });

    window.addEventListener("scroll", computeScrollTarget, { passive: true });
  }

  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const actx = arsenalCanvas ? arsenalCanvas.getContext("2d") : null;
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;

  const blobs = [
    { x: 0.2, y: 0.3, r: 0.36, color: "rgba(255, 110, 36, 0.22)" },
    { x: 0.82, y: 0.26, r: 0.34, color: "rgba(130, 14, 0, 0.26)" },
    { x: 0.5, y: 0.68, r: 0.42, color: "rgba(255, 92, 22, 0.18)" },
    { x: 0.18, y: 0.82, r: 0.3, color: "rgba(115, 10, 0, 0.24)" },
  ];

  const particleCount = 46;
  const particles = Array.from({ length: particleCount }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    size: 1.2 + Math.random() * 2.8,
    speedY: -(0.015 + Math.random() * 0.032),
    speedX: (Math.random() - 0.5) * 0.012,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.14 + Math.random() * 0.32,
    kind: i % 9 === 0 ? "cross" : i % 6 === 0 ? "square" : "dot",
    tone: i % 3 === 0 ? "dark" : "cream",
  }));

  const cyberEmbers = Array.from({ length: 64 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    depth: 0.3 + Math.random() * 0.9,
    size: 1.2 + Math.random() * 2.8,
    vy: -(0.018 + Math.random() * 0.045),
    vx: (Math.random() - 0.5) * 0.014,
    phase: Math.random() * Math.PI * 2,
    kind: i % 8 === 0 ? "cross" : i % 5 === 0 ? "ring" : "ember",
    hot: i % 4 !== 0,
  }));

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    const isMobile = rect.width <= 760;
    dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (arsenalCanvas && actx) {
      arsenalCanvas.width = Math.floor(width * dpr);
      arsenalCanvas.height = Math.floor(height * dpr);
      actx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    mobileWireGeom = [];
    measureMorphTarget();
    measureMobileWires();
    computeScrollTarget();
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("load", () => {
    measureMorphTarget();
    computeScrollTarget();
  });

  const applyScrollChoreography = (p) => {
    if (!stage) return;

    const uiFadeT = clamp01(p / 0.34);
    const uiOpacity = 1 - easeOutCubic(uiFadeT);
    const uiShift = -28 * easeInOutCubic(uiFadeT);

    // Synced backdrop crossfade over the shared #0b0908 base for zero brightness dip
    const bgT = easeInOutCubic(clamp01((p - 0.06) / 0.66));
    const bgOpacity = 1 - bgT;
    const arsenalBgOpacity = bgT;

    // Portrait zooms into exact 1:1 alignment with Arsenal head rig by p = 0.74
    const morphT = easeInOutCubic(clamp01((p - 0.04) / 0.70));
    const currentScale = 1 + (morphTarget.scale - 1) * morphT;
    const currentMorphX = morphTarget.dx * morphT;
    const currentMorphY = morphTarget.dy * morphT;

    // Zero-overlap opaque pixel handoff once morph finishes (eliminates double-alpha ghosting)
    const handoffDone = p >= 0.74;
    const heroPortraitOpacity = handoffDone ? 0 : 1;
    const arsenalHeadOpacity = handoffDone ? 1 : 0;

    const uiInT = easeOutCubic(clamp01((p - 0.72) / 0.20));
    const arsenalUiOpacity = uiInT;
    const arsenalUiY = 18 * (1 - uiInT);

    stage.style.setProperty("--scroll-p", p.toFixed(4));
    stage.style.setProperty("--hero-ui-opacity", uiOpacity.toFixed(4));
    stage.style.setProperty("--hero-ui-shift", `${uiShift.toFixed(2)}px`);
    stage.style.setProperty("--hero-bg-opacity", bgOpacity.toFixed(4));
    stage.style.setProperty("--hero-portrait-opacity", heroPortraitOpacity.toFixed(4));
    stage.style.setProperty("--portrait-morph-scale", currentScale.toFixed(4));
    stage.style.setProperty("--portrait-morph-x", `${currentMorphX.toFixed(2)}px`);
    stage.style.setProperty("--portrait-morph-y", `${currentMorphY.toFixed(2)}px`);
    stage.style.setProperty("--arsenal-opacity", arsenalBgOpacity.toFixed(4));
    stage.style.setProperty("--arsenal-head-opacity", arsenalHeadOpacity.toFixed(4));
    stage.style.setProperty("--arsenal-ui-opacity", arsenalUiOpacity.toFixed(4));
    stage.style.setProperty("--arsenal-ui-y", `${arsenalUiY.toFixed(2)}px`);

    if (heroSocials) {
      heroSocials.classList.toggle("is-hidden-scroll", window.scrollY > 36);
    }
    if (heroRoleDock) {
      heroRoleDock.classList.toggle("is-hidden-scroll", p > 0.3);
    }

    if (arsenal) {
      arsenal.classList.toggle("is-active", p > 0.62);
      const isReady = p >= 0.88;
      arsenal.classList.toggle("is-ready", isReady);
      if (p < 0.72 && arsenal.classList.contains("is-open")) {
        toggleArsenalOpen(false);
      }
    }

    if (p > 0.06 && !lookPausedByScroll) {
      lookPausedByScroll = true;
      stopAutoSlideshow();
      showHeroLook(0, true);
    } else if (p <= 0.04 && lookPausedByScroll) {
      lookPausedByScroll = false;
      resetIdleSlideshowTimer();
    }
  };

  const renderArsenalBg = (t, dt) => {
    if (!actx || smoothScrollP < 0.25) return;
    actx.clearRect(0, 0, width, height);

    const maxDim = Math.max(width, height);
    if (width > 760) {
      const gx = (0.5 + smoothX * 0.04) * width;
      const gy = (0.44 + smoothY * 0.03) * height;
      const gRad = actx.createRadialGradient(gx, gy, 0, gx, gy, maxDim * 0.45);
      gRad.addColorStop(0, "rgba(244, 58, 3, 0.14)");
      gRad.addColorStop(1, "rgba(11, 9, 8, 0)");
      actx.fillStyle = gRad;
      actx.beginPath();
      actx.arc(gx, gy, maxDim * 0.45, 0, Math.PI * 2);
      actx.fill();
    }

    if (shockwave > 0.005) {
      const progress = 1 - shockwave;
      const radius = 40 + progress * maxDim * 0.55;
      actx.strokeStyle = `rgba(246, 59, 5, ${(shockwave * 0.5).toFixed(3)})`;
      actx.lineWidth = 2.5 * shockwave + 1;
      actx.beginPath();
      actx.arc(width * 0.5, height * 0.33, radius, 0, Math.PI * 2);
      actx.stroke();
      shockwave *= Math.pow(0.08, dt);
    }

    if (width <= 760) return;

    cyberEmbers.forEach((e) => {
      if (!prefersReducedMotion) {
        e.y += e.vy * e.depth * dt;
        e.x += (e.vx + Math.sin(t * 0.7 + e.phase) * 0.006) * dt;
        if (e.y < -0.05) e.y = 1.05;
        if (e.x < -0.05) e.x = 1.05;
        if (e.x > 1.05) e.x = -0.05;
      }

      const px = (e.x - smoothX * 0.025 * e.depth) * width;
      const py = (e.y - smoothY * 0.02 * e.depth) * height;
      const pulse = 0.55 + 0.45 * Math.sin(t * 2.1 + e.phase);
      const a = (0.14 + 0.28 * e.depth) * pulse;

      actx.fillStyle = e.hot
        ? `rgba(246, 59, 5, ${a.toFixed(3)})`
        : `rgba(254, 249, 227, ${(a * 0.65).toFixed(3)})`;
      actx.strokeStyle = actx.fillStyle;

      if (e.kind === "ember") {
        actx.beginPath();
        actx.arc(px, py, e.size * e.depth, 0, Math.PI * 2);
        actx.fill();
      } else if (e.kind === "ring") {
        actx.lineWidth = 1.1;
        actx.beginPath();
        actx.arc(px, py, e.size * 1.6, 0, Math.PI * 2);
        actx.stroke();
      } else {
        const arm = e.size * 1.8;
        actx.lineWidth = 1.1;
        actx.beginPath();
        actx.moveTo(px - arm, py);
        actx.lineTo(px + arm, py);
        actx.moveTo(px, py - arm);
        actx.lineTo(px, py + arm);
        actx.stroke();
      }
    });
  };

  const renderFrame = (timeMs, dt) => {
    if (document.body.classList.contains("is-modal-open")) return;
    if (stage && window.scrollY > stage.offsetHeight + 140) return;

    const t = timeMs * 0.001;
    const isMobileCanvas = width <= 760;
    ctx.clearRect(0, 0, width, height);

    if (!prefersReducedMotion) {
      smoothScrollP += (targetScrollP - smoothScrollP) * 0.18;
      applyScrollChoreography(smoothScrollP);
    }

    const isOpenArsenal = Boolean(arsenal && arsenal.classList.contains("is-open"));
    if (isOpenArsenal) {
      renderCablesAt(t, dt, false);
    }

    if (smoothScrollP > 0.94) {
      if (isOpenArsenal && shockwave > 0.005) {
        renderArsenalBg(t, dt);
      }
      return;
    }

    smoothX += (targetX - smoothX) * 0.06;
    smoothY += (targetY - smoothY) * 0.06;

    const parallaxDamp = clamp01(1 - smoothScrollP / 0.26);

    hero.style.setProperty("--mx", `${(50 + smoothX * 18).toFixed(2)}%`);
    hero.style.setProperty("--my", `${(46 + smoothY * 14).toFixed(2)}%`);

    layers.forEach((el) => {
      const depth = (Number(el.dataset.parallax) || 0) * parallaxDamp;
      el.style.setProperty("--px", `${(smoothX * depth).toFixed(2)}px`);
      el.style.setProperty("--py", `${(smoothY * depth * 0.5).toFixed(2)}px`);
    });

    if (!isMobileCanvas) {
      const maxDim = Math.max(width, height);
      blobs.forEach((b, idx) => {
        const bx = (b.x + Math.sin(t * 0.28 + idx * 1.7) * 0.08 + smoothX * 0.04) * width;
        const by = (b.y + Math.cos(t * 0.24 + idx * 2.1) * 0.07 + smoothY * 0.04) * height;
        const br = b.r * maxDim;
        const grad = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        grad.addColorStop(0, b.color);
        grad.addColorStop(1, "rgba(244, 58, 3, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    const cursorX = (0.5 + smoothX) * width;
    const cursorY = (0.5 + smoothY) * height;

    if (!window.__heroTrail) window.__heroTrail = [];
    const trail = window.__heroTrail;
    if (pointerActive && smoothScrollP < 0.35) {
      const lastPt = trail[trail.length - 1];
      if (!lastPt || Math.hypot(cursorX - lastPt.x, cursorY - lastPt.y) > 2.5) {
        trail.push({ x: cursorX, y: cursorY, life: 1 });
        if (trail.length > 16) trail.shift();
      }
    }
    for (let i = trail.length - 1; i >= 0; i -= 1) {
      trail[i].life -= dt * 2.2;
      if (trail[i].life <= 0) trail.splice(i, 1);
    }

    // Dynamic cursor rim-light spotlight + rotating editorial viewfinder reticle
    if (pointerActive && smoothScrollP < 0.35) {
      const auraR = Math.min(width, height) * 0.28;
      const auraGrad = ctx.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, auraR);
      auraGrad.addColorStop(0, "rgba(255, 224, 178, 0.24)");
      auraGrad.addColorStop(0.35, "rgba(255, 118, 42, 0.16)");
      auraGrad.addColorStop(1, "rgba(244, 58, 3, 0)");
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(cursorX, cursorY, auraR, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cursorX, cursorY);
      ctx.rotate(t * 0.45);
      ctx.strokeStyle = "rgba(254, 249, 227, 0.24)";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([5, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, 28 + Math.sin(t * 2.4) * 2.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Smooth fading light-ribbon trail following cursor velocity
    if (trail.length > 1) {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 1; i < trail.length; i += 1) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const frac = i / trail.length;
        const alpha = Math.max(0, Math.min(0.42, p1.life * frac * 0.42));
        ctx.strokeStyle = `rgba(254, 249, 227, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2 + frac * 4.2;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    const nearPts = [];
    const activeCount = isMobileCanvas ? Math.min(16, particles.length) : particles.length;
    for (let idx = 0; idx < activeCount; idx += 1) {
      const p = particles[idx];
      if (!prefersReducedMotion) {
        p.y += p.speedY * dt;
        p.x += (p.speedX + Math.sin(t * 0.8 + p.phase) * 0.006) * dt;
        if (pointerActive) {
          const curPx = p.x * width;
          const curPy = p.y * height;
          const dxC = curPx - cursorX;
          const dyC = curPy - cursorY;
          const distC = Math.hypot(dxC, dyC);
          if (distC > 1 && distC < 185) {
            const push = ((185 - distC) / 185) * 0.032 * dt;
            p.x += (dxC / distC) * push;
            p.y += (dyC / distC) * push;
          }
          p.x += smoothX * 0.005 * dt;
          p.y += smoothY * 0.003 * dt;
        }
        if (p.y < -0.04) p.y = 1.04;
        if (p.x < -0.04) p.x = 1.04;
        if (p.x > 1.04) p.x = -0.04;
      }

      const px = p.x * width;
      const py = p.y * height;
      const distCursor = pointerActive ? Math.hypot(px - cursorX, py - cursorY) : 9999;
      const proximity = pointerActive ? clamp01(1 - distCursor / 210) : 0;
      if (proximity > 0.08) nearPts.push({ x: px, y: py, k: proximity });

      const pulse = 0.72 + 0.28 * Math.sin(t * 1.9 + p.phase);
      const a = Math.min(0.95, p.alpha * pulse + proximity * 0.42);

      ctx.fillStyle =
        p.tone === "dark" && proximity < 0.25
          ? `rgba(74, 8, 0, ${a.toFixed(3)})`
          : `rgba(254, 249, 227, ${Math.min(0.95, a * 0.85 + proximity * 0.25).toFixed(3)})`;
      ctx.strokeStyle = ctx.fillStyle;

      if (p.kind === "dot") {
        ctx.beginPath();
        ctx.arc(px, py, p.size + proximity * 1.8, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "square") {
        const s = (p.size + proximity * 1.4) * 1.5;
        ctx.fillRect(px - s * 0.5, py - s * 0.5, s, s);
      } else {
        const arm = (p.size + proximity * 1.6) * 1.7;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(px - arm, py);
        ctx.lineTo(px + arm, py);
        ctx.moveTo(px, py - arm);
        ctx.lineTo(px, py + arm);
        ctx.stroke();
      }
    }

    // Delicate constellation lines connecting particles illuminated near the cursor
    if (!isMobileCanvas && nearPts.length > 1) {
      ctx.save();
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nearPts.length; i += 1) {
        for (let j = i + 1; j < nearPts.length; j += 1) {
          const d = Math.hypot(nearPts[i].x - nearPts[j].x, nearPts[i].y - nearPts[j].y);
          if (d < 130) {
            const lineA = (1 - d / 130) * Math.min(nearPts[i].k, nearPts[j].k) * 0.28;
            ctx.strokeStyle = `rgba(254, 249, 227, ${lineA.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(nearPts[i].x, nearPts[i].y);
            ctx.lineTo(nearPts[j].x, nearPts[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    renderArsenalBg(t, dt);
  };

  if (prefersReducedMotion) {
    if (arsenal) arsenal.classList.add("is-active");
    renderFrame(0, 0);
    return;
  }

  let mainRaf = null;
  let lastTime = performance.now();

  const shouldRunLoop = () => {
    if (document.body.classList.contains("is-modal-open")) return false;
    if (stage && window.scrollY > stage.offsetHeight + 140 && Math.abs(targetScrollP - smoothScrollP) < 0.001) {
      return false;
    }
    return true;
  };

  const loop = (now) => {
    mainRaf = null;
    const dt = Math.min((now - lastTime) * 0.001, 0.05);
    lastTime = now;
    renderFrame(now, dt);
    if (shouldRunLoop()) {
      mainRaf = requestAnimationFrame(loop);
    }
  };

  function wakeMainLoop() {
    if (mainRaf !== null) return;
    lastTime = performance.now();
    mainRaf = requestAnimationFrame(loop);
  }

  window.addEventListener("scroll", wakeMainLoop, { passive: true });
  window.addEventListener("resize", wakeMainLoop, { passive: true });
  wakeMainLoop();
})();
