"use strict";

// Pratinjau payload dan pengiriman ke API katalog (produk / konten).
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-payload-form]").forEach((form) => {
    const endpoint = form.dataset.api || "api/produk";
    const preview = document.getElementById(form.dataset.preview || "");
    const message = form.querySelector("[data-form-message]");
    const inputs = [...form.querySelectorAll("[data-payload-key]")];
    const urutan = (form.dataset.keys || "").split(",").map((k) => k.trim()).filter(Boolean);

    const susunPayload = () => {
      const mentah = {};
      for (const input of inputs) {
        const nilai = String(input.value ?? "").trim();
        mentah[input.dataset.payloadKey] =
          input.type === "number" ? (nilai === "" ? null : Number(nilai)) : nilai;
      }
      const payload = {};
      const kunci = urutan.length
        ? [...new Set([...urutan, ...Object.keys(mentah)])]
        : Object.keys(mentah);
      for (const kunciItem of kunci) {
        if (Object.hasOwn(mentah, kunciItem)) payload[kunciItem] = mentah[kunciItem];
      }
      return payload;
    };

    const tampilkanPayload = () => {
      if (preview) preview.textContent = JSON.stringify(susunPayload(), null, 2);
    };

    const pesan = (teks, sukses = false) => {
      if (!message) return;
      message.textContent = teks;
      message.classList.toggle("feedback-success", sukses);
    };

    inputs.forEach((input) => input.addEventListener("input", tampilkanPayload));
    form.addEventListener("reset", () => window.setTimeout(tampilkanPayload, 0));
    tampilkanPayload();

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const payload = susunPayload();
      pesan(`Mengirim payload ke ${endpoint} ...`);

      try {
        const respons = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await respons.json().catch(() => null);
        if (!respons.ok) {
          throw new Error(data?.error || `Server menolak payload (${respons.status})`);
        }
        pesan(`Tersimpan di ${endpoint}. Respons: ${JSON.stringify(data)}`, true);
        if (preview) preview.textContent = JSON.stringify(data, null, 2);
      } catch (error) {
        const alasan = error instanceof TypeError
          ? "server API belum aktif atau halaman dibuka tanpa server"
          : error.message;
        pesan(`Mode pratinjau: ${alasan}. Payload tetap siap dikirim ke ${endpoint}.`);
      }
    });

    form.querySelectorAll("[data-copy-payload]").forEach((button) => {
      button.addEventListener("click", async () => {
        const teks = JSON.stringify(susunPayload(), null, 2);
        try {
          await navigator.clipboard.writeText(teks);
          pesan("Payload JSON disalin ke papan klip.", true);
        } catch {
          pesan("Penyalinan otomatis gagal; salin manual dari panel pratinjau JSON.");
        }
      });
    });
  });
});
