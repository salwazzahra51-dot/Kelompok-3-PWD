// =====================================================
// EDIT FILE INI untuk mengganti menu, harga, dan nomor WhatsApp.
// =====================================================

const CONFIG = {
  namaUsaha: "WARMANGJI",
  // Format 628xxxxxxxxxx (tanpa + dan tanpa 0 di depan)
  whatsapp: "6285111552606",
};

// id harus unik. kategori dipakai untuk mengelompokkan tampilan.
const MENU = [
  { id: "kopi-hitam",    nama: "Kopi Hitam",    kategori: "Minuman", harga: 8000,  gambar: "Kopi-hitam.jpeg" },
  { id: "kopi-susu",     nama: "Kopi Susu",     kategori: "Minuman", harga: 12000, gambar: "Kopi-susu.jpeg" },
  { id: "es-teh",        nama: "Es Teh Manis",  kategori: "Minuman", harga: 6000,  gambar: "Es-teh-manis.jpeg" },
  { id: "nasi-uduk",     nama: "Nasi Uduk",     kategori: "Makanan", harga: 18000, gambar: "Nasi-uduk.jpeg" },
  { id: "soto-betawi",   nama: "Soto Betawi",   kategori: "Makanan", harga: 28000, gambar: "Soto-betawi.jpeg" },
  { id: "gado-gado",     nama: "Gado-gado",     kategori: "Makanan", harga: 20000, gambar: "Gado-gado.jpeg" },
  { id: "mie-rebus",     nama: "Mie Rebus",     kategori: "Makanan", harga: 12000, gambar: "Mie-rebus.jpeg" },
  { id: "kerak-telor",   nama: "Kerak Telur",   kategori: "Camilan", harga: 25000, gambar: "Kerak-telur.jpeg" },
  { id: "pisang-goreng", nama: "Pisang Goreng", kategori: "Camilan", harga: 10000, gambar: "Pisang-goreng.jpeg" },
];
