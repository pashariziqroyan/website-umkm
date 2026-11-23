"use strict";

const newsletterForm = document.querySelector("#form-newsletter");
const newsletterEmail = document.querySelector("#newsletter-email");
const newsletterError = document.querySelector("#newsletter-error");
const newsletterFeedback = document.querySelector("#newsletter-feedback");
const cancelNewsletter = document.querySelector("#cancel-newsletter");

const NEWSLETTER_KEY = "kopi-paten-kulo-newsletter";

function simpanNewsletter(email) {
  const data = {
    email: email,
    berlangganan: true,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(data));
}

function muatNewsletter() {
  try {
    const tersimpan = localStorage.getItem(NEWSLETTER_KEY);
    if (!tersimpan) return null;

    return JSON.parse(tersimpan);
  } catch (error) {
    console.warn("Data newsletter tidak valid.", error);
    localStorage.removeItem(NEWSLETTER_KEY);
    return null;
  }
}

function batalkanNewsletter() {
  const data = muatNewsletter();

  if (!data || !data.berlangganan) {
    newsletterFeedback.textContent =
      "Kamu belum berlangganan newsletter.";

    newsletterFeedback.classList.add("error");
    newsletterFeedback.classList.remove("success");
    return;
  }

  try {
    data.berlangganan = false;
    data.updatedAt = new Date().toISOString();

    localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(data));

    newsletterFeedback.textContent =
      "Langganan newsletter berhasil dibatalkan.";

    newsletterFeedback.classList.add("success");
    newsletterFeedback.classList.remove("error");
  } catch (error) {
    console.error("Langganan gagal dibatalkan.", error);

    newsletterFeedback.textContent =
      "Langganan gagal dibatalkan.";

    newsletterFeedback.classList.add("error");
    newsletterFeedback.classList.remove("success");
  }
}

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  newsletterEmail.setCustomValidity("");

  if (!newsletterEmail.checkValidity()) {
    newsletterEmail.setCustomValidity(
      newsletterEmail.validity.valueMissing
        ? "Email wajib diisi."
        : "Format email belum benar."
    );

    newsletterError.textContent = newsletterEmail.validationMessage;
    newsletterEmail.setAttribute("aria-invalid", "true");
    newsletterEmail.reportValidity();
    newsletterEmail.focus();

    newsletterFeedback.textContent =
      "Periksa kembali email kamu.";

    newsletterFeedback.classList.add("error");
    newsletterFeedback.classList.remove("success");
    return;
  }

  try {
    simpanNewsletter(newsletterEmail.value.trim());

    newsletterError.textContent = "";
    newsletterEmail.setAttribute("aria-invalid", "false");

    newsletterFeedback.textContent =
      "Berhasil berlangganan newsletter kopi paten kulo!";

    newsletterFeedback.classList.add("success");
    newsletterFeedback.classList.remove("error");
  } catch (error) {
    console.error("Newsletter gagal disimpan.", error);

    newsletterFeedback.textContent =
      "Email gagal disimpan. Silakan coba kembali.";

    newsletterFeedback.classList.add("error");
    newsletterFeedback.classList.remove("success");
  }
});

cancelNewsletter.addEventListener("click", batalkanNewsletter);

newsletterEmail.addEventListener("input", () => {
  newsletterEmail.setCustomValidity("");
  newsletterError.textContent = "";
  newsletterEmail.setAttribute("aria-invalid", "false");

  newsletterFeedback.textContent = "";
  newsletterFeedback.classList.remove("error", "success");
});

const newsletterTersimpan = muatNewsletter();

if (newsletterTersimpan && newsletterTersimpan.email) {
  newsletterFeedback.textContent = newsletterTersimpan.berlangganan
    ? `Email ${newsletterTersimpan.email} sudah terdaftar di newsletter.`
    : `Email ${newsletterTersimpan.email} sudah membatalkan langganan.`;

  newsletterFeedback.classList.toggle(
    "success",
    newsletterTersimpan.berlangganan
  );

  newsletterFeedback.classList.remove("error");
}