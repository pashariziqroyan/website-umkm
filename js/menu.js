"use strict";

const DATA_URL = "data/menu.json";

const gridMenu = document.querySelector("#produk-dinamis");
const statusMenu = document.querySelector("#catalog-status");
const ringkasanMenu = document.querySelector("#produk-ringkasan");
const unggulanMenu = document.querySelector("#produk-unggulan");
const badanTabel = document.querySelector("#tabel-harga-body");
const tombolFilter = document.querySelectorAll("[data-filter]");

let semuaMenu = [];
let kategoriAktif = "Semua";

// Mengubah angka menjadi format Rupiah
function formatRupiah(harga) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(harga);
}

// Menampilkan status menu
function setStatus(state, pesan) {
  statusMenu.className = "catalog-status";

  if (state) {
    statusMenu.classList.add(state);
  }

  statusMenu.textContent = pesan;
}

// Menyeragamkan harga Coffee (2 varian) dan Non Coffee (1 varian)
function daftarHarga(item) {
  if (item.prices.regular !== undefined) {
    return [
      { varian: "Standar", regular: item.prices.regular, large: item.prices.large }
    ];
  }

  return [
    { varian: "Robusta", regular: item.prices.robusta.regular, large: item.prices.robusta.large },
    { varian: "Arabica", regular: item.prices.arabica.regular, large: item.prices.arabica.large }
  ];
}

// Harga paling murah (ukuran regular)
function hargaMulai(item) {
  const semuaHarga = daftarHarga(item).map((harga) => harga.regular);
  return Math.min(...semuaHarga);
}

// Membuat kartu menu
function createMenuCard(item) {
  const card = document.createElement("figure");
  card.className = "product-card";

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.name;
  image.loading = "lazy";

  const caption = document.createElement("figcaption");

  const category = document.createElement("span");
  category.className = "tag";
  category.textContent = item.category;
  caption.append(category);

  if (item.featured) {
    const badge = document.createElement("span");
    badge.className = "badge-favorit";
    badge.textContent = "⭐ Favorit";
    caption.append(" ", badge);
  }

  const name = document.createElement("h3");
  name.textContent = item.name;

  const description = document.createElement("p");
  description.className = "desc";
  description.textContent = item.description;

  const price = document.createElement("p");
  price.className = "harga";
  price.textContent = `Mulai ${formatRupiah(hargaMulai(item))}`;

  const link = document.createElement("a");
  link.className = "tombol tombol-outline tombol-kecil";
  link.href = `#harga-${item.id}`;
  link.textContent = "Lihat Harga Lengkap";

  caption.append(name, description, price, link);
  card.append(image, caption);

  return card;
}

// Membuat tampilan ketika menu tidak ditemukan
function createEmptyState(message) {
  const box = document.createElement("div");
  box.className = "state-box";

  const text = document.createElement("p");
  text.textContent = message;

  box.append(text);

  return box;
}

function renderMenu() {
  const hasil = kategoriAktif === "Semua"
    ? semuaMenu
    : semuaMenu.filter((item) => item.category === kategoriAktif);

  gridMenu.replaceChildren();

  if (hasil.length === 0) {
    gridMenu.append(createEmptyState("Belum ada menu pada kategori ini."));
    setStatus("", "Tidak ada menu yang ditampilkan.");
    return;
  }

  hasil.forEach((item) => {
    gridMenu.append(createMenuCard(item));
  });

  setStatus("success", `Menampilkan ${hasil.length} dari ${semuaMenu.length} menu.`);
}

function renderRingkasan() {
  const coffee = semuaMenu.filter((item) => item.category === "Coffee").length;
  const nonCoffee = semuaMenu.length - coffee;

  ringkasanMenu.textContent =
    `${semuaMenu.length} menu (${coffee} Coffee, ${nonCoffee} Non Coffee).`;
}

// Menampilkan menu favorit (featured: true di menu.json)
function renderFavorit() {
  const favorit = semuaMenu.filter((item) => item.featured);

  unggulanMenu.textContent = favorit.length > 0
    ? `Menu favorit: ${favorit.map((item) => item.name).join(", ")}`
    : "Belum ada menu favorit.";
}

// Tabel harga lengkap. Baris pertama tiap menu diberi id untuk tombol "Lihat Harga Lengkap"
function renderTabel() {
  badanTabel.replaceChildren();

  semuaMenu.forEach((item) => {
    daftarHarga(item).forEach((harga, index) => {
      const baris = document.createElement("tr");

      if (index === 0) {
        baris.id = `harga-${item.id}`;
      }

      const nama = document.createElement("th");
      nama.scope = "row";
      nama.textContent = item.name;
      baris.append(nama);

      const kolom = [
        item.category,
        harga.varian,
        formatRupiah(harga.regular),
        formatRupiah(harga.large)
      ];

      kolom.forEach((teks) => {
        const sel = document.createElement("td");
        sel.textContent = teks;
        baris.append(sel);
      });

      badanTabel.append(baris);
    });
  });
}

// Mengatur tombol filter
tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });

    event.currentTarget.classList.add("is-active");
    event.currentTarget.setAttribute("aria-pressed", "true");

    kategoriAktif = event.currentTarget.dataset.filter;
    renderMenu();
  });
});

// Mengambil data dari menu.json
async function loadMenu() {
  try {
    setStatus("loading", "Memuat menu...");

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    semuaMenu = await response.json();

    renderRingkasan();
    renderFavorit();
    renderTabel();
    renderMenu();
  } catch (error) {
    setStatus("error", `Gagal memuat menu: ${error.message}`);
    ringkasanMenu.textContent = "";
    unggulanMenu.textContent = "";
    gridMenu.replaceChildren(
      createEmptyState("Menu gagal dimuat. Jalankan lewat Live Server atau GitHub Pages.")
    );
  }
}

loadMenu();
