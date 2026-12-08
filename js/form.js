"use strict";

const form = document.querySelector("#form-kritik");
const feedback = document.querySelector("#kritik-feedback");
const kotakPreview = document.querySelector("#hasil-kritik");
const judulPreview = document.querySelector("#judul-preview");
const preview = document.querySelector("#preview-kritik");
const tombolHapus = document.querySelector("#hapus-kritik");

const fields = ["nama", "email", "pesan", "persetujuan"].map((id) =>
  document.querySelector(`#${id}`)
);
const jenisInputs = document.querySelectorAll('input[name="jenis"]');

const STORAGE_KEY = "kpk-kritik-terakhir";

// Menulis pesan di bawah form. tipe: "success" atau "error"
function tampilkanFeedback(teks, tipe) {
  feedback.textContent = teks;
  feedback.classList.remove("success", "error");

  if (tipe) {
    feedback.classList.add(tipe);
  }
}

// Mengambil pesan error dari Constraint Validation API
function getFieldError(field) {
  const validity = field.validity;

  if (validity.valueMissing) {
    if (field.id === "persetujuan") {
      return "Centang persetujuan untuk melanjutkan.";
    }
    return "Bagian ini wajib diisi.";
  }

  if (validity.typeMismatch) {
    return "Format email belum benar.";
  }

  if (validity.tooShort) {
    return `Isi minimal ${field.minLength} karakter.`;
  }

  return "";
}

function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);

  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");
  error.textContent = pesan;
}

function validasiField(field) {
  field.setCustomValidity("");

  const pesan = getFieldError(field);
  tampilkanError(field, pesan);

  return pesan === "";
}

// Radio "jenis" harus dipilih salah satu
function validasiJenis() {
  const valid = Array.from(jenisInputs).some((input) => input.checked);
  const pesan = valid ? "" : "Pilih kritik atau saran.";

  document.querySelector("#jenis-error").textContent = pesan;

  jenisInputs.forEach((input) => {
    input.setAttribute("aria-invalid", valid ? "false" : "true");
    input.setCustomValidity(pesan);
  });

  return valid;
}

function tampilkanPreview(judul, baris) {
  judulPreview.textContent = judul;
  preview.textContent = baris.join("\n");
  kotakPreview.hidden = false;
}

function simpanPesan(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn("Pesan tidak bisa disimpan.", error);
  }
}

function muatPesan() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);

    if (!tersimpan) return;

    const data = JSON.parse(tersimpan);

    tampilkanPreview("Pesan terakhirmu (tersimpan di perangkat ini)", [
      `Jenis : ${data.jenis}`,
      `Pesan : ${data.pesan}`,
      `Waktu : ${data.waktu}`
    ]);
  } catch (error) {
    console.warn("Data pesan tidak valid.", error);
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fieldValid = fields.map((field) => validasiField(field)).every(Boolean);
  const jenisValid = validasiJenis();

  if (!fieldValid || !jenisValid || !form.checkValidity()) {
    tampilkanFeedback("Periksa kembali bagian yang ditandai.", "error");
    kotakPreview.hidden = true;

    form.reportValidity();
    form.querySelector(":invalid")?.focus();

    return;
  }

  const data = new FormData(form);
  const waktu = new Date().toLocaleString("id-ID");

  tampilkanPreview("Preview pesan", [
    `Nama  : ${data.get("nama")}`,
    `Email : ${data.get("email")}`,
    `Jenis : ${data.get("jenis")}`,
    `Pesan : ${data.get("pesan")}`
  ]);

  tampilkanFeedback("Data valid. Ini hanya preview, belum ada yang dikirim ke server.", "success");

  // Hanya data non-pribadi yang disimpan (nama dan email tidak)
  simpanPesan({ jenis: data.get("jenis"), pesan: data.get("pesan"), waktu: waktu });
});

tombolHapus.addEventListener("click", () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    kotakPreview.hidden = true;
    tampilkanFeedback("Preview dan pesan tersimpan sudah dihapus.", "success");
  } catch (error) {
    console.warn("Pesan gagal dihapus.", error);
    tampilkanFeedback("Pesan gagal dihapus.", "error");
  }
});

// Reset: bersihkan semua error
form.addEventListener("reset", () => {
  form.querySelectorAll("[aria-invalid]").forEach((el) => {
    el.removeAttribute("aria-invalid");
    el.setCustomValidity("");
  });

  form.querySelectorAll(".field-error").forEach((el) => {
    el.textContent = "";
  });

  tampilkanFeedback("", "");
});

// Validasi ulang saat pengguna memperbaiki isian
fields.forEach((field) => {
  const namaEvent = field.type === "checkbox" ? "change" : "input";

  field.addEventListener(namaEvent, () => {
    if (field.getAttribute("aria-invalid") === "true") {
      validasiField(field);
    }
  });
});

jenisInputs.forEach((input) => {
  input.addEventListener("change", validasiJenis);
});

muatPesan();
