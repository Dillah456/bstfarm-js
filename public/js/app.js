"use strict";

function initFarmDashboard() {
  const root = document.querySelector("[data-farm-dashboard]");
  if (!root) return;

  const endpoint = "/officials/api/perkebunan/pohon";
  const tbody = root.querySelector("[data-tree-table]");
  const search = root.querySelector("[data-tree-search]");
  const statusFilter = root.querySelector("[data-tree-status]");
  const message = root.querySelector("[data-farm-message]");
  const dialog = document.querySelector("[data-tree-dialog]");
  const form = document.querySelector("[data-tree-form]");
  const formMessage = document.querySelector("[data-tree-form-message]");
  const scanDialog = document.querySelector("[data-scan-dialog]");
  const scanVideo = document.querySelector("[data-scan-video]");
  const scanStatus = document.querySelector("[data-scan-status]");
  let pohon = [];
  let cameraStream = null;
  let scanFrame = 0;
  let scanning = false;
  let searchTimer = 0;

  const setMessage = (target, text, success = false) => {
    if (!target) return;
    target.textContent = text;
    target.classList.toggle("feedback-success", success);
  };

  async function request(url, options = {}) {
    const response = await fetch(url, options);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Permintaan tidak berhasil.");
    return data;
  }

  function cell(row, value) {
    const td = document.createElement("td");
    td.textContent = value === null || value === undefined || value === "" ? "-" : String(value);
    row.append(td);
    return td;
  }

  function renderRows(rows) {
    tbody.replaceChildren();
    if (!rows.length) {
      const row = document.createElement("tr");
      const empty = document.createElement("td");
      empty.colSpan = 8;
      empty.textContent = "Tidak ada data pohon untuk filter ini.";
      row.append(empty);
      tbody.append(row);
      return;
    }

    rows.forEach((tree) => {
      const row = document.createElement("tr");
      cell(row, tree.id);
      cell(row, tree.nama_varietas);
      const status = cell(row, tree.status);
      status.textContent = "";
      const badge = document.createElement("span");
      badge.className = `badge ${tree.status === "Sehat" ? "badge-green" : tree.status === "Sakit" ? "status-sick" : "status-dead"}`;
      badge.textContent = tree.status;
      status.append(badge);
      cell(row, tree.tinggi);
      cell(row, tree.lingkar_dahan);
      cell(row, tree.ph);
      cell(row, tree.kelembapan);
      const action = document.createElement("td");
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "tree-edit-button";
      edit.dataset.treeEditId = tree.id;
      edit.textContent = "Ubah";
      action.append(edit);
      row.append(action);
      tbody.append(row);
    });
  }

  function renderSummary(summary) {
    const counts = summary.perStatus || {};
    const total = Number(summary.total || 0);
    const healthy = Number(counts.Sehat || 0);
    const sick = Number(counts.Sakit || 0);
    const dead = Number(counts.Mati || 0);
    root.querySelector("[data-stat-total]").textContent = total.toLocaleString("id-ID");
    root.querySelector("[data-stat-healthy]").textContent = healthy.toLocaleString("id-ID");
    root.querySelector("[data-stat-sick]").textContent = sick.toLocaleString("id-ID");
    root.querySelector("[data-stat-dead]").textContent = dead.toLocaleString("id-ID");
    root.querySelector("[data-legend-healthy]").textContent = healthy.toLocaleString("id-ID");
    root.querySelector("[data-legend-sick]").textContent = sick.toLocaleString("id-ID");
    root.querySelector("[data-legend-dead]").textContent = dead.toLocaleString("id-ID");
    const healthyPercent = total ? Math.round((healthy / total) * 100) : 0;
    root.querySelector("[data-health-percent]").textContent = `${healthyPercent}%`;
    const healthyEnd = total ? (healthy / total) * 100 : 0;
    const sickEnd = total ? healthyEnd + (sick / total) * 100 : 0;
    root.querySelector("[data-health-donut]").style.background =
      `conic-gradient(#38835c 0 ${healthyEnd}%, #e1ae4f ${healthyEnd}% ${sickEnd}%, #d9806c ${sickEnd}% 100%)`;
  }

  async function loadTrees() {
    setMessage(message, "");
    const params = new URLSearchParams();
    if (search.value.trim()) params.set("q", search.value.trim());
    if (statusFilter.value) params.set("status", statusFilter.value);
    try {
      const data = await request(`${endpoint}?${params.toString()}`);
      pohon = data.pohon;
      renderSummary(data.ringkasan);
      renderRows(data.pohon);
    } catch (error) {
      pohon = [];
      renderRows([]);
      setMessage(message, `Gagal memuat data pohon: ${error.message}`);
    }
  }

  function openForm(tree = null) {
    form.reset();
    form.elements.namedItem("id").value = tree ? tree.id : "";
    if (tree) {
      for (const key of ["nama_varietas", "status", "lingkar_dahan", "tinggi", "ph", "kelembapan", "dokumentasi", "longitude", "lattitude"]) {
        form.elements.namedItem(key).value = tree[key] ?? "";
      }
    }
    document.querySelector("#tree-dialog-title").textContent = tree ? `Ubah pohon #${tree.id}` : "Tambah pohon";
    setMessage(formMessage, "");
    dialog.showModal();
  }

  function stopCamera() {
    scanning = false;
    if (scanFrame) cancelAnimationFrame(scanFrame);
    scanFrame = 0;
    if (cameraStream) cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
    scanVideo.srcObject = null;
  }

  function idDariQr(text) {
    const value = String(text || "").trim();
    if (/^\d+$/.test(value)) return value;
    try {
      const parsed = new URL(value);
      const id = parsed.searchParams.get("id");
      if (id && /^\d+$/.test(id)) return id;
      const match = parsed.pathname.match(/\/(\d+)\/?$/);
      if (match) return match[1];
    } catch {
      const match = value.match(/(?:pohon|tree)[/: ]+(\d+)/i);
      if (match) return match[1];
    }
    return null;
  }

  async function frameScan(detector) {
    if (!scanning) return;
    try {
      const codes = await detector.detect(scanVideo);
      if (codes.length) {
        const id = idDariQr(codes[0].rawValue);
        if (id) {
          scanning = false;
          stopCamera();
          scanDialog.close();
          search.value = id;
          statusFilter.value = "";
          await loadTrees();
          return;
        }
        setMessage(scanStatus, "QR terbaca, tetapi tidak berisi ID pohon numerik.");
      }
      scanFrame = requestAnimationFrame(() => frameScan(detector));
    } catch (error) {
      stopCamera();
      setMessage(scanStatus, `Pemindaian gagal: ${error.message}. Masukkan ID secara manual.`);
    }
  }

  async function startScan() {
    scanDialog.showModal();
    setMessage(scanStatus, "Meminta akses kamera...");
    if (!("BarcodeDetector" in window) || !navigator.mediaDevices?.getUserMedia) {
      setMessage(scanStatus, "Pemindaian kamera tidak didukung browser ini. Masukkan ID pohon secara manual.");
      return;
    }
    try {
      const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
      cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      scanVideo.srcObject = cameraStream;
      await scanVideo.play();
      setMessage(scanStatus, "Arahkan kamera ke kode QR yang berisi ID pohon.");
      scanning = true;
      frameScan(detector);
    } catch (error) {
      stopCamera();
      setMessage(scanStatus, `Kamera tidak dapat dibuka: ${error.message}. Masukkan ID secara manual.`);
    }
  }

  function csvCell(value) {
    let text = String(value ?? "");
    if (/^[=+\-@]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  }

  root.querySelector('[data-action="add-tree"]').addEventListener("click", () => openForm());
  root.querySelector('[data-action="reload-trees"]').addEventListener("click", loadTrees);
  root.querySelector('[data-action="export-trees"]').addEventListener("click", () => {
    const columns = ["id", "nama_varietas", "status", "lingkar_dahan", "tinggi", "ph", "kelembapan", "dokumentasi", "longitude", "lattitude"];
    const lines = [columns.join(","), ...pohon.map((tree) => columns.map((key) => csvCell(tree[key])).join(","))];
    const file = new Blob(["\uFEFF", lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "data-pohon.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  });
  root.querySelector('[data-action="scan"]').addEventListener("click", startScan);
  search.addEventListener("input", () => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(loadTrees, 250);
  });
  statusFilter.addEventListener("change", loadTrees);

  tbody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tree-edit-id]");
    if (!button) return;
    const tree = pohon.find((item) => String(item.id) === button.dataset.treeEditId);
    if (tree) openForm(tree);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setMessage(formMessage, "Menyimpan...");
    const values = Object.fromEntries(new FormData(form));
    const id = values.id;
    delete values.id;
    try {
      await request(id ? `${endpoint}/${encodeURIComponent(id)}` : endpoint, {
        method: id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      dialog.close();
      await loadTrees();
      setMessage(message, id ? `Data pohon #${id} berhasil diperbarui.` : "Pohon berhasil ditambahkan.", true);
    } catch (error) {
      setMessage(formMessage, `Gagal menyimpan: ${error.message}`);
    }
  });

  document.querySelectorAll("[data-dialog-close]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  scanDialog.addEventListener("close", stopCamera);
  scanDialog.addEventListener("click", (event) => {
    if (event.target === scanDialog) scanDialog.close();
  });
  document.querySelector("[data-scan-manual-form]").addEventListener("submit", async (event) => {
    event.preventDefault();
    const id = new FormData(event.currentTarget).get("id").trim();
    if (!/^\d+$/.test(id)) {
      setMessage(scanStatus, "ID pohon harus berupa angka.");
      return;
    }
    scanDialog.close();
    search.value = id;
    statusFilter.value = "";
    await loadTrees();
  });
  document.querySelector("[data-geolocate]").addEventListener("click", () => {
    if (!navigator.geolocation) {
      setMessage(formMessage, "Browser tidak menyediakan layanan lokasi.");
      return;
    }
    setMessage(formMessage, "Mendapatkan lokasi...");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        form.elements.namedItem("longitude").value = coords.longitude.toFixed(8);
        form.elements.namedItem("lattitude").value = coords.latitude.toFixed(8);
        setMessage(formMessage, "Lokasi berhasil diisi.", true);
      },
      (error) => setMessage(formMessage, `Lokasi tidak tersedia: ${error.message}`),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  });

  loadTrees();
}

function initializeApp() {
  const page = document.body.dataset.page;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === page) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  const sidebar = document.getElementById("site-sidebar");
  const publicNav = document.getElementById("public-nav");
  document.querySelectorAll("[data-menu-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      if (sidebar) sidebar.classList.toggle("open");
      if (publicNav) publicNav.classList.toggle("open");
    });
  });

  document.querySelectorAll("[data-table-search]").forEach((input) => {
    input.addEventListener("input", () => {
      const table = input.closest(".table-panel")?.querySelector("tbody");
      if (!table) return;
      const query = input.value.trim().toLocaleLowerCase("id");
      table.querySelectorAll("tr").forEach((row) => {
        row.hidden = !row.textContent.toLocaleLowerCase("id").includes(query);
      });
    });
  });

  document.querySelectorAll('[data-action="print"]').forEach((button) => {
    button.addEventListener("click", () => window.print());
  });
  if (!document.querySelector("[data-farm-dashboard]")) {
    document.querySelectorAll('[data-action="scan"]').forEach((button) => {
      button.addEventListener("click", () => {
        window.alert("Simulasi scan QR: fitur kamera belum aktif pada halaman ini.");
      });
    });
  }

  const idForm = document.querySelector("[data-id-form]");
  if (idForm) {
    idForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(idForm);
      const treeId = String(formData.get("treeId") || "").trim();
      const message = idForm.querySelector("[data-form-message]");
      if (message) {
        message.textContent = treeId
          ? `Mode demo: pencarian untuk ${treeId} tidak terhubung ke database.`
          : "Masukkan ID pohon untuk melanjutkan.";
      }
    });
  }

  const passwordInput = document.getElementById("password");
  const passwordToggle = document.querySelector("[data-password-toggle]");
  if (passwordInput && passwordToggle) {
    passwordToggle.addEventListener("click", () => {
      const visible = passwordInput.type === "password";
      passwordInput.type = visible ? "text" : "password";
      passwordToggle.setAttribute("aria-label", visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
    });
  }

  const loginForm = document.querySelector("[data-login-form]");
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = loginForm.querySelector("[data-login-message]");
      if (message) {
        message.textContent = "Formulir valid. Login tidak dilakukan karena halaman ini tidak terhubung ke server.";
        message.classList.add("feedback-success");
      }
    });
  }

  document.querySelectorAll('[data-action="forgot"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const message = document.querySelector("[data-login-message]");
      if (message) message.textContent = "Hubungi administrator untuk bantuan akses. Fitur pemulihan belum aktif.";
    });
  });

  initFarmDashboard();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp, { once: true });
} else {
  initializeApp();
}
