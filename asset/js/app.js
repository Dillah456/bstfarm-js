"use strict";

/* Sesi habis: permintaan API yang dijawab 401 mengembalikan pengguna ke halaman Publik.
   Endpoint /api/auth/ dikecualikan agar login yang gagal tidak memicu pengalihan. */
(function () {
  const asli = window.fetch.bind(window);
  window.fetch = async (...args) => {
    const respons = await asli(...args);
    if (respons.status === 401) {
      try {
        const alamat = new URL(String(args[0]?.url ?? args[0]), location.href);
        if (alamat.origin === location.origin && !alamat.pathname.includes("/api/auth/")) {
          location.replace("publik.html");
        }
      } catch { /* abaikan */ }
    }
    return respons;
  };
})();

document.addEventListener("DOMContentLoaded", () => {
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
  document.querySelectorAll('[data-action="scan"]').forEach((button) => {
    button.addEventListener("click", () => {
      window.alert("Simulasi scan QR: fitur kamera tidak aktif pada prototipe HTML statis.");
    });
  });

  document.querySelectorAll('[data-action="demo"]').forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      window.alert(button.dataset.demoMessage || "Mode pratinjau: aksi ini belum terhubung ke server.");
    });
  });

  const idForm = document.querySelector("[data-id-form]");
  if (idForm) {
    idForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(idForm);
      const treeId = String(formData.get("treeId") || "").trim();
      const message = idForm.querySelector("[data-form-message]");
      if (!message) return;
      message.classList.remove("feedback-success");
      if (!treeId) {
        message.textContent = "Masukkan ID pohon untuk melanjutkan.";
        return;
      }
      message.textContent = "Mencari pohon di database...";
      try {
        const response = await fetch(`api/pohon/${encodeURIComponent(treeId)}`, {
          headers: { Accept: "application/json" },
        });
        const data = await response.json().catch(() => null);
        if (!response.ok) throw new Error(data?.error || "Pohon tidak ditemukan.");
        message.textContent = `Pohon #${data.id}: ${data.nama_varietas} · status ${data.status}`;
        message.classList.add("feedback-success");
      } catch (error) {
        message.textContent = error.message;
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
    const message = loginForm.querySelector("[data-login-message]");
    const submit = loginForm.querySelector(".login-submit");
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(loginForm);
      message.classList.remove("feedback-success");
      message.textContent = "Memeriksa akun...";
      submit.disabled = true;
      try {
        const response = await fetch("api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            identitas: String(formData.get("identitas") || "").trim(),
            password: String(formData.get("password") || ""),
            ingat: formData.get("remember") === "on",
          }),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok) throw new Error(data?.error || "Login gagal. Coba lagi.");
        message.classList.add("feedback-success");
        message.textContent = `Selamat datang, ${data.user.nama}. Mengalihkan...`;
        location.replace(data.tujuan || "admin.html");
      } catch (error) {
        message.textContent = error.message;
        submit.disabled = false;
      }
    });
  }

  document.querySelectorAll('[data-action="logout"]').forEach((link) => {
    link.addEventListener("click", async (event) => {
      event.preventDefault();
      try {
        await fetch("api/auth/logout", { method: "POST", headers: { Accept: "application/json" } });
      } finally {
        location.replace("publik.html");
      }
    });
  });

  /* Tampilkan identitas pengguna yang sedang login di bilah atas. */
  const topbarUser = document.querySelector(".topbar-user");
  if (topbarUser) {
    fetch("api/auth/me", { headers: { Accept: "application/json" } })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data?.user) return;
        const { nama, role } = data.user;
        const inisial = nama.split(/\s+/).filter(Boolean).slice(0, 2).map((k) => k[0]).join("").toUpperCase();
        const peran = { superadmin: "Super Admin", admin: "Administrator", petugas: "Petugas lapangan" }[role] || role;
        const avatar = topbarUser.querySelector(".avatar");
        const nameEl = topbarUser.querySelector("b");
        const roleEl = topbarUser.querySelector("small");
        if (avatar) avatar.textContent = inisial;
        if (nameEl) nameEl.textContent = nama;
        if (roleEl) roleEl.textContent = peran;
        if (role === "petugas") document.querySelectorAll('[data-nav="user"]').forEach((a) => { a.hidden = true; });
      })
      .catch(() => {});
  }

  document.querySelectorAll('[data-action="forgot"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const message = document.querySelector("[data-login-message]");
      if (message) message.textContent = "Hubungi administrator untuk bantuan akses. Fitur pemulihan belum aktif.";
    });
  });
});
