# Product Requirements Document (PRD)

## Project Name: Renacer – Desa Binaan FTI Untar 2027

**Status**: Draft v1.1 (Updated for Payload CMS + MongoDB)

**Author**: Antigravity Code Assistant & Kaming (Pair Programming)

**Date**: December 2026

**Design Reference**: `design.md` (Renacer — Design System & Style Reference)

---

## 1. Executive Summary & Purpose

Proyek ini adalah **website profil dan dokumentasi kegiatan** untuk program **Renacer – Desa Binaan FTI Untar 2027** dengan tagline *"Beyond The Tide, Shaping Sustainable Change"*. Website berfungsi sebagai pusat informasi digital mengenai kegiatan pengabdian mahasiswa Fakultas Teknologi Industri Universitas Tarumanagara sekaligus jendela pengenalan profil **Desa Binuang Kampung Cereme**.

Website dibangun dalam struktur dua halaman yang ringkas (`/` dan `/about`), responsif, dan siap dibagikan melalui media sosial, dengan manajemen konten yang ditenagai oleh **Payload CMS** dan database **MongoDB**. Dengan arsitektur CMS ini, tahap awal (Draft v1) dapat diisi data placeholder terstruktur lewat seed/admin panel, sehingga tim panitia dapat langsung memperbarui foto dokumentasi, teks kegiatan, data desa, dan informasi kontak secara mandiri tanpa mengubah kode frontend.

---

## 2. Target Audience & Personas

1. **Warga Desa Binuang Kampung Cereme**
* **Profil**: Masyarakat dan perangkat desa yang menjadi tuan rumah sekaligus mitra utama program Desa Binaan 2027.
* **Kebutuhan**: Tampilan yang hangat, mudah dibaca di perangkat mobile, serta merepresentasikan profil, sejarah, dan potensi unggulan desa mereka dengan bangga.


2. **Mahasiswa & Civitas Akademika FTI Untar**
* **Profil**: Peserta program, dosen, dan mahasiswa Untar yang mengakses maupun membagikan tautan website di media sosial.
* **Kebutuhan**: Dokumentasi 6 program kegiatan utama yang terstruktur rapi, identitas visual Renacer yang kuat, dan navigasi cepat tanpa elemen yang rumit.


3. **Pihak Eksternal (Mitra, Media, & Calon Pendukung Program)**
* **Profil**: Sponsor, jurnalis, komunitas, atau pihak luar yang ingin memahami dampak program dan mengenal lokasi desa binaan.
* **Kebutuhan**: Gambaran singkat misi kolaborasi, data faktual desa (lokasi, penduduk, luas wilayah, mata pencaharian), potensi lokal, serta informasi kontak desa yang mudah ditemukan.


4. **Admin & Tim Publikasi Panitia (Content Editors)**
* **Profil**: Anggota divisi publikasi/dokumentasi Renacer yang bertugas mengganti konten placeholder dengan foto dan copywriting resmi.
* **Kebutuhan**: Panel admin Payload CMS yang sederhana dan jelas untuk mengunggah foto, mengedit daftar kegiatan, serta memperbarui profil dan kontak desa tanpa bergantung pada developer.



---

## 3. Key Core Features & Capabilities

### A. Manajemen Konten Dinamis via Payload CMS & MongoDB

Seluruh konten teks dan foto disimpan di **MongoDB** dan dikelola melalui Payload Admin Panel (`/admin`) dengan struktur data berikut:

* **Collections**:
* `activities` (**Kegiatan**): Menyimpan daftar kegiatan (judul, kategori, tanggal, deskripsi singkat, foto relasi ke `media`, urutan tampil). Diisi 6 kegiatan awal sesuai spesifikasi.
* `media` (**Media**): Penyimpanan terpusat untuk seluruh foto kegiatan, foto profil desa, sejarah, potensi unggulan, dan galeri potret lengkap dengan `alt` text.
* `users` (**Admin Users**): Autentikasi akun panitia untuk mengakses panel `/admin`.


* **Globals** (Konten tunggal per halaman/bagian):
* `home-page`: Sub-headline hero, 3 foto melayang hero, teks kutipan tagline, judul & label banner CTA penutup.
* `about-page`: Header halaman, teks & foto profil desa, array 4 kartu data singkat desa, teks & foto sejarah desa, array 3 kartu potensi unggulan, serta 4 foto galeri desa.
* `site-footer`: Deskripsi singkat program, kontak desa (alamat, telepon, email, jam operasional), dan teks copyright.



