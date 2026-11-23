"use strict";

const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const formFeedback = document.querySelector("#form-feedback");
const preferenceStatus = document.querySelector("#preference-status");

const fields = [
  "nama",
  "email",
  "telepon",
  "paket",
  "pesan",
  "persetujuan",
].map((id) => document.querySelector(`#${id}`));

const topikInputs = document.querySelectorAll('input[name="topik"]');
const waktuInputs = document.querySelectorAll('input[name="waktu"]');

const STORAGE_KEY = "kopi-paten-kulo-preferensi-kontak";
const PREVIEW_DEFAULT = "Data form akan muncul setelah tombol dikirim.";

function getFieldError(field) {
  const validity = field.validity;

  if (validity.valueMissing) {
    if (field.id === "persetujuan") {
      return "Centang persetujuan untuk melanjutkan.";
    }
    return "Bagian ini wajib diisi.";
  }

  if (validity.typeMismatch) {
    return "Format data belum sesuai.";
  }

  if (validity.tooShort) {
    return `Isi minimal ${field.minLength} karakter.`;
  }

  if (validity.patternMismatch) {
    return "Format belum sesuai contoh yang diminta.";
  }

  return "";
}

function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);

  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");

  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");

  const pesan = getFieldError(field);
  tampilkanError(field, pesan);

  return pesan === "";
}

function validasiTopik() {
  const valid = Array.from(topikInputs).some(
    (input) => input.checked
  );

  document.querySelector("#topik-error").textContent =
    valid ? "" : "Pilih salah satu topik pertanyaan.";

  topikInputs.forEach((input) => {
    input.setAttribute("aria-invalid", valid ? "false" : "true");
    input.setCustomValidity(
      valid ? "" : "Pilih salah satu topik pertanyaan."
    );
  });

  return valid;
}

function validasiWaktu() {
  const valid = Array.from(waktuInputs).some(
    (input) => input.checked
  );

  document.querySelector("#waktu-error").textContent =
    valid ? "" : "Pilih salah satu waktu kontak.";

  waktuInputs.forEach((input) => {
    input.setAttribute("aria-invalid", valid ? "false" : "true");
    input.setCustomValidity(
      valid ? "" : "Pilih salah satu waktu kontak."
    );
  });

  return valid;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const semuaValid = fields
    .map((field) => validasiField(field))
    .every(Boolean);

  const topikValid = validasiTopik();
  const waktuValid = validasiWaktu();

  if (
    !semuaValid ||
    !topikValid ||
    !waktuValid ||
    !form.checkValidity()
  ) {
    formFeedback.textContent =
      "Periksa kembali bagian yang ditandai.";

    formFeedback.classList.remove("success");
    preview.textContent = PREVIEW_DEFAULT;

    form.reportValidity();
    form.querySelector(":invalid")?.focus();

    return;
  }

  tampilkanPreview();
});

function tampilkanPreview() {
  const data = new FormData(form);

  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `Telepon: ${data.get("telepon")}`,
    `Paket: ${data.get("paket")}`,
    `Topik: ${data.get("topik")}`,
    `Waktu: ${data.get("waktu")}`,
    `Pesan: ${data.get("pesan")}`,
  ].join("\n");

  formFeedback.textContent =
    "Form valid. Preview berhasil dibuat.";

  formFeedback.classList.add("success");
}

function simpanPreferensi() {
  const data = new FormData(form);

  const preferensi = {
    paket: data.get("paket"),
    topik: data.get("topik"),
    waktu: data.get("waktu"),
    updatedAt: new Date().toISOString(),
  };

  if (!preferensi.paket || !preferensi.topik || !preferensi.waktu) {
    preferenceStatus.textContent =
      "Pilih paket, topik, dan waktu kontak terlebih dahulu.";
    preferenceStatus.classList.add("error");
    preferenceStatus.classList.remove("success");
    return;
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(preferensi)
    );

    preferenceStatus.textContent =
      "Preferensi berhasil disimpan.";

    preferenceStatus.classList.add("success");
    preferenceStatus.classList.remove("error");
  } catch (error) {
    console.warn("Preferensi tidak bisa disimpan.", error);

    preferenceStatus.textContent =
      "Preferensi gagal disimpan.";

    preferenceStatus.classList.add("error");
    preferenceStatus.classList.remove("success");
  }
}

function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);

    if (!tersimpan) {
      preferenceStatus.textContent =
        "Belum ada preferensi tersimpan.";
      return;
    }

    const preferensi = JSON.parse(tersimpan);

    document.querySelector("#paket").value =
      preferensi.paket ?? "";

    const topik = document.querySelector(
      `input[name="topik"][value="${preferensi.topik}"]`
    );

    const waktu = document.querySelector(
      `input[name="waktu"][value="${preferensi.waktu}"]`
    );

    if (topik) topik.checked = true;
    if (waktu) waktu.checked = true;

    preferenceStatus.textContent =
      "Preferensi berhasil dimuat dari penyimpanan browser.";

    preferenceStatus.classList.add("success");
  } catch (error) {
    console.warn("Preferensi tidak valid.", error);

    localStorage.removeItem(STORAGE_KEY);

    preferenceStatus.textContent =
      "Data preferensi tidak valid dan sudah direset.";
  }
}

function hapusPreferensi() {
  try {
    localStorage.removeItem(STORAGE_KEY);

    document.querySelector("#paket").value = "";

    [...topikInputs, ...waktuInputs].forEach((input) => {
      input.checked = false;
      input.setCustomValidity("");
      input.removeAttribute("aria-invalid");
    });

    document.querySelector("#topik-error").textContent = "";
    document.querySelector("#waktu-error").textContent = "";

    preferenceStatus.textContent =
      "Preferensi berhasil dihapus.";

    preferenceStatus.classList.add("success");
    preferenceStatus.classList.remove("error");
  } catch (error) {
    console.warn("Preferensi gagal dihapus.", error);

    preferenceStatus.textContent =
      "Preferensi gagal dihapus.";

    preferenceStatus.classList.add("error");
    preferenceStatus.classList.remove("success");
  }
}

fields.forEach((field) => {
  const namaEvent =
    field.tagName === "SELECT" || field.type === "checkbox"
      ? "change"
      : "input";

  field.addEventListener(namaEvent, () => {
    if (field.getAttribute("aria-invalid") === "true") {
      validasiField(field);
    }
  });
});

topikInputs.forEach((input) => {
  input.addEventListener("change", validasiTopik);
});

waktuInputs.forEach((input) => {
  input.addEventListener("change", validasiWaktu);
});

document
  .querySelector("#simpan-preferensi")
  .addEventListener("click", simpanPreferensi);

document
  .querySelector("#hapus-preferensi")
  .addEventListener("click", hapusPreferensi);

muatPreferensi();