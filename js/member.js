"use strict";

const formMember = document.querySelector("#form-member");
const feedbackMember = document.querySelector("#member-feedback");
const statusMember = document.querySelector("#member-status");
const tombolBatal = document.querySelector("#batal-member");

const memberFields = [
  document.querySelector("#member-nama"),
  document.querySelector("#member-email")
];

const MEMBER_KEY = "kpk-member";

// Menulis pesan di bawah form. tipe: "success" atau "error"
function tampilkanPesanMember(teks, tipe) {
  feedbackMember.textContent = teks;
  feedbackMember.classList.remove("success", "error");

  if (tipe) {
    feedbackMember.classList.add(tipe);
  }
}

// Mengambil pesan error dari Constraint Validation API
function getMemberError(field) {
  const validity = field.validity;

  if (validity.valueMissing) {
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

function validasiMember(field) {
  const error = document.querySelector(`#${field.id}-error`);

  field.setCustomValidity("");

  const pesan = getMemberError(field);

  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");
  error.textContent = pesan;

  return pesan === "";
}

// Hanya nama dan tanggal yang disimpan (email termasuk data pribadi)
function simpanMember(nama) {
  const data = {
    nama: nama,
    tanggal: new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    })
  };

  localStorage.setItem(MEMBER_KEY, JSON.stringify(data));
}

function muatMember() {
  try {
    const tersimpan = localStorage.getItem(MEMBER_KEY);
    if (!tersimpan) return null;

    return JSON.parse(tersimpan);
  } catch (error) {
    console.warn("Data member tidak valid.", error);
    localStorage.removeItem(MEMBER_KEY);
    return null;
  }
}

function tampilkanStatus() {
  const data = muatMember();

  if (data && data.nama) {
    statusMember.textContent =
      `Kamu sudah terdaftar sebagai member: ${data.nama} (sejak ${data.tanggal}).`;
    tombolBatal.hidden = false;
  } else {
    statusMember.textContent = "Kamu belum terdaftar sebagai member.";
    tombolBatal.hidden = true;
  }
}

formMember.addEventListener("submit", (event) => {
  event.preventDefault();

  const semuaValid = memberFields.map((field) => validasiMember(field)).every(Boolean);

  if (!semuaValid || !formMember.checkValidity()) {
    tampilkanPesanMember("Mohon lengkapi nama dan email dengan benar.", "error");

    formMember.reportValidity();
    formMember.querySelector(":invalid")?.focus();

    return;
  }

  const nama = memberFields[0].value.trim();
  const email = memberFields[1].value.trim();

  try {
    simpanMember(nama);

    tampilkanPesanMember(
      `Terima kasih, ${nama}! Konfirmasi untuk ${email} hanya simulasi, tidak ada email yang dikirim.`,
      "success"
    );

    formMember.reset();
    tampilkanStatus();
  } catch (error) {
    console.error("Member gagal disimpan.", error);
    tampilkanPesanMember("Pendaftaran gagal disimpan. Silakan coba lagi.", "error");
  }
});

tombolBatal.addEventListener("click", () => {
  try {
    localStorage.removeItem(MEMBER_KEY);
    tampilkanPesanMember("Keanggotaan dibatalkan.", "success");
    tampilkanStatus();
  } catch (error) {
    console.error("Keanggotaan gagal dibatalkan.", error);
    tampilkanPesanMember("Keanggotaan gagal dibatalkan.", "error");
  }
});

formMember.addEventListener("reset", () => {
  formMember.querySelectorAll("[aria-invalid]").forEach((el) => {
    el.removeAttribute("aria-invalid");
    el.setCustomValidity("");
  });

  formMember.querySelectorAll(".field-error").forEach((el) => {
    el.textContent = "";
  });
});

// Validasi ulang saat pengguna memperbaiki isian
memberFields.forEach((field) => {
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") {
      validasiMember(field);
    }
  });
});

tampilkanStatus();