### B. Navigasi Ringkas & Struktur Dua Halaman (`/` dan `/about`)

* **Sticky Navbar**: Logo Renacer di sisi kiri dan dua menu navigasi (**Home**, **About**) di sisi kanan dengan efek garis bawah saat hover. Tidak ada tombol CTA di navbar. Otomatis beralih menjadi menu hamburger di layar mobile.
* **Global Footer**: Konsisten di kedua halaman, ditarik dari global `site-footer`; memuat logo, deskripsi singkat program, informasi kontak desa (tanpa form kontak dan tanpa embed Google Maps), navigasi cepat (Home, About), dan copyright. Tautan media sosial belum disertakan pada v1.

### C. Halaman Utama (`/`) — Branding & Dokumentasi Kegiatan

* **Hero Section**: Menampilkan Logo Renacer PNG ukuran besar (memuat nama program, *"Desa Binaan FTI Untar 2027"*, dan tagline), sub-headline kolaborasi mahasiswa FTI Untar bersama warga desa, tombol CTA *"Lihat Kegiatan"* (smooth scroll ke section kegiatan), 3 foto kegiatan yang melayang pelan, lingkaran blur ambient warna emas dan olive, serta pemisah gelombang SVG di bagian bawah.
* **Highlight Kegiatan**: Grid responsif berisi **6 kartu kegiatan** yang diambil dari collection `activities` di MongoDB. Setiap kartu menampilkan foto, badge kategori, tanggal, judul, dan deskripsi singkat:
1. **Sosialisasi Anak** (Edukasi)
2. **Sosialisasi Sampah** (Lingkungan)
3. **Malam Festival** (Budaya)
4. **Pelatihan Digital UMKM** (Digital)
5. **Penghijauan dan Bersih Pantai** (Lingkungan)
6. **Penyuluhan Hidup Sehat** (Kesehatan)


* **Kutipan Tagline (Pengganti Why Us)**: Kotak hijau tua (`#153B2D`) berbingkai emas (`#C5B947`) berisi tagline *"Beyond The Tide, Shaping Sustainable Change"*.
* **Banner CTA Penutup**: Ajakan *"Kenali Desa Kami Lebih Dekat"* dengan tombol *"Tentang Desa"* menuju `/about`.

### D. Halaman Tentang (`/about`) — Profil Desa Binuang Kampung Cereme

* **Page Header**: Judul *"Tentang Desa Binuang Kampung Cereme"* dengan sub-teks singkat, latar gradasi hijau tua ke hijau botani, lingkaran blur bergerak, dan pemisah gelombang SVG.
* **Profil Desa**: Teks pengantar mengenai desa dan program Desa Binaan, dilengkapi 1 foto melayang.
* **Data Singkat Desa**: Grid 4 kartu informasi inti (Lokasi, Jumlah Penduduk, Luas Wilayah, Mata Pencaharian).
* **Sejarah Desa**: Narasi sejarah desa dengan penempatan foto di sisi kiri.
* **Potensi Unggulan**: Grid 3 kartu foto yang menyoroti **Hasil Laut**, **Wisata Alam**, dan **UMKM Lokal**.
* **Galeri Desa**: 4 foto potret desa yang melayang dengan ritme animasi berbeda antar foto.

### E. Animasi Ringan & Aksesibilitas

* **Floating & Ambient Motion**: Foto melayang naik-turun terus-menerus dengan durasi dan jeda berbeda antar elemen; lingkaran blur latar bergerak perlahan.
* **Scroll & Hover Micro-Interactions**: Section dan kartu muncul dengan fade + slide up berurutan saat di-scroll; kartu terangkat dan foto zoom pelan saat di-hover; link menampilkan garis bawah dan tombol terangkat saat di-hover.
* **Reduced Motion**: Seluruh animasi gerak otomatis dinonaktifkan bagi pengguna dengan preferensi sistem `prefers-reduced-motion: reduce`.

### F. Batasan Ruang Lingkup (Out of Scope v1)

Untuk menjaga fokus dan kecepatan rilis, fitur berikut **secara eksplisit tidak disertakan** pada v1:

