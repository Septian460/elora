# Situs Informasi ELORA — berkas sumber

Hasil pemisahan berkas HTML tunggal menjadi struktur yang bisa dikembangkan.

## Struktur

```
elora-web/
├─ index.html        Halaman utama (semua bagian PRD Bab 4)
├─ unduh.html        Halaman unduh + panduan pemasangan (PRD Bab 5)
├─ privasi.html      Kerangka kebijakan privasi (PRD Bab 10)
├─ css/styles.css    Seluruh gaya, token warna Lampiran A PRD
├─ js/main.js        Seluruh perilaku (tidak ada JS di atribut HTML)
└─ assets/img/       Letakkan gambar di sini
```

Jalankan secara lokal: `python3 -m http.server 8000` lalu buka `http://localhost:8000`.
Membuka `index.html` langsung lewat `file://` juga bisa, tapi gunakan server lokal agar
peringatan pengembangan di konsol aktif.

## Yang berubah dari berkas aslinya

| Hal | Sebelum | Sesudah |
| --- | --- | --- |
| Tailwind | CDN `cdn.tailwindcss.com` + konfigurasi inline | CSS sendiri, tanpa CDN |
| JavaScript | `onclick` dan `onsubmit` di atribut HTML | Seluruhnya di `js/main.js` |
| Teks alternatif gambar | `data-alt` (tidak terbaca pembaca layar) | `alt` yang benar |
| Palet | Sistem warna Material terpisah | Token Lampiran A PRD |
| Atribut SVG | `viewbox` | `viewBox` |
| Ikon | Seluruh set Material Symbols | Dibatasi hanya ikon yang dipakai |

Tailwind CDN dilepas karena mengkompilasi di peramban setiap kali halaman dibuka.
Itu memperlambat tampilan pertama dan bertabrakan dengan NFR-01 di PRD.

## Wajib dilengkapi sebelum publikasi

Cari atribut `data-needs-verification` dan `data-placeholder` di seluruh berkas HTML.
Saat dibuka dari localhost, konsol peramban menampilkan jumlahnya.

1. **Anggota tim** — seluruh kartu masih kosong dan harus diisi nama, peran, serta
   institusi yang sebenarnya, beserta foto asli.
2. **Angka produk** — bobot, baterai, jenis koneksi, versi dan ukuran berkas APK,
   serta checksum SHA-256. Isi hanya dengan angka yang sudah terukur.
3. **Angka pembanding** — harga dan bobot alat konvensional perlu sumber dan tanggal.
4. **Gambar** — letakkan `perangkat-hero.jpg`, `perangkat-detail.jpg`, dan
   `og-image.jpg` (1200×630) di `assets/img/`. Selama belum ada, halaman menampilkan
   kotak penanda, bukan ikon gambar rusak.
5. **Berkas APK** — letakkan di `assets/elora.apk` atau ubah `data-apk-url` pada
   tombol unduh di `index.html`.
6. **Endpoint formulir** — isi `FORM_ENDPOINT` di `js/main.js`. Selama kosong,
   formulir memberi tahu pengunjung untuk mengirim surel, bukan gagal diam-diam.
7. **Domain** — ganti `https://elora.id/` pada tag kanonik dan Open Graph.
8. **Jawaban FAQ** — terutama apakah aplikasi bisa dipakai tanpa perangkat timbangan.

## Catatan aksesibilitas

- Token warna sudah diuji kontras ≥ 4,5:1 untuk teks dan ≥ 3:1 untuk komponen.
- Seluruh konten tetap terlihat bila JavaScript mati; animasi hanya aktif bila JS hidup.
- `prefers-reduced-motion` dihormati.
- Ikon bersifat dekoratif dan disembunyikan bila fontnya gagal dimuat, sehingga nama
  ikon tidak pernah terbaca sebagai teks mentah.
- Target sentuh minimal 44×44 px.

## Catatan performa

- Tanpa kerangka kerja dan tanpa dependensi runtime.
- Font ikon dibatasi hanya pada ikon yang dipakai lewat parameter `icon_names`.
- Gambar memakai `loading="lazy"` kecuali gambar hero.
- Sebelum publikasi, kompres gambar dan ukur dengan Lighthouse profil ponsel.
