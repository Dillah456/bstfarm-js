"use strict";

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
});
