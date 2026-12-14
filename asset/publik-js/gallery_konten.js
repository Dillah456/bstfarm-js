"use strict";

/* gallery_konten.js: kolase 6 petak (tata letak asimetris) dari gallery_konten.json.
   Perlu index.js dimuat lebih dulu (window.BST). Harus dibuka lewat server HTTP, bukan file://. */

(function () {
  const GRID_CELLS = 6;
  const root = document.querySelector("[data-gallery-konten]");
  if (!(root instanceof HTMLElement)) return;

  const isWeb = (value) => /^https?:\/\//i.test(value || "");
  const text = (value) => (typeof value === "string" ? value.trim() : "");

  function normalize(row) {
    const item = {
      order: Number(row.Antrean) || 0,
      title: text(row.Judul),
      thumb: text(row.Thumbnail),
      platform: text(row.Platform),
      url: text(row.URL),
    };
    item.youtubeId = window.BST ? window.BST.parseYouTubeId(item.url) : null;
    if (!item.thumb && item.youtubeId) item.thumb = `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;
    item.filled = Boolean(item.title || item.thumb || item.url);
    return item;
  }

  function showMessage(message) {
    const p = document.createElement("p");
    p.className = "collage-message";
    p.textContent = message;
    root.replaceChildren(p);
  }

  /* ---------- Dialog ---------- */
  const dialog = document.createElement("dialog");
  dialog.className = "collage-dialog";
  dialog.setAttribute("aria-label", "Detail konten");
  const closeBtn = Object.assign(document.createElement("button"), { type: "button", className: "dialog-close", textContent: "×" });
  closeBtn.setAttribute("aria-label", "Tutup");
  const prevBtn = Object.assign(document.createElement("button"), { type: "button", className: "dialog-nav dialog-prev", textContent: "‹" });
  prevBtn.setAttribute("aria-label", "Konten sebelumnya");
  const nextBtn = Object.assign(document.createElement("button"), { type: "button", className: "dialog-nav dialog-next", textContent: "›" });
  nextBtn.setAttribute("aria-label", "Konten berikutnya");
  const stage = Object.assign(document.createElement("div"), { className: "dialog-stage" });
  const caption = Object.assign(document.createElement("div"), { className: "dialog-caption" });
  dialog.append(closeBtn, prevBtn, nextBtn, stage, caption);
  document.body.append(dialog);

  let filled = [];
  let current = 0;

  function show(index) {
    current = (index + filled.length) % filled.length;
    const item = filled[current];
    stage.replaceChildren();

    let media = null;
    if (item.youtubeId) media = window.BST.createYouTubeFrame(item.url, item.title || "Video YouTube");
    if (media) {
      stage.className = "dialog-stage is-video";
    } else {
      stage.className = "dialog-stage";
      if (item.thumb) {
        media = document.createElement("img");
        media.src = item.thumb;
        media.alt = item.title;
      }
    }
    if (media) stage.append(media);

    const title = Object.assign(document.createElement("h3"), { textContent: item.title || "Tanpa judul" });
    caption.replaceChildren(title);
    if (isWeb(item.url)) {
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `Buka di ${item.platform || "situs asli"} →`;
      caption.append(link);
    }
    const single = filled.length < 2;
    prevBtn.hidden = nextBtn.hidden = single;
  }

  function open(index) {
    show(index);
    if (!dialog.open) dialog.showModal();
  }

  closeBtn.addEventListener("click", () => dialog.close());
  prevBtn.addEventListener("click", () => show(current - 1));
  nextBtn.addEventListener("click", () => show(current + 1));
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => stage.replaceChildren()); /* menghentikan video */
  dialog.addEventListener("keydown", (event) => {
    if (filled.length < 2) return;
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  /* ---------- Kolase ---------- */
  function build(items) {
    filled = items.filter((item) => item.filled);
    const list = document.createElement("ul");
    list.className = "collage";
    list.setAttribute("aria-label", "Kolase gallery konten");

    for (let i = 0; i < GRID_CELLS; i += 1) {
      const li = document.createElement("li");
      const item = items[i];
      if (!item || !item.filled) {
        li.className = "collage-tile is-empty";
        li.setAttribute("aria-hidden", "true");
        list.append(li);
        continue;
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "collage-tile";
      button.setAttribute("aria-label", `Buka: ${item.title || "konten " + (i + 1)}`);
      if (item.thumb) {
        const img = document.createElement("img");
        img.src = item.thumb;
        img.alt = "";
        img.loading = "lazy";
        button.append(img);
      } else {
        button.classList.add("no-thumb");
      }
      if (item.title || item.platform) {
        const tag = document.createElement("span");
        tag.className = "tile-label";
        tag.textContent = item.title || item.platform;
        button.append(tag);
      }
      const index = filled.indexOf(item);
      button.addEventListener("click", () => open(index));
      li.append(button);
      list.append(li);
    }
    root.replaceChildren(list);
  }

  const source = root.getAttribute("data-src");
  if (!source) return showMessage("Sumber data galeri belum ditentukan.");

  fetch(source)
    .then((res) => {
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    })
    .then((rows) => {
      if (!Array.isArray(rows)) throw new Error("format");
      const items = rows.map(normalize).sort((a, b) => a.order - b.order);
      if (items.length > GRID_CELLS) console.warn(`gallery_konten.json berisi ${items.length} item; hanya ${GRID_CELLS} pertama yang ditampilkan.`);
      build(items.slice(0, GRID_CELLS));
    })
    .catch(() => showMessage("Gallery belum dapat dimuat. Pastikan gallery_konten.json tersedia dan halaman dibuka lewat server."));
})();
