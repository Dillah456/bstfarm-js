"use strict";

const companySummary = [
  { value: "1.240", suffix: "+", label: "Pohon terdata" },
  { value: "120", unit: "Ha", label: "Lahan dikelola" },
  { value: "40", suffix: "+", label: "Karyawan & mitra" },
  { value: "9", suffix: "+", label: "Komoditas unggul" },
];

const summaryContainer = document.querySelector("[data-company-summary]");
if (!(summaryContainer instanceof HTMLElement)) {
  console.error("Elemen ringkasan perusahaan tidak ditemukan.");
} else {
  const summaryItems = companySummary.map((item) => {
    const element = document.createElement("div");
    element.className = "stat-item";

    const value = document.createElement("strong");
    value.append(document.createTextNode(item.value));
    if (item.suffix) {
      const suffix = document.createElement("span");
      suffix.textContent = item.suffix;
      value.append(suffix);
    }
    if (item.unit) {
      const unit = document.createElement("small");
      unit.textContent = item.unit;
      value.append(document.createTextNode(" "), unit);
    }

    const label = document.createElement("span");
    label.textContent = item.label;
    element.append(value, label);
    return element;
  });

  summaryContainer.replaceChildren(...summaryItems);
}
