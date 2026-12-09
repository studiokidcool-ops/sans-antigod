/* =========================================================
   SANS ANTIGOD — ตั้งค่าเว็บ
   =========================================================
   1) สมัคร linkvertise.com แล้วสร้างลิงก์ (Create link)
      Target URL = ลิงก์ไฟล์ม็อดบนเว็บนี้
   2) เอาลิงก์ที่ได้มาวางในช่อง linkvertise ด้านล่าง
   3) ถ้าใช้ลิงก์แบบ dynamic (link-to.net/.../dynamic?r=)
      ใส่ {TARGET} ไว้ตรงตำแหน่งปลายทาง ระบบจะแทนที่ให้
   ========================================================= */

const CONFIG = {
  linkvertise: "",          // เช่น "https://linkvertise.com/123456/sans-antigod"
  allowDirectParam: true,   // เปิด ?direct=1 เพื่อโหลดตรง (ใช้ทดสอบ)
  version: "v1.0.13",
  fileSize: "9.6 MB",
  files: {
    addon: "downloads/Sans_Antigod_v14.mcaddon",
    bp: "downloads/SansAntigod_BP_v14.mcpack",
    rp: "downloads/SansAntigod_RP_v14.mcpack"
  }
};

/* ── ปุ่มดาวน์โหลด + modal ─────────────────────────────── */
(function () {
  "use strict";

  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  const modal     = $("#download-modal");
  const gateLink  = $("#gate-link");
  const modalText = $("#modal-text");
  const modalHint = $("#modal-hint");
  const modalTitle = $("#modal-title");
  const modalKicker = $("#modal-kicker");

  const directUrl = () => new URL(CONFIG.files.addon, location.href).href;

  function gateUrl() {
    const link = (CONFIG.linkvertise || "").trim();
    if (!link) return "";
    if (link.includes("{TARGET}")) {
      return link.split("{TARGET}").join(encodeURIComponent(directUrl()));
    }
    return link;
  }

  function openModal() {
    const url = gateUrl();

    if (!url) {
      modalKicker.textContent = "Download";
      modalTitle.textContent = "โหลดได้เลย";
      modalText.innerHTML =
        "ตอนนี้ยังไม่เปิดหน้าลิงก์โฆษณา กดปุ่มด้านล่างเพื่อโหลดไฟล์ " +
        "<b>" + CONFIG.fileSize + "</b> ได้เลย";
      gateLink.textContent = "ดาวน์โหลด " + CONFIG.version;
      gateLink.href = directUrl();
      gateLink.setAttribute("download", "");
      modalHint.textContent = "ไฟล์ .mcaddon เปิดด้วย Minecraft ได้ทันที";
    } else {
      modalKicker.textContent = "External link";
      modalTitle.textContent = "อีกหนึ่งขั้นตอน";
      modalText.innerHTML =
        "กดปุ่มด้านล่าง จะเปิดหน้า <b>Linkvertise</b> ให้ดูโฆษณาสั้น ๆ " +
        "แล้วระบบจะพามาที่ลิงก์โหลดไฟล์โดยตรง";
      gateLink.textContent = "ไปที่ลิงก์ดาวน์โหลด";
      gateLink.href = url;
      gateLink.removeAttribute("download");
      modalHint.textContent = "ถ้าโฆษณาไม่ขึ้น ปิดตัวบล็อกโฆษณาแล้วกดใหม่";
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  $$(".js-download").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal();
    });
  });

  $$("[data-close]").forEach((el) => el.addEventListener("click", closeModal));
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // ลิงก์ตรงแบบทดสอบ
  const params = new URLSearchParams(location.search);
  if (CONFIG.allowDirectParam && params.get("direct") === "1") {
    const box = document.createElement("p");
    box.className = "note";
    box.style.margin = "18px auto 0";
    box.innerHTML = "โหมดทดสอบ: " +
      '<a href="' + directUrl() + '">' + CONFIG.files.addon + "</a>";
    document.querySelector("main").prepend(box);
  }

  // ข้อมูลบนหน้าเว็บ
  const vEl = $("#pack-version");
  if (vEl) vEl.textContent = CONFIG.version;
  const sEl = $("#file-size");
  if (sEl) sEl.textContent = CONFIG.fileSize;
  const dEl = $("#dl-size");
  if (dEl) dEl.textContent = CONFIG.fileSize;
})();

/* ── เอฟเฟกต์ไฟสีขาวลอยขึ้น ─────────────────────────────── */
(function () {
  "use strict";

  const canvas = document.getElementById("fx");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const sprite = (() => {
    const s = document.createElement("canvas");
    s.width = s.height = 64;
    const c = s.getContext("2d");
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,255,255,0.5)");
    g.addColorStop(0.7, "rgba(255,255,255,0.12)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
    return s;
  })();

  let W = 0, H = 0, dpr = 1;
  let particles = [];
  let raf = null;
  let t0 = 0;

  function makeParticle(spawnAnywhere) {
    const depth = Math.random();            // 0 ไกล = เล็ก, 1 ใกล้ = ใหญ่
    return {
      x: Math.random() * W,
      y: spawnAnywhere ? Math.random() * H : H + Math.random() * 80,
      size: 2.4 + depth * depth * 9,
      speed: 0.3 + depth * 0.95,
      drift: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      sway: 0.5 + Math.random() * 1.4,
      alpha: 0.10 + depth * 0.45,
      flick: 0.4 + Math.random() * 0.6
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = Math.max(40, Math.min(110, Math.round(W / 13)));
    if (particles.length > target) particles.length = target;
    while (particles.length < target) {
      particles.push(makeParticle(!reduce));
    }
  }

  function draw(now) {
    if (!t0) t0 = now;
    const t = (now - t0) / 1000;

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";

    for (const p of particles) {
      if (!reduce) {
        p.y -= p.speed;
        p.x += p.drift + Math.sin(t * p.sway + p.phase) * 0.28;

        // จางตอนลอยพ้นครึ่งจอ
        const topFade = Math.min(1, p.y / (H * 0.55));
        const flick = 0.72 + Math.sin(t * (1.4 + p.flick * 2) + p.phase) * 0.28;

        if (p.y < -60 || p.x < -80 || p.x > W + 80) {
          Object.assign(p, makeParticle(false));
          continue;
        }

        const a = Math.max(0, p.alpha * topFade * flick);
        const w = p.size * 2.1;
        const h = w * 2.2;

        // เปลวด้านนอก
        ctx.globalAlpha = a * 0.7;
        ctx.drawImage(sprite, p.x - w / 2, p.y - h / 2, w, h);

        // ไส้ใน
        const c = w * 0.6;
        ctx.globalAlpha = a;
        ctx.drawImage(sprite, p.x - c / 2, p.y - c * 0.3, c, c);
      } else {
        ctx.globalAlpha = p.alpha * 0.5;
        const s = p.size * 2;
        ctx.drawImage(sprite, p.x - s / 2, p.y - s / 2, s, s);
      }
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    raf = reduce ? null : requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", () => {
    resize();
    if (reduce) draw(0);
  }, { passive: true });

  if (reduce) {
    draw(0);
  } else {
    raf = requestAnimationFrame(draw);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = null;
      } else if (!raf) {
        raf = requestAnimationFrame(draw);
      }
    });
  }
})();
