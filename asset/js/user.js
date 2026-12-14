"use strict";

// Manajemen user: muat daftar dari API, tambah/ubah/hapus, dan pratinjau payload.
document.addEventListener("DOMContentLoaded", () => {
  const API = "api/users";
  const form = document.querySelector("[data-user-form]");
  if (!form) return;

  const preview = document.querySelector("[data-user-preview]");
  const message = form.querySelector("[data-user-message]");
  const submit = form.querySelector("[data-user-submit]");
  const cancel = form.querySelector("[data-user-cancel]");
  const reset = form.querySelector("[data-user-reset]");
  const copy = form.querySelector("[data-user-copy]");
  const formTitle = document.querySelector("[data-user-form-title]");
  const passwordLabel = document.querySelector("[data-user-password-label]");
  const methodLabel = document.querySelector("[data-user-method]");
  const endpointLabel = document.querySelector("[data-user-endpoint]");
  const empty = document.querySelector("[data-user-empty]");
  const tableWrap = document.querySelector("[data-user-table]");
  const rows = document.querySelector("[data-user-rows]");
  const refresh = document.querySelector("[data-user-refresh]");
  const stats = {
    total: document.querySelector('[data-user-stat="total"]'),
    aktif: document.querySelector('[data-user-stat="aktif"]'),
    admin: document.querySelector('[data-user-stat="admin"]'),
  };

  const ROLE_LABEL = { superadmin: "Superadmin", admin: "Admin", petugas: "Petugas" };
  const ROLE_BADGE = { superadmin: "badge-blue", admin: "badge-green", petugas: "badge-gray" };
  const STATUS_BADGE = { aktif: "badge-green", nonaktif: "badge-red" };

  let data = [];
  let editId = null;

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const pesan = (teks, sukses = false) => {
    if (!message) return;
    message.textContent = teks;
    message.classList.toggle("feedback-success", sukses);
  };

  const bacaPayload = () => {
    const payload = {};
    form.querySelectorAll("[data-user-key]").forEach((input) => {
      payload[input.dataset.userKey] = String(input.value ?? "").trim();
    });
    if (editId !== null && !payload.password) delete payload.password;
    return payload;
  };

  const terapkanMode = () => {
    const mengubah = editId !== null;
    if (submit) submit.textContent = mengubah ? "Perbarui user" : "Tambah user";
    if (formTitle) formTitle.textContent = mengubah ? `Ubah user #${editId}` : "Tambah user";
    if (cancel) cancel.hidden = !mengubah;
    if (methodLabel) methodLabel.textContent = mengubah ? "PUT" : "POST";
    if (endpointLabel) endpointLabel.textContent = mengubah ? `${API}/${editId}` : API;
    if (passwordLabel) passwordLabel.textContent = mengubah ? "Password baru (opsional)" : "Password";
    const password = form.elements.password;
    if (password) {
      password.required = !mengubah;
      password.placeholder = mengubah ? "Kosongkan bila tidak diubah" : "Minimal 8 karakter";
    }
  };

  const pratinjau = () => {
    const payload = bacaPayload();
    const tampil = { ...payload };
    if (tampil.password) tampil.password = "••••••••";
    if (preview) preview.textContent = JSON.stringify(tampil, null, 2);
  };

  const isiForm = (user) => {
    editId = user.id;
    form.elements.nama.value = user.nama ?? "";
    form.elements.username.value = user.username ?? "";
    form.elements.email.value = user.email ?? "";
    form.elements.role.value = user.role ?? "petugas";
    form.elements.status.value = user.status ?? "aktif";
    form.elements.password.value = "";
    terapkanMode();
    pratinjau();
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    pesan(`Data user #${user.id} dimuat ke form. Perubahan dikirim lewat PUT ${API}/${user.id}.`);
  };

  const gambarBaris = (user) => {
    const role = ROLE_LABEL[user.role] ?? user.role;
    const roleBadge = ROLE_BADGE[user.role] ?? "badge-gray";
    const statusBadge = STATUS_BADGE[user.status] ?? "badge-gray";
    return `<tr>
      <td><b>#${esc(user.id)}</b></td>
      <td><b>${esc(user.nama)}</b><small>${esc(user.email || "tanpa email")}</small></td>
      <td>${esc(user.username)}</td>
      <td>${esc(user.email || "—")}</td>
      <td><span class="badge ${roleBadge}">${esc(role)}</span></td>
      <td><span class="badge ${statusBadge}">${esc(user.status)}</span></td>
      <td><div class="akun-actions"><button type="button" data-user-edit="${esc(user.id)}">Ubah</button><button type="button" class="danger" data-user-delete="${esc(user.id)}">Hapus</button></div></td>
    </tr>`;
  };

  const render = () => {
    const total = data.length;
    const aktif = data.filter((u) => u.status === "aktif").length;
    const admin = data.filter((u) => u.role === "admin" || u.role === "superadmin").length;
    if (stats.total) stats.total.textContent = String(total);
    if (stats.aktif) stats.aktif.textContent = String(aktif);
    if (stats.admin) stats.admin.textContent = String(admin);

    if (!total) {
      if (tableWrap) tableWrap.hidden = true;
      if (empty) {
        empty.hidden = false;
        empty.textContent = "Belum ada user. Tambahkan akun pertama lewat form di atas.";
      }
      return;
    }
    if (empty) empty.hidden = true;
    if (tableWrap) tableWrap.hidden = false;
    if (rows) rows.innerHTML = data.map(gambarBaris).join("");
  };

  const alasanGagal = (error) => error instanceof TypeError
    ? "server API belum aktif atau halaman dibuka tanpa server"
    : error.message;

  const muatUser = async () => {
    if (empty) {
      empty.hidden = false;
      empty.textContent = "Memuat data user…";
    }
    try {
      const respons = await fetch(API, { headers: { Accept: "application/json" } });
      const hasil = await respons.json().catch(() => null);
      if (!respons.ok) throw new Error(hasil?.error || `Server menolak permintaan (${respons.status})`);
      data = Array.isArray(hasil) ? hasil : [];
      render();
    } catch (error) {
      render();
      pesan(`Gagal memuat user dari database: ${alasanGagal(error)}`);
      if (!data.length && empty) empty.textContent = "Daftar user belum dapat dimuat dari database.";
    }
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const payload = bacaPayload();
    const mengubah = editId !== null;
    const url = mengubah ? `${API}/${editId}` : API;
    const method = mengubah ? "PUT" : "POST";
    pesan(`Mengirim ${method} ${url} …`);

    try {
      const respons = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const hasil = await respons.json().catch(() => null);
      if (!respons.ok) throw new Error(hasil?.error || `Server menolak payload (${respons.status})`);
      pesan(mengubah
        ? `User #${editId} berhasil diperbarui.`
        : `User ${hasil?.username ?? ""} berhasil ditambahkan.`, true);
      form.reset();
      await muatUser();
    } catch (error) {
      pesan(`Gagal menyimpan user: ${alasanGagal(error)}`);
    }
  });

  form.addEventListener("reset", () => {
    window.setTimeout(() => {
      editId = null;
      terapkanMode();
      pratinjau();
      pesan("");
    }, 0);
  });

  if (cancel) {
    cancel.addEventListener("click", () => {
      form.reset();
      pesan("Perubahan dibatalkan.");
    });
  }

  if (reset) {
    reset.addEventListener("click", () => pesan("Form dikosongkan."));
  }

  if (copy) {
    copy.addEventListener("click", async () => {
      const payload = bacaPayload();
      try {
        await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
        pesan(payload.password
          ? "Payload JSON (termasuk password) disalin ke papan klip."
          : "Payload JSON disalin ke papan klip.", true);
      } catch {
        pesan("Penyalinan otomatis gagal; salin manual dari panel pratinjau JSON.");
      }
    });
  }

  form.querySelectorAll("[data-user-key]").forEach((input) => {
    input.addEventListener("input", pratinjau);
    input.addEventListener("change", pratinjau);
  });

  if (rows) {
    rows.addEventListener("click", async (event) => {
      const tombolUbah = event.target.closest("[data-user-edit]");
      const tombolHapus = event.target.closest("[data-user-delete]");

      if (tombolUbah) {
        const user = data.find((u) => String(u.id) === String(tombolUbah.dataset.userEdit));
        if (user) isiForm(user);
        return;
      }

      if (tombolHapus) {
        const id = tombolHapus.dataset.userDelete;
        if (!window.confirm(`Hapus user #${id}? Tindakan ini tidak bisa dibatalkan.`)) return;
        try {
          const respons = await fetch(`${API}/${id}`, { method: "DELETE", headers: { Accept: "application/json" } });
          const hasil = await respons.json().catch(() => null);
          if (!respons.ok) throw new Error(hasil?.error || `Server menolak permintaan (${respons.status})`);
          pesan(`User #${id} berhasil dihapus.`, true);
          if (String(editId) === String(id)) form.reset();
          await muatUser();
        } catch (error) {
          pesan(`Gagal menghapus: ${alasanGagal(error)}`);
        }
      }
    });
  }

  if (refresh) refresh.addEventListener("click", muatUser);

  terapkanMode();
  pratinjau();
  muatUser();
});
