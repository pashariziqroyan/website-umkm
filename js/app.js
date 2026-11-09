  const produkUmkm = [
    {
      nama: "Kopi Black",
      kategori: "Kopi Hitam",
      harga: 50000,
      stok: 1,
      unggulan: true,
    },
    {
      nama: "Kopi Half Black",
      kategori: "Kopi Hitam",
      harga: 150000,
      stok: 12,
      unggulan: false,
    },
    {
      nama: "Kopi Not Black",
      kategori: "Kopi Hitam",
      harga: 200000,
      stok: 0,
      unggulan: false,
    },
    {
      nama: "Kopi White",
      kategori: "Kopi Putih",
      harga: 250000,
      stok: 10,
      unggulan: false,
    },
  ];

  function formatRupiah(nilai) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(nilai);
  }

  function statusStok(stok) {
    if (stok <= 0) {
      return { label: "Habis", className: "warning" };
    }

    if (stok <= 5) {
      return { label: "Stok terbatas", className: "warning" };
    }

    return { label: "Tersedia", className: "" };
  }

  function buatKartuProduk(produk) {
    const status = statusStok(produk.stok);
    const badgeUnggulan = produk.unggulan 
    ? `<span class="badge-unggulan">⭐ Favorit</span>` 
    : "";

    const labelAksi = produk.stok > 0 ? "Beli Sekarang" : "Stok Habis";

    return `
      <article class="js-product-card">
          <div class="product-header">
            <h3>${produk.nama}</h3>
            ${badgeUnggulan}
          </div>
          <p>${produk.kategori}</p>
          <p class="price">${formatRupiah(produk.harga)}</p>
          <span class="stock-badge ${status.className}">${status.label}</span>
          <p>${labelAksi}</p>
        </article>
    `;
  }

  produkUmkm.forEach((produk) => {
    console.log("Debug produk:", produk.nama, "stok:", produk.stok);
  });

  function renderProduk() {
    const grid = document.querySelector("#produk-dinamis");
    const ringkasan = document.querySelector("#produk-ringkasan");
    const unggulan = document.querySelector("#produk-unggulan");

    if (!grid || !ringkasan || !unggulan) {
      console.warn("Target render produk belum lengkap.");
      return;
    }

    const produkTersedia = produkUmkm.filter((produk) => produk.stok > 0);
    const produkUnggulan = produkUmkm.find((produk) => produk.unggulan === true);
    const markupProduk = produkTersedia.map(buatKartuProduk).join("");

    grid.innerHTML = markupProduk;
    ringkasan.textContent = `${produkTersedia.length} produk tersedia dari ${produkUmkm.length} data.`;
    unggulan.textContent = produkUnggulan
      ? `Produk unggulan: ${produkUnggulan.nama}`
      : "Belum ada produk unggulan.";

    console.table(produkUmkm);
  }
  document.addEventListener("DOMContentLoaded", renderProduk);   
  