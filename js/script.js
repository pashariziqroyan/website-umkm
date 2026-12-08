"use strict";

/* ---------- Navigasi mobile ---------- */
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu-utama");

toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.textContent = open ? "✕" : "☰";
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
});

/* ---------- Status buka / tutup (jam 06.00 - 23.00 WIB) ---------- */
const jam = new Date(
  new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" })
).getHours();
const sedangBuka = jam >= 6 && jam < 23;

document.querySelectorAll("[data-status-buka]").forEach((el) => {
  el.textContent = sedangBuka ? "Buka sekarang" : "Sedang tutup";
  el.classList.add(sedangBuka ? "is-open" : "is-closed");
});