* Halaman terpisah untuk Layanan/Produk, Portofolio, Artikel/Berita, dan Kontak.
* Section Social Proof/Klien, Testimoni, Visi & Misi, Profil Tim, dan Pencapaian.
* Integrasi pihak ketiga: tombol floating WhatsApp, Google Analytics/Pixel, pembayaran/booking kalender, newsletter, formulir kontak, embed Google Maps, dan tautan media sosial.

---

## 4. Technical Constraints & Tech Stack

* **Framework Frontend**: Next.js (App Router) & React — data halaman diambil langsung di sisi server menggunakan Payload Local API agar cepat dan SEO-friendly.
* **CMS & Backend**: **Payload CMS 3.x** (terintegrasi native di dalam project Next.js App Router melalui route group terpisah antara `(frontend)` dan `(payload)`).
* **Database**: **MongoDB** menggunakan adapter `@payloadcms/db-mongodb` (MongoDB Atlas untuk staging/production, atau MongoDB lokal saat development).
* **Styling & Design System**: Tailwind CSS v4 mengikuti token warna (`#153B2D`, `#356044`, `#788746`, `#C5B947`, `#E9D477`, `#F2E9CE`, `#FFFFFF`), tipografi (**Cinzel Decorative** & **Montserrat**), spacing, dan komponen di `design.md`. CSS frontend dipisahkan dalam route group `(frontend)` agar tidak bertabrakan dengan styling panel admin Payload.
* **Animasi**: CSS Keyframes / Framer Motion ringan yang menghormati `@media (prefers-reduced-motion: reduce)`.
* **Media Storage**: Dikelola lewat collection `media` Payload CMS. Untuk deployment di platform serverless (seperti Vercel), gunakan storage adapter eksternal (misal Vercel Blob, Cloudflare R2, atau S3-compatible) karena filesystem serverless bersifat sementara.
* **Aset Visual**: Logo Renacer (PNG putih dengan outline emas dan efek glow) disimpan sebagai aset statis aplikasi (`/public`). Foto kegiatan, foto desa, dan copywriting awal diisi placeholder lewat seed script Payload.
* **Bahasa**: Bahasa Indonesia di seluruh antarmuka; tagline *"Beyond The Tide, Shaping Sustainable Change"* tetap berbahasa Inggris sesuai logo.
* **Hosting & Domain**: Domain dan hosting belum dibeli. Karena menggunakan Payload CMS + MongoDB, **hosting wajib mendukung Node.js runtime** (misalnya Vercel yang dihubungkan ke MongoDB Atlas, atau VPS/cloud hosting Node.js). Opsi static export (`output: 'export'`) tidak digunakan karena route `/admin` dan `/api` membutuhkan server.

---

## 5. Future Roadmap & Goals

### Phase 1: Draft v1 — Setup Payload CMS, UI & Placeholder (Current Goal)

* Inisialisasi Next.js + Payload CMS 3.x + koneksi MongoDB (`@payloadcms/db-mongodb`).
* Pembuatan schema Collections (`activities`, `media`, `users`) dan Globals (`home-page`, `about-page`, `site-footer`) beserta seed script untuk 6 kegiatan dan konten placeholder.
* Implementasi penuh UI halaman `/` dan `/about` sesuai `design.md`, termasuk responsivitas desktop/mobile, animasi ringan, dan dukungan `prefers-reduced-motion`.
* Deploy staging ke environment Node.js (misal Vercel + MongoDB Atlas) untuk uji coba edit konten oleh panitia.

### Phase 2: Finalisasi Konten via CMS & Go-Live

* Penggantian seluruh foto placeholder dan copywriting final (kegiatan, profil, statistik desa, dan kontak footer) langsung melalui Payload Admin Panel tanpa perubahan kode.
* Penambahan field tautan media sosial di global `site-footer` apabila akun resmi sudah siap ditampilkan.
* Pembelian dan koneksi custom domain, konfigurasi revalidation/caching Next.js saat konten di-update dari CMS, serta optimasi Open Graph metadata untuk pratinjau media sosial.

### Phase 3: Pengembangan Pasca-Rilis (Opsional)

* Penambahan halaman detail per kegiatan (`/kegiatan/[slug]`) atau galeri dokumentasi pasca-pelaksanaan program menggunakan collection `activities` yang sudah ada.
* Penambahan embed Google Maps lokasi Desa Binuang Kampung Cereme dan formulir kontak/kolaborasi mitra yang tersimpan di MongoDB.
* Integrasi analitik pengunjung ringan untuk memantau jangkauan publikasi media sosial.