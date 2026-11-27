# Kopi Localo — Premium Commercial Website

Concept project website coffee shop untuk portfolio freelance BMPRSTY.

## Fitur
- Responsive landing page (desktop, tablet, mobile)
- Menu katalog dengan kategori dan pencarian
- Add to cart, ubah kuantitas, hapus produk
- Keranjang tersimpan di LocalStorage
- Checkout form dengan validasi dasar
- Format pesanan otomatis ke WhatsApp
- Tombol navigasi Google Maps
- Newsletter demo interaction
- SEO metadata dasar

## Menjalankan project
1. Extract folder project.
2. Buka `index.html` di browser, atau jalankan Live Server di VS Code.
3. Pastikan koneksi internet tersedia untuk Google Fonts dan gambar Unsplash.

## Konfigurasi WhatsApp
Buka `script.js`, cari bagian:

```js
const CONFIG = {
  whatsappNumber: "6281234567890",
  currency: "id-ID",
  storageKey: "kopiLocaloCart"
};
```

Ganti `6281234567890` dengan nomor WhatsApp bisnis format internasional, tanpa `+`, spasi, atau angka 0 di depan. Contoh nomor Indonesia: `6281234567890`.

Nomor yang ada saat ini hanya placeholder demo. Checkout WhatsApp tidak akan berjalan sampai nomor diganti dengan nomor valid.

## Data produk
Data menu berada di array `products` pada `script.js`. Ubah nama, kategori, harga, deskripsi, dan URL gambar sesuai kebutuhan.

Kategori yang didukung:
- `coffee`
- `non-coffee`
- `bites`

## Catatan penting
- Project ini frontend-only; tidak ada backend, database, autentikasi, payment gateway, atau sistem stok.
- Keranjang disimpan di browser pengguna melalui LocalStorage.
- Form newsletter hanya simulasi dan tidak mengumpulkan email.
- Alamat, jam operasional, harga, menu, dan tautan Maps adalah konten contoh. Ganti sebelum digunakan oleh bisnis nyata.
- Foto produk menggunakan URL gambar Unsplash. Untuk deployment komersial, gunakan foto milik bisnis atau gambar yang lisensinya sudah dipastikan.
- Untuk penggunaan produksi, tambahkan backend/order management, kebijakan privasi, validasi server-side, dan integrasi pembayaran bila diperlukan.

## Deployment GitHub Pages
1. Buat repository GitHub, misalnya `kopi-localo`.
2. Upload seluruh isi folder ini ke root repository.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu proses deployment selesai dan buka URL GitHub Pages yang diberikan.

## Portfolio disclosure
Tampilkan project ini sebagai **Concept Project / Demo Website**, bukan sebagai website klien sungguhan jika belum ada klien yang menggunakannya.
