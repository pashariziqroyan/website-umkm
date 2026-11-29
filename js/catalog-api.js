
const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

let products = [];
let activeCategory = "Semua";

// Menampilkan status katalog
function setStatus(state, message) {
  catalogStatus.className = "catalog-status";

  if (state) {
    catalogStatus.classList.add(state);
  }

  catalogStatus.textContent = message;
}

// Mengubah angka menjadi format Rupiah
function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(price);
}

// Menentukan status stok produk
function statusStok(stock) {
  if (stock <= 0) {
    return {
      text: "Stok Habis",
      className: "stock-badge empty"
    };
  }

  if (stock <= 5) {
    return {
      text: `Terbatas ${stock}`,
      className: "stock-badge warning"
    };
  }

  return {
    text: `Tersedia ${stock}`,
    className: "stock-badge"
  };
}

// Membuat kartu produk
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "js-product-card";

  const header = document.createElement("div");
  header.className = "product-header";

  const name = document.createElement("h3");
  name.textContent = product.name;

  header.append(name);

  if (product.featured) {
    const badge = document.createElement("span");
    badge.className = "badge-unggulan";
    badge.textContent = "⭐ Favorit";
    header.append(badge);
  }

  const category = document.createElement("p");
  category.textContent = `Kategori: ${product.category}`;

  const description = document.createElement("p");
  description.textContent = product.description;

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = formatPrice(product.price);

  const stockInfo = statusStok(product.stock);

  const stock = document.createElement("span");
  stock.className = stockInfo.className;
  stock.textContent = stockInfo.text;

  card.append(header, description, price, stock);

  return card;
}

// Membuat tampilan ketika produk tidak ditemukan
function createEmptyState() {
  const message = document.createElement("p");
  message.className = "empty-state";
  message.textContent = "Produk tidak ditemukan.";

  return message;
}

function renderProducts(items) {
  produkGrid.replaceChildren();

  const totalProduk = products.length;
  const namaKategori = activeCategory === "Semua"
    ? "Semua kategori"
    : `Kategori ${activeCategory}`;

if (activeCategory === "Makanan" && items.length === 0) {
  produkRingkasan.textContent = "Belum ada produk pada kategori Makanan.";
} else {
  produkRingkasan.textContent =
    `${namaKategori}: ${items.length} dari ${totalProduk} produk ditampilkan.`;
}

  if (items.length === 0) {
    produkGrid.append(createEmptyState());
    setStatus("success", `${items.length} produk ditampilkan.`);
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  setStatus("success", `${items.length} produk ditampilkan.`);
}

// Menampilkan produk unggulan
function renderFeaturedProduct() {
  const featured = products.filter((product) => product.featured);

  produkUnggulan.textContent = featured.length > 0
    ? `Produk unggulan: ${featured.map((product) => product.name).join(", ")}`
    : "Belum ada produk unggulan.";
}

// Memfilter produk berdasarkan kategori
function applyFilter(category) {
  activeCategory = category;

  const filtered = category === "Semua"
    ? products
    : products.filter((product) => product.category === category);

  renderProducts(filtered);
}

// Mengatur tombol filter
tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => {
      item.classList.remove("is-active");
    });

    event.currentTarget.classList.add("is-active");

    applyFilter(event.currentTarget.dataset.filter ?? "Semua");
  });
});

// Mengambil data dari products.json
async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");

    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    products = await response.json();

    renderProducts(products);
    renderFeaturedProduct();

    setStatus("success", `${products.length} produk berhasil dimuat.`);
  } catch (error) {
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}

loadProducts();
