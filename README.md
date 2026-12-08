## Website Profil UMKM - Kopi Paten Kulo

Website frontend statis untuk Kopi Paten Kulo, kedai kopi di Sragi, Pekalongan. Tujuannya membantu pelanggan melihat menu dan harga, jam buka dan lokasi, menyampaikan kritik & saran, serta mendaftar jadi member. Proyek akhir (UAS) Pemrograman Web 1.

## Target Pengguna

Pelajar, mahasiswa, dan warga sekitar Sragi yang ingin tahu menu dan harga, melihat suasana kedai, mengecek jam buka dan lokasi, menyampaikan kritik & saran, serta mendaftar jadi member.

## Fitur
Beranda profil UMKM: hero, keunggulan, menu favorit, rekomendasi, dan info kontak.
Halaman produk dengan katalog dari JSON, filter kategori, dan tabel harga lengkap.
Galeri media: 4 foto dan 1 audio (jingle).
Form kontak dengan validasi: Kritik & Saran dan pendaftaran Member.
Status buka/tutup otomatis berdasarkan jam WIB (06.00 - 23.00).
Tampilan responsif (mobile-first) dan Bootstrap 5 untuk accordion FAQ.

## Struktur folder
```
index.html  tentang.html  produk.html  galeri.html  kontak.html
css/style.css
js/script.js   semua halaman: navigasi, status buka/tutup, fungsi bantu
js/menu.js     produk.html: fetch menu.json, filter, tabel harga
js/form.js     kontak.html: form Kritik & Saran
js/member.js   kontak.html: pendaftaran member
data/menu.json data menu (10 item)
assets/images/  assets/video/  assets/audio/
```

## Cara Menjalankan
Jalankan menggunakan Live Server atau server statis lokal, lalu buka index.html.

## Live URL

## Catatan Quality Assurance
Console: tidak ada error JavaScript pada kelima halaman.
Network: data/menu.json berstatus 200, file CSS, JS, gambar, dan audio dimuat tanpa 404.
Responsive: diuji pada lebar 390 px, 768 px, dan 1280 px, tidak ada scroll horizontal.
Lighthouse: Peformance 73, Accessibility 96, Best Practices 96, SEO 91