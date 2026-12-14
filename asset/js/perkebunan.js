"use strict";

// Dashboard pohon: seluruh data, statistik, grafik, dan CRUD memakai API
// /api/pohon yang membaca/menulis tabel MySQL `pohon`.
document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-pohon-dashboard]");
  if (!root) return;

  const API = "api/pohon";
  const dialog = document.querySelector("[data-pohon-dialog]");
  const form = document.querySelector("[data-pohon-form]");
  const dialogTitle = document.querySelector("[data-pohon-dialog-title]");
  const submit = document.querySelector("[data-pohon-submit]");
  const formMessage = document.querySelector("[data-pohon-form-message]");
  const message = document.querySelector("[data-pohon-message]");
  const chart = document.querySelector("[data-pohon-chart]");
  const chartMode = document.querySelector("[data-pohon-chart-mode]");
  const chartSubtitle = document.querySelector("[data-pohon-chart-subtitle]");
  const chartLegend = document.querySelector("[data-pohon-chart-legend]");
  const chartTotal = document.querySelector("[data-pohon-chart-total]");
  const chartCaption = document.querySelector("[data-pohon-chart-caption]");
  const donut = document.querySelector("[data-pohon-donut]");
  const donutValue = document.querySelector("[data-pohon-donut-value]");
  const table = document.querySelector("[data-pohon-table]");
  const rows = document.querySelector("[data-pohon-rows]");
  const empty = document.querySelector("[data-pohon-empty]");
  const search = document.querySelector("[data-pohon-search]");
  const filter = document.querySelector("[data-pohon-filter]");
  const tableCount = document.querySelector("[data-pohon-table-count]");
  const refresh = document.querySelector("[data-pohon-refresh]");
  const addButton = document.querySelector("[data-pohon-add]");

  const STATUS = ["Sehat", "Sakit", "Mati"];
  const WARNA = { Sehat: "#38835c", Sakit: "#d9806c", Mati: "#9aa39c" };
  const BADGE = { Sehat: "badge-green", Sakit: "badge-amber", Mati: "badge-red" };
  const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  let pohon = [];
  let ringkasan = { total: 0, perStatus: { Sehat: 0, Sakit: 0, Mati: 0 } };
  let grafik = { perStatus: [], perVarietas: [], perBulan: [] };
  let modeGrafik = "varietas";
  let editId = null;

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const angka = (value, satuan = "") => {
    if (value === null || value === undefined || value === "") return "—";
    const hasil = Number(value).toLocaleString("id-ID", { maximumFractionDigits: 2 });
    return satuan ? `${hasil} ${satuan}` : hasil;
  };

  const tanggal = (value) => {
    if (!value) return "—";
    const bagian = String(value).slice(0, 10).split("-");
    if (bagian.length !== 3) return String(value);
    return `${Number(bagian[2])} ${BULAN[Number(bagian[1]) - 1] ?? bagian[1]} ${bagian[0]}`;
  };

  const labelBulan = (value) => {
    const bagian = String(value ?? "").split("-");
    return bagian.length === 2 ? BULAN[Number(bagian[1]) - 1] ?? value : value;
  };

  const pesan = (teks, sukses = false) => {
    if (!message) return;
    message.textContent = teks;
    message.classList.toggle("feedback-success", sukses);
  };

  const pesanForm = (teks, sukses = false) => {
    if (!formMessage) return;
    formMessage.textContent = teks;
    formMessage.classList.toggle("feedback-success", sukses);
  };

  const alasanGagal = (error) => error instanceof TypeError
    ? "server API belum aktif atau halaman dibuka tanpa server"
    : error.message;

  function renderStatistik() {
    const total = Number(ringkasan.total) || 0;
    const perStatus = ringkasan.perStatus ?? {};
    const totalEl = document.querySelector('[data-pohon-stat="total"]');
    if (totalEl) totalEl.textContent = angka(total);

    for (const status of STATUS) {
      const jumlah = Number(perStatus[status]) || 0;
      const el = document.querySelector(`[data-pohon-stat="${status}"]`);
      if (el) el.textContent = angka(jumlah);
      const share = document.querySelector(`[data-pohon-share="${status}"]`);
      if (share) share.textContent = total ? `${Math.round((jumlah / total) * 1000) / 10}%` : "0%";
    }
  }

  function renderDonut() {
    const total = Number(ringkasan.total) || 0;
    const perStatus = ringkasan.perStatus ?? {};
    let mulai = 0;
    const potongan = [];

    for (const status of STATUS) {
      const jumlah = Number(perStatus[status]) || 0;
      const porsi = total ? (jumlah / total) * 100 : 0;
      if (porsi > 0) potongan.push(`${WARNA[status]} ${mulai}% ${mulai + porsi}%`);
      mulai += porsi;
      const el = document.querySelector(`[data-pohon-legend="${status}"]`);
      if (el) el.textContent = angka(jumlah);
    }

    if (donut) donut.style.background = potongan.length
      ? `conic-gradient(${potongan.join(", ")})`
      : "#eef1ee";
    if (donutValue) {
      const sehat = Number(perStatus.Sehat) || 0;
      donutValue.textContent = total ? `${Math.round((sehat / total) * 100)}%` : "0%";
    }
  }

  function renderGrafik() {
    if (!chart) return;
    const sumber = modeGrafik === "bulan" ? grafik.perBulan : grafik.perVarietas;
    const data = Array.isArray(sumber) ? sumber.slice() : [];
    const tampil = modeGrafik === "bulan"
      ? data.sort((a, b) => String(a.bulan).localeCompare(String(b.bulan))).slice(-6)
      : data.sort((a, b) => Number(b.jumlah) - Number(a.jumlah)).slice(0, 6);
    const maksimal = Math.max(0, ...tampil.map((item) => Number(item.jumlah) || 0));

    chart.replaceChildren();
    if (chartSubtitle) {
      chartSubtitle.textContent = modeGrafik === "bulan"
        ? "Jumlah pohon per bulan tanam · data MySQL"
        : "Jumlah pohon per varietas · data MySQL";
    }
    if (chartLegend) chartLegend.textContent = modeGrafik === "bulan" ? "Pohon ditanam" : "Jumlah pohon";
    if (chartCaption) chartCaption.textContent = modeGrafik === "bulan" ? "pohon pada periode tampil" : "pohon pada varietas tampil";

    if (!tampil.length) {
      const kosong = document.createElement("p");
      kosong.className = "chart-empty";
      kosong.textContent = "Belum ada data pohon untuk digrafikkan.";
      chart.append(kosong);
      if (chartTotal) chartTotal.textContent = "0";
      return;
    }

    for (const item of tampil) {
      const jumlah = Number(item.jumlah) || 0;
      const baris = document.createElement("div");
      baris.className = "chart-row";

      const batang = document.createElement("div");
      batang.className = "single-bar";
      batang.style.height = `${maksimal ? Math.max(8, Math.round((jumlah / maksimal) * 100)) : 8}%`;
      batang.title = `${modeGrafik === "bulan" ? labelBulan(item.bulan) : item.nama_varietas}: ${jumlah} pohon`;

      const label = document.createElement("span");
      label.textContent = modeGrafik === "bulan" ? labelBulan(item.bulan) : (item.nama_varietas ?? "-");
      label.title = label.textContent;

      baris.append(batang, label);
      chart.append(baris);
    }

    if (chartTotal) {
      chartTotal.textContent = angka(tampil.reduce((total, item) => total + (Number(item.jumlah) || 0), 0));
    }
  }

  function daftarTampil() {
    const kata = String(search?.value ?? "").trim().toLocaleLowerCase("id");
    const status = String(filter?.value ?? "").trim();
    return pohon.filter((item) => {
      if (status && item.status !== status) return false;
      if (!kata) return true;
      return `${item.id} ${item.nama_varietas} ${item.status} ${item.dokumentasi ?? ""}`
        .toLocaleLowerCase("id")
        .includes(kata);
    });
  }

  function gambarBaris(item) {
    return `<tr>
      <td><b>#${esc(item.id)}</b><small>dibuat ${esc(tanggal(item.created_at))}</small></td>
      <td><b>${esc(item.nama_varietas)}</b><small>${esc(item.dokumentasi || "tanpa dokumentasi")}</small></td>
      <td><span class="badge ${BADGE[item.status] ?? "badge-gray"}">${esc(item.status)}</span></td>
      <td>${esc(angka(item.lingkar_dahan, "cm"))}</td>
      <td>${esc(angka(item.tinggi, "m"))}</td>
      <td>${esc(angka(item.ph))}</td>
      <td>${esc(angka(item.kelembapan, "%"))}</td>
      <td>${esc(tanggal(item.updated_at))}</td>
      <td><div class="akun-actions"><button type="button" data-pohon-edit="${esc(item.id)}">Ubah</button><button type="button" class="danger" data-pohon-delete="${esc(item.id)}">Hapus</button></div></td>
    </tr>`;
  }

  function renderTabel() {
    const tampil = daftarTampil();
    if (tableCount) tableCount.textContent = angka(tampil.length);
    if (!rows) return;

    if (!pohon.length) {
      rows.replaceChildren();
      if (table) table.hidden = true;
      if (empty) {
        empty.hidden = false;
        empty.textContent = "Belum ada data pohon di tabel MySQL. Klik “Tambah pohon” untuk mengisi data pertama.";
      }
      return;
    }

    if (!tampil.length) {
      rows.replaceChildren();
      if (table) table.hidden = true;
      if (empty) {
        empty.hidden = false;
        empty.textContent = "Tidak ada pohon yang cocok dengan pencarian atau filter status.";
      }
      return;
    }

    if (empty) empty.hidden = true;
    if (table) table.hidden = false;
    rows.innerHTML = tampil.map(gambarBaris).join("");
  }

  function render() {
    renderStatistik();
    renderDonut();
    renderGrafik();
    renderTabel();
  }

  async function muat() {
    pesan("Memuat data pohon dari MySQL…");
    if (empty) {
      empty.hidden = false;
      empty.textContent = "Memuat data pohon dari database…";
    }
    if (table) table.hidden = true;
    try {
      const respons = await fetch(API, { headers: { Accept: "application/json" } });
      const hasil = await respons.json().catch(() => null);
      if (!respons.ok) throw new Error(hasil?.error || `Server menolak permintaan (${respons.status})`);

      pohon = Array.isArray(hasil?.pohon) ? hasil.pohon : [];
      ringkasan = hasil?.ringkasan ?? { total: 0, perStatus: { Sehat: 0, Sakit: 0, Mati: 0 } };
      grafik = hasil?.grafik ?? { perStatus: [], perVarietas: [], perBulan: [] };
      render();
      pesan(`${pohon.length} pohon dimuat dari tabel MySQL.`, true);
    } catch (error) {
      pohon = [];
      ringkasan = { total: 0, perStatus: { Sehat: 0, Sakit: 0, Mati: 0 } };
      grafik = { perStatus: [], perVarietas: [], perBulan: [] };
      render();
      pesan(`Gagal memuat data pohon dari database: ${alasanGagal(error)}`);
      if (empty) {
        empty.hidden = false;
        empty.textContent = "Data pohon belum dapat dimuat dari database MySQL.";
      }
    }
  }

  function isiForm(item = null) {
    if (!form) return;
    editId = item ? item.id : null;
    form.reset();
    form.elements.nama_varietas.value = item?.nama_varietas ?? "";
    form.elements.status.value = item?.status ?? "Sehat";

    for (const nama of ["lingkar_dahan", "tinggi", "ph", "kelembapan", "longitude", "lattitude"]) {
      const nilai = item?.[nama];
      form.elements[nama].value = nilai === null || nilai === undefined ? "" : nilai;
    }
    form.elements.dokumentasi.value = item?.dokumentasi ?? "";

    if (dialogTitle) dialogTitle.textContent = item ? `Ubah pohon #${item.id}` : "Tambah pohon";
    if (submit) submit.textContent = item ? "Perbarui pohon" : "Simpan pohon";
    pesanForm("");
  }

  function bukaForm(item = null) {
    isiForm(item);
    if (dialog?.showModal) dialog.showModal();
  }

  function tutupForm() {
    if (dialog?.open) dialog.close();
    editId = null;
  }

  function bacaPayload() {
    const payload = {};
    for (const nama of [
      "nama_varietas", "status", "lingkar_dahan", "tinggi", "ph",
      "kelembapan", "longitude", "lattitude", "dokumentasi",
    ]) {
      payload[nama] = String(form.elements[nama].value ?? "").trim();
    }
    return payload;
  }

  addButton?.addEventListener("click", () => bukaForm());
  refresh?.addEventListener("click", muat);
  chartMode?.addEventListener("change", () => {
    modeGrafik = chartMode.value;
    renderGrafik();
  });
  search?.addEventListener("input", renderTabel);
  filter?.addEventListener("change", renderTabel);

  document.querySelectorAll("[data-pohon-close]").forEach((tombol) => {
    tombol.addEventListener("click", tutupForm);
  });

  dialog?.addEventListener("close", () => {
    editId = null;
  });

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const mengubah = editId !== null;
    const url = mengubah ? `${API}/${editId}` : API;
    const method = mengubah ? "PATCH" : "POST";
    pesanForm(`Mengirim ${method} ${url} …`);

    try {
      const respons = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(bacaPayload()),
      });
      const hasil = await respons.json().catch(() => null);
      if (!respons.ok) throw new Error(hasil?.error || `Server menolak payload (${respons.status})`);

      const nama = hasil?.nama_varietas ?? form.elements.nama_varietas.value.trim();
      tutupForm();
      await muat();
      pesan(mengubah
        ? `Pohon ${nama} berhasil diperbarui di MySQL.`
        : `Pohon ${nama} berhasil ditambahkan ke MySQL.`, true);
    } catch (error) {
      pesanForm(`Gagal menyimpan pohon: ${alasanGagal(error)}`);
    }
  });

  rows?.addEventListener("click", async (event) => {
    const tombolUbah = event.target.closest("[data-pohon-edit]");
    const tombolHapus = event.target.closest("[data-pohon-delete]");

    if (tombolUbah) {
      const item = pohon.find((baris) => String(baris.id) === String(tombolUbah.dataset.pohonEdit));
      if (item) bukaForm(item);
      return;
    }

    if (tombolHapus) {
      const id = tombolHapus.dataset.pohonDelete;
      const item = pohon.find((baris) => String(baris.id) === String(id));
      const nama = item?.nama_varietas ?? `#${id}`;
      if (!window.confirm(`Hapus pohon ${nama} (#${id})? Tindakan ini tidak bisa dibatalkan.`)) return;

      try {
        const respons = await fetch(`${API}/${id}`, {
          method: "DELETE",
          headers: { Accept: "application/json" },
        });
        const hasil = await respons.json().catch(() => null);
        if (!respons.ok) throw new Error(hasil?.error || `Server menolak permintaan (${respons.status})`);
        if (String(editId) === String(id)) tutupForm();
        await muat();
        pesan(`Pohon ${nama} (#${id}) berhasil dihapus dari MySQL.`, true);
      } catch (error) {
        pesan(`Gagal menghapus pohon: ${alasanGagal(error)}`);
      }
    }
  });

  render();
  muat();
});
