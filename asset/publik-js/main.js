"use strict";

/* main.js: skrip frontend versi deploy (pengganti app.js; index.js di root kini menjadi server/route).
   Hanya memuat fungsi yang dipakai halaman publik: menu navigasi dan embed YouTube. */

(function () {
  document.querySelectorAll(".menu-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const nav = button.closest("header")?.querySelector("nav");
      if (!nav) return;
      const isOpen = nav.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
      button.textContent = isOpen ? "×" : "☰";
    });
  });

  /* Menerima ID 11 karakter atau URL YouTube (watch, youtu.be, shorts, embed, live). */
  function parseYouTubeId(input) {
    const value = String(input || "").trim();
    if (/^[\w-]{11}$/.test(value)) return value;
    try {
      const url = new URL(value);
      const host = url.hostname.replace(/^www\.|^m\./, "");
      let id = "";
      if (host === "youtu.be") id = url.pathname.split("/")[1];
      else if (host === "youtube.com" || host === "youtube-nocookie.com") {
        const parts = url.pathname.split("/").filter(Boolean);
        id = url.searchParams.get("v") || (["embed", "shorts", "live"].includes(parts[0]) ? parts[1] : "");
      }
      return /^[\w-]{11}$/.test(id || "") ? id : null;
    } catch {
      return null;
    }
  }

  function createYouTubeFrame(input, title) {
    const id = parseYouTubeId(input);
    if (!id) return null;
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
    frame.title = title || "Video YouTube";
    frame.loading = "lazy";
    frame.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    return frame;
  }

  document.querySelectorAll("[data-youtube-id]").forEach((box) => {
    const frame = createYouTubeFrame(box.getAttribute("data-youtube-id"), box.getAttribute("data-youtube-title"));
    if (frame) {
      box.replaceChildren(frame);
    } else {
      box.classList.add("is-empty");
      box.textContent = "Video belum ditambahkan.";
    }
  });

  window.BST = { parseYouTubeId, createYouTubeFrame };
})();
