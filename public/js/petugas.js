"use strict";

function initTaskDashboard() {
  const root = document.querySelector("[data-task-dashboard]");
  if (!root || root.dataset.initialized === "true") return;
  root.dataset.initialized = "true";

  const endpoint = "/officials/api/petugas/tugas";
  const dateInput = root.querySelector("[data-task-date]");
  const list = root.querySelector("[data-task-list]");
  const count = root.querySelector("[data-task-count]");
  const message = root.querySelector("[data-task-message]");
  const dialog = document.querySelector("[data-task-dialog]");
  const form = document.querySelector("[data-task-form]");
  const formMessage = document.querySelector("[data-task-form-message]");
  let tugas = [];

  const hariIni = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
  const setMessage = (target, text, success = false) => {
    target.textContent = text;
    target.classList.toggle("feedback-success", success);
  };
  const labelStatus = (status) => ({
    MENUNGGU: "Menunggu",
    BERJALAN: "Berjalan",
    SELESAI: "Selesai",
    TERTUNDA: "Tertunda",
    DIBATALKAN: "Dibatalkan",
  }[status] || status);

  async function request(url, options = {}) {
    const response = await fetch(url, options);
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Permintaan tidak berhasil.");
    return result;
  }

  function render(rows) {
    list.replaceChildren();
    count.textContent = `${rows.length} jadwal`;
    if (!rows.length) {
      const empty = document.createElement("p");
      empty.className = "task-empty";
      empty.textContent = "Belum ada tugas pada tanggal ini. Tambahkan jadwal untuk memulai.";
      list.append(empty);
      return;
    }

    rows.forEach((task) => {
      const item = document.createElement("article");
      item.className = "task-item scheduled-task";
      const icon = document.createElement("span");
      icon.className = `task-check ${task.status === "SELESAI" ? "" : "task-pending"}`;
      icon.textContent = task.status === "SELESAI" ? "✓" : "·";
      item.append(icon);

      const details = document.createElement("div");
      const title = document.createElement("b");
      title.textContent = task.kegiatan;
      const timing = document.createElement("small");
      timing.textContent = `${task.tanggal} · ${task.jamMulai}–${task.jamSelesai}${task.blok ? ` · ${task.blok}` : ""}`;
      const assignment = document.createElement("small");
      assignment.textContent = `Petugas: ${task.petugas}${task.pohonId ? ` · ID pohon ${task.pohonId}` : ""}`;
      details.append(title, timing, assignment);
      if (task.catatan) {
        const note = document.createElement("small");
        note.textContent = `Catatan: ${task.catatan}`;
        details.append(note);
      }
      item.append(details);

      const status = document.createElement("select");
      status.className = `task-status task-status-${task.status.toLowerCase()}`;
      status.setAttribute("aria-label", `Status tugas ${task.kegiatan}`);
      for (const value of ["MENUNGGU", "BERJALAN", "SELESAI", "TERTUNDA", "DIBATALKAN"]) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = labelStatus(value);
        status.append(option);
      }
      status.value = task.status;
      status.addEventListener("change", async () => {
        const selected = status.value;
        status.disabled = true;
        try {
          await request(`${endpoint}/${encodeURIComponent(task.id)}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: selected }),
          });
          await load();
          setMessage(message, `Status tugas "${task.kegiatan}" diperbarui.`, true);
        } catch (error) {
          status.value = task.status;
          setMessage(message, `Gagal memperbarui status: ${error.message}`);
        } finally {
          status.disabled = false;
        }
      });
      item.append(status);

      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "tree-edit-button";
      edit.textContent = "Ubah";
      edit.addEventListener("click", () => openForm(task));
      item.append(edit);
      list.append(item);
    });
  }

  async function load() {
    setMessage(message, "");
    try {
      const params = new URLSearchParams({ tanggal: dateInput.value });
      const result = await request(`${endpoint}?${params}`);
      tugas = result.tugas;
      render(tugas);
    } catch (error) {
      tugas = [];
      render([]);
      setMessage(message, `Gagal memuat jadwal tugas: ${error.message}`);
    }
  }

  function openForm(task = null) {
    form.reset();
    form.elements.namedItem("id").value = task ? task.id : "";
    form.elements.namedItem("tanggal").value = task ? task.tanggal : dateInput.value;
    if (task) {
      for (const key of ["kegiatan", "jamMulai", "jamSelesai", "blok", "pohonId", "petugas", "catatan", "status"]) {
        form.elements.namedItem(key).value = task[key] ?? "";
      }
    } else {
      form.elements.namedItem("status").value = "MENUNGGU";
    }
    document.querySelector("[data-task-dialog] h2").textContent = task ? "Ubah tugas" : "Tambah tugas";
    setMessage(formMessage, "");
    dialog.showModal();
  }

  root.querySelector("[data-task-add]").addEventListener("click", () => openForm());
  dateInput.value = hariIni();
  dateInput.addEventListener("change", load);
  document.querySelectorAll("[data-task-close]").forEach((button) => {
    button.addEventListener("click", () => dialog.close());
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setMessage(formMessage, "Menyimpan tugas...");
    const values = Object.fromEntries(new FormData(form));
    const id = values.id;
    delete values.id;
    try {
      await request(id ? `${endpoint}/${encodeURIComponent(id)}` : endpoint, {
        method: id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      dateInput.value = values.tanggal;
      dialog.close();
      await load();
      setMessage(message, id ? "Jadwal tugas berhasil diperbarui." : "Jadwal tugas berhasil ditambahkan.", true);
    } catch (error) {
      setMessage(formMessage, `Gagal menyimpan tugas: ${error.message}`);
    }
  });

  load();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTaskDashboard, { once: true });
} else {
  initTaskDashboard();
}
