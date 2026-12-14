"use strict";

/* Gallery.js: katalog produk dari gallery_produk.json.
   - publik.html  : data-limit="3" menampilkan sebagian produk.
   - produk.html  : tanpa data-limit, lengkap dengan pencarian dan filter. */

(function () {
  const container = document.querySelector("[data-gallery]");
  if (!(container instanceof HTMLElement)) return;

  const LOOKS = [
    { style: "fruit-durian", icon: "✳" },
    { style: "fruit-avocado", icon: "◉" },
    { style: "fruit-guava", icon: "✿" },
  ];
  const limit = Number(container.dataset.limit) || Infinity;
  const text = (value) => (typeof value === "string" ? value.trim() : "");
  const isWeb = (value) => /^https?:\/\//i.test(value);

  const search = document.querySelector("[data-product-search]");
  const platformSelect = document.querySelector("[data-product-platform]");
  const onlyAvailable = document.querySelector("[data-product-available]");
  const counter = document.querySelector("[data-product-count]");

  let products = [];

  function message(textContent) {
    const p = document.createElement("p");
    p.className = "market-empty";
    p.textContent = textContent;
    container.replaceChildren(p);
  }

  function createCard(product) {
    const look = LOOKS[product.index % LOOKS.length];
    const card = document.createElement("article");
    card.className = "product-card" + (product.available ? "" : " is-soldout");

    const art = document.createElement("div");
    art.className = `product-art ${look.style}`;
    const icon = document.createElement("b");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = look.icon;
    art.append(icon);

    const info = document.createElement("div");
    info.className = "product-info";
    const type = document.createElement("span");
    type.className = "product-type";
    type.textContent = (product.platform || "HASIL KEBUN").toUpperCase();
    const name = document.createElement("h3");
    name.textContent = product.name;
    const status = document.createElement("span");
    status.className = `status-tag ${product.available ? "tag-paid" : "tag-pending"}`;
    status.textContent = product.availability || "Belum ada info";
    info.append(type, name, status);

    let cta;
    if (isWeb(product.url) && product.available) {
      cta = document.createElement("a");
      cta.className = "button button-dark product-cta";
      cta.href = product.url;
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
      cta.textContent = product.platform ? `Beli di ${product.platform}` : "Lihat produk";
    } else {
      cta = document.createElement("span");
      cta.className = "button product-cta is-disabled";
      cta.textContent = product.available ? "Link belum tersedia" : "Stok habis";
    }
    info.append(cta);

    card.append(art, info);
    return card;
  }

  function render() {
    let list = products;
    const query = search instanceof HTMLInputElement ? search.value.trim().toLowerCase() : "";
    const platform = platformSelect instanceof HTMLSelectElement ? platformSelect.value : "";
    if (query) list = list.filter((p) => `${p.name} ${p.platform}`.toLowerCase().includes(query));
    if (platform) list = list.filter((p) => p.platform === platform);
    if (onlyAvailable instanceof HTMLInputElement && onlyAvailable.checked) list = list.filter((p) => p.available);

    if (counter) counter.textContent = `${list.length} produk`;
    if (!list.length) return message("Produk tidak ditemukan. Coba kata kunci atau filter lain.");
    container.replaceChildren(...list.slice(0, limit).map(createCard));
  }

  function setupFilters() {
    if (platformSelect instanceof HTMLSelectElement) {
      const platforms = [...new Set(products.map((p) => p.platform).filter(Boolean))].sort();
      platforms.forEach((name) => platformSelect.append(new Option(name, name)));
      platformSelect.hidden = platforms.length === 0;
      platformSelect.addEventListener("change", render);
    }
    if (search) search.addEventListener("input", render);
    if (onlyAvailable) onlyAvailable.addEventListener("change", render);
  }

  const source = container.getAttribute("data-src");
  if (!source) return message("Sumber data produk belum ditentukan.");

  fetch(source)
    .then((res) => {
      if (!res.ok) throw new Error(String(res.status));
      return res.json();
    })
    .then((rows) => {
      if (!Array.isArray(rows)) throw new Error("format");
      products = rows
        .map((row, index) => ({
          index,
          id: text(row.ID),
          name: text(row.Nama_Produk),
          availability: text(row.Availability),
          available: text(row.Availability).toLowerCase() === "tersedia",
          url: text(row.URL),
          platform: text(row.Platform),
        }))
        .filter((p) => p.name);
      setupFilters();
      render();
    })
    .catch(() => message("Produk belum dapat dimuat. Pastikan gallery_produk.json tersedia dan halaman dibuka lewat server."));
})();
