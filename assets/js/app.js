/* =========================================================
   SANS ANTIGOD — ตั้งค่าเว็บแจกม็อด
   =========================================================
   1) สมัคร/ล็อกอิน linkvertise.com แล้วสร้างลิงก์ (Create link)
      ใส่ Target URL เป็นไฟล์ม็อดของคุณ (หรือใช้ลิงก์ dynamic ก็ได้)
   2) เอาลิงก์ที่ได้มาวางในช่อง linkvertise ด้านล่าง
   3) ถ้าใช้ลิงก์แบบ dynamic ของ Linkvertise ที่รับค่า r= ได้
      ให้ใส่ {TARGET} ไว้ในลิงก์ ระบบจะแทนที่ด้วยไฟล์โหลดจริงให้
      ตัวอย่าง: "https://link-to.net/123456/abcdef/dynamic?r={TARGET}"
   ========================================================= */

const CONFIG = {
  // ลิงก์ Linkvertise ของคุณ (เว้นว่างไว้ = ยังไม่เปิดให้โหลด)
  linkvertise: "",

  // โหมดทดสอบ: เปิดเว็บด้วย ?direct=1 เพื่อโหลดไฟล์ตรง ๆ ไม่ผ่านโฆษณา
  allowDirectParam: true,

  version: "v1.0.13",
  fileSize: "9.6 MB",
  packName: "Sans Antigod",

  // ไฟล์ที่แจก (อยู่ในโฟลเดอร์ downloads/)
  files: {
    addon: "downloads/Sans_Antigod_v14.mcaddon",
    bp: "downloads/SansAntigod_BP_v14.mcpack",
    rp: "downloads/SansAntigod_RP_v14.mcpack"
  }
};

(function () {
  "use strict";

  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  const modal    = $("#download-modal");
  const gateLink = $("#gate-link");
  const modalText = $("#modal-text");
  const modalHint = $("#modal-hint");
  const modalTitle = $("#modal-title");

  function directUrl() {
    return new URL(CONFIG.files.addon, location.href).href;
  }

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
      modalTitle.textContent = "ยังไม่ได้ใส่ลิงก์";
      modalText.innerHTML =
        "เปิดไฟล์ <code>assets/js/app.js</code> แล้วใส่ลิงก์ Linkvertise " +
        "ในช่อง <code>linkvertise</code> ก่อนปล่อยเว็บให้คนอื่นโหลด";
      gateLink.textContent = "โหลดไฟล์ตรง (โหมดทดสอบ)";
      gateLink.href = directUrl();
      gateLink.setAttribute("download", "");
      modalHint.textContent = "ปุ่มนี้ใช้ทดสอบในเครื่องตัวเองเท่านั้น";
    } else {
      modalTitle.textContent = "อีก 1 ขั้นตอน";
      modalText.innerHTML =
        "กดปุ่มด้านล่าง จะเปิดหน้า <b>Linkvertise</b> ให้ดูโฆษณาสั้น ๆ " +
        "แล้วระบบจะพามาที่ลิงก์โหลดไฟล์โดยตรง";
      gateLink.textContent = "ไปที่ลิงก์ดาวน์โหลด";
      gateLink.href = url;
      gateLink.removeAttribute("download");
      modalHint.textContent = "ถ้าโฆษณาไม่ขึ้น ให้ปิดตัวบล็อกโฆษณาแล้วกดใหม่";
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

  // ลิงก์ตรงสำหรับทดสอบ
  const params = new URLSearchParams(location.search);
  if (CONFIG.allowDirectParam && params.get("direct") === "1") {
    const note = document.createElement("div");
    note.className = "note";
    note.style.cssText = "max-width:1120px;margin:16px auto 0";
    note.innerHTML = "<b>โหมดทดสอบ:</b> ลิงก์โหลดตรงคือ " +
      '<a href="' + directUrl() + '">' + CONFIG.files.addon + "</a>";
    document.querySelector("main").prepend(note);
  }

  // อัปเดตข้อมูลเวอร์ชันบนหน้าเว็บ
  const vEl = $("#pack-version");
  if (vEl) vEl.textContent = CONFIG.version;
  const sEl = $("#file-size");
  if (sEl) sEl.textContent = CONFIG.fileSize;
  const ctaMeta = $("#cta-meta");
  if (ctaMeta) ctaMeta.textContent = CONFIG.packName + " · " + CONFIG.version;

  // เอฟเฟกต์ค่อย ๆ ปรากฏตอนเลื่อน
  const targets = $$(".card, .shot, .steps li, .faq details, .stat, .section__head");
  if ("IntersectionObserver" in window) {
    targets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach((el) => io.observe(el));
  }
})();
