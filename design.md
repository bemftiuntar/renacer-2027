# Renacer — Design System & Style Reference

> Beyond The Tide, Shaping Sustainable Change

**Project:** Renacer – Desa Binaan FTI Untar 2027

**Theme:** hybrid (editorial light canvas dengan deep botanical dark anchors)

Renacer menggabungkan disiplin struktur modern yang lapang dengan estetika natural-elegan bernuansa pesisir dan botani. Alih-alih gelap penuh atau terang monoton, sistem ini memakai ritme kontras: kanvas utama hangat berwarna krem (`#F2E9CE`) dan putih (`#FFFFFF`) yang berselang-seling untuk keterbacaan profil desa, dijepit oleh jangkar hijau tua (`#153B2D`) pada navbar, hero, kotak kutipan, dan footer. Emas (`#C5B947`) dan emas muda (`#E9D477`) berfungsi sebagai aksen terukur — bukan sekadar dekorasi ramai — untuk memandu mata ke tombol aksi utama, bingkai foto, dan judul di atas permukaan gelap. Tipografi memadukan karakter seremonial **Cinzel Decorative** untuk tajuk utama dengan kejernihan geometris **Montserrat** untuk isi, navigasi, dan metadata, dilengkapi sudut membulat lembut, pemisah gelombang organik, serta animasi melayang yang tenang.

---

## Tokens — Colors

| Name | Value | Token | Role |
| --- | --- | --- | --- |
| Deep Forest | `#153B2D` | `--color-deep-forest` | Background navbar, hero base, footer, kotak tagline, teks utama di atas latar terang, teks di atas tombol emas |
| Botanical Green | `#356044` | `--color-botanical-green` | Titik akhir gradasi hero/header, judul kartu, aksen struktural sekunder |
| Moss Olive | `#788746` | `--color-moss-olive` | Sub-judul kecil, tanggal kegiatan, label kategori, lingkaran blur ambient di latar |
| Burnished Gold | `#C5B947` | `--color-burnished-gold` | Fill tombol CTA utama, border foto kegiatan, garis aksen, bingkai kotak kutipan |
| Pale Gold | `#E9D477` | `--color-pale-gold` | Judul di atas background gelap, state hover link & tombol, efek glow/orb ambient |
| Warm Cream | `#F2E9CE` | `--color-warm-cream` | Kanvas halaman utama, permukaan kartu di atas section putih |
| Pure White | `#FFFFFF` | `--color-pure-white` | Background section selang-seling, permukaan kartu di atas section krem, teks isi di atas latar hijau tua |
| Obsidian Reserve | `#000000` | `--color-obsidian-reserve` | Warna cadangan sesuai guide board — digunakan terbatas untuk base bayangan halus (`rgba(0,0,0,0.08)`) atau kebutuhan kontras ekstrem |

---

## Tokens — Typography

### Cinzel Decorative — Headline & Display Typeface · `--font-display`

* **Substitute:** Cinzel, Cormorant Garamond, Georgia, serif
* **Weights:** 400 (Regular), 700 (Bold), 900 (Black)
* **Sizes:** 24px, 28px, 36px, 44px, 56px
* **Line height:** 1.15–1.30
* **Letter spacing:** 0.02em–0.04em (memberi ruang napas pada lekukan serif dekoratif)
* **Role:** Khusus untuk tajuk utama (`h1`–`h3`), judul halaman `/about`, judul section utama, dan kutipan tagline. Tidak digunakan untuk paragraf panjang, tombol, atau teks di bawah 20px agar keterbacaan tetap terjaga.

### Montserrat — Body & UI Typeface · `--font-sans`

* **Substitute:** Plus Jakarta Sans, Inter, ui-sans-serif, system-ui, sans-serif
* **Weights:** 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold), 800 (ExtraBold), 900 (Black)
* **Sizes:** 12px, 14px, 16px, 18px, 20px
* **Line height:** 1.20–1.65
* **Letter spacing:** 0em untuk body, 0.04em–0.08em untuk label kategori/uppercase badge
* **Role:** Menangani seluruh teks isi, deskripsi kartu, menu navbar, tombol CTA, metadata tanggal, label kategori, angka data desa, dan teks footer.

### Type Scale

| Role | Family | Weight | Size (Desktop / Mobile) | Line Height | Letter Spacing | Token |
| --- | --- | --- | --- | --- | --- | --- |
| caption | Montserrat | 600 | 12px / 12px | 1.3 | 0.06em | `--text-caption` |
| body-sm | Montserrat | 400–500 | 14px / 14px | 1.5 | 0.01em | `--text-body-sm` |
| body | Montserrat | 400 | 16px / 15px | 1.65 | 0em | `--text-body` |
| body-lg | Montserrat | 400–500 | 18px / 16px | 1.6 | 0em | `--text-body-lg` |
| card-title | Montserrat / Cinzel Decorative | 700 | 20px / 18px | 1.3 | 0.01em | `--text-card-title` |
| heading-sm (`h3`) | Cinzel Decorative | 700 | 24px / 20px | 1.25 | 0.02em | `--text-heading-sm` |
| heading (`h2`) | Cinzel Decorative | 700 | 36px / 28px | 1.2 | 0.03em | `--text-heading` |
| heading-lg (`h1` About) | Cinzel Decorative | 700 | 44px / 32px | 1.15 | 0.03em | `--text-heading-lg` |
| quote-display | Cinzel Decorative | 700 | 32px / 22px | 1.3 | 0.04em | `--text-quote` |

### Border Radius

| Element | Value | Token |
| --- | --- | --- |
| badges & pills | 9999px | `--radius-pill` |
| buttons | 32px | `--radius-button` |
| quote callout / hero frames | 24px | `--radius-frame` |
| cards & info boxes | 16px | `--radius-card` |
| thumbnails / inner images | 12px | `--radius-media` |
| default | 8px | `--radius-default` |

### Layout

* **Page max-width:** 1200px (dengan horizontal padding `24px` desktop, `16px` mobile)
* **Section vertical padding:** 80px–96px desktop / 56px mobile
* **Grid gap:** 24px–32px
* **Card padding:** 24px (konten teks di dalam kartu foto) / 28px (kartu info data desa)
* **Element gap:** 12px–16px

---

## Components

### Sticky Top Navigation Bar

**Role:** Navigasi utama lintas halaman (`/` dan `/about`) yang konsisten dan ringkas.

Sticky di bagian atas viewport (`height: 72px`), latar `#153B2D` (atau `rgba(21, 59, 45, 0.92)` dengan `backdrop-filter: blur(12px)` saat scroll) serta garis bawah halus `1px solid rgba(197, 185, 71, 0.25)`. Logo Renacer di kiri (`height: 40px–44px`), tautan **Home** dan **About** di kanan dalam Montserrat 15px weight 500 berwarna `#FFFFFF`. Hover link berubah ke `#E9D477` disertai garis bawah animasi yang melebar dari kiri ke kanan (`scaleX(0)` ke `scaleX(1)`). **Tidak ada tombol CTA di navbar.** Di layar mobile (< 768px), link berubah menjadi ikon hamburger yang membuka drawer/dropdown hijau tua.

### Primary CTA Button (Burnished Gold)

**Role:** Titik fokus aksi utama — digunakan pada "Lihat Kegiatan" di Hero dan "Tentang Desa" di Banner CTA Penutup.

Fill `#C5B947`, teks `#153B2D` (kontras tinggi, tidak menggunakan putih di atas emas) dalam Montserrat 16px weight 600, `border-radius: 32px` (pill), padding `14px 28px`, tanpa border. Hover: background bergeser ke `#E9D477`, tombol naik `-2px`, ditambah glow halus `0 8px 24px rgba(197, 185, 71, 0.28)`.

### Full-Bleed Hero Section (`/`)

**Role:** Kesan pertama, pengenalan identitas Renacer, dan pintu masuk menuju daftar kegiatan.

Latar gradasi vertikal/diagonal dari `#153B2D` ke `#356044` dengan tinggi minimal `90vh`–`100vh` (responsif). Di bagian latar terdapat 2–3 lingkaran blur ambient (`filter: blur(80px)`) berwarna `#E9D477` (opacity 18%) dan `#788746` (opacity 25%) yang bergerak perlahan. Konten menampilkan Logo Renacer PNG ukuran besar sebagai focal headline (memuat nama, "Desa Binaan FTI Untar 2027", dan tagline), sub-headline Montserrat 18px weight 400 berwarna `#F2E9CE` (max-width `600px`), dan tombol CTA "Lihat Kegiatan" (smooth scroll ke `#kegiatan`). Di sisi kanan (desktop) atau bawah (mobile), tampil 3 foto kegiatan berbingkai `2px solid #C5B947` dengan sudut `20px` yang melayang naik-turun pada durasi berbeda. Bagian bawah hero ditutup **pemisah gelombang (SVG wave divider)** yang menyatu mulus ke warna section berikutnya (`#F2E9CE`).

### Highlight Activity Card (`Highlight Kegiatan`)

**Role:** Menampilkan 6 program utama Desa Binaan 2027 dari yang akan disediakan.

Grid responsif: 3 kolom (desktop), 2 kolom (tablet), 1 kolom (mobile). Permukaan kartu `#FFFFFF` di atas kanvas `#F2E9CE`, `border-radius: 16px`, border halus `1px solid rgba(53, 96, 68, 0.14)`, overflow hidden.

* **Media:** Foto rasio `16:10` dengan garis aksen bawah tipis `#C5B947` (`2px`), zoom halus (`scale(1.05)`, 500ms) saat kartu di-hover.
* **Metadata row:** Badge kategori (pill background `rgba(120, 135, 70, 0.14)`, teks `#356044` / `#788746` uppercase 12px weight 600) sejajar dengan tanggal kegiatan (Montserrat 13px weight 500 `#788746`).
* **Konten:** Judul dalam Montserrat 20px weight 700 berwarna `#356044`, deskripsi singkat 2–3 baris dalam `#153B2D` (opacity 85%) 15px line-height 1.6.
* **Hover:** Kartu naik `-6px` dengan bayangan halus `0 16px 32px rgba(21, 59, 45, 0.10)` dan border berubah menjadi `#C5B947`.

### Tagline Quote Callout

**Role:** Jeda visual elegan dan pengganti section Why Us di halaman Home.

Kontainer `#153B2D` dengan `border-radius: 24px`, padding `56px 32px`, dibingkai garis `1.5px solid #C5B947` (opsional double inner frame halus `rgba(233, 212, 119, 0.25)`). Teks kutipan *"Beyond The Tide, Shaping Sustainable Change"* rata tengah dalam Cinzel Decorative 32px (desktop) / 22px (mobile) weight 700 berwarna `#E9D477`, diapit garis aksen emas pendek di atas/bawah.

### Closing CTA Banner

**Role:** Mengarahkan pengunjung dari halaman Home menuju profil desa di `/about`.

Section ringan berlatar `#FFFFFF` (atau kartu lebar `#F2E9CE` berbingkai garis tipis `#C5B947`) dengan padding vertikal `72px`. Judul *"Kenali Desa Kami Lebih Dekat"* dalam Cinzel Decorative 32px `#153B2D`, sub-teks ringkas dalam Montserrat 16px, dan tombol Primary CTA *"Tentang Desa"* menuju `/about`.

### About Page Header (`/about`)

**Role:** Pembuka halaman profil Desa Binuang Kampung Cereme.

Gradasi `#153B2D` ke `#356044`, tinggi proporsional (`320px–380px`), dilengkapi lingkaran blur ambient emas-olive yang bergerak pelan dan pemisah gelombang SVG di sisi bawah. Judul *"Tentang Desa Binuang Kampung Cereme"* dalam Cinzel Decorative 44px `#E9D477`, sub-teks pengantar dalam Montserrat 17px `#F2E9CE`.

### Village Quick-Fact Card (`Data Singkat Desa`)

**Role:** Menampilkan 4 metrik inti desa (Lokasi, Jumlah Penduduk, Luas Wilayah, Mata Pencaharian).

Grid 4 kolom (desktop), 2 kolom (tablet), 1 kolom (mobile). Permukaan `#F2E9CE` di atas section `#FFFFFF` (atau sebaliknya), `border-radius: 16px`, padding `28px 24px`, aksen garis atas `3px solid #C5B947`. Label kategori dalam Montserrat 12px uppercase weight 600 `#788746`, nilai utama dalam Montserrat 20px–22px weight 700 `#153B2D`.

### Featured Potential Card (`Potensi Unggulan`)

**Role:** Menampilkan 3 keunggulan desa (Hasil Laut, Wisata Alam, UMKM Lokal).

Grid 3 kolom (desktop) / 1 kolom (mobile). Kartu foto rasio `4:3`, sudut `16px`, bingkai halus `#C5B947` saat hover, foto zoom pelan saat hover, judul `#356044` dan deskripsi ringkas di bawah foto.

### Floating Photo Frame & Village Gallery

**Role:** Visual organik untuk Profil Desa (1 foto melayang), Sejarah (foto di sisi kiri), dan Galeri (4 foto potret melayang).

Foto bersudut `20px` dengan border `2px solid #C5B947` dan bayangan lembut `0 14px 30px rgba(21, 59, 45, 0.14)`. Pada Galeri `/about`, 4 foto potret (`aspect-ratio: 3/4`) disusun dalam grid 4 kolom (2 kolom mobile) dengan posisi vertikal sedikit bergeser (staggered offset) dan animasi mengambang yang berbeda durasi/delay antar foto.

### Global Footer

**Role:** Identitas penutup, informasi kontak desa (tanpa form/peta), dan navigasi cepat pada kedua halaman.

Latar `#153B2D` dengan border atas `2px solid #C5B947`, teks utama `#F2E9CE` dan judul kolom `#E9D477` (Montserrat 14px uppercase weight 600). Layout 3 kolom di desktop (1 kolom di mobile):

1. **Brand:** Logo Renacer + deskripsi singkat program Desa Binaan FTI Untar 2027.
2. **Kontak Desa:** Alamat, Telepon, Email, dan Jam Operasional (teks biasa/link `tel:` & `mailto:`, tanpa form & tanpa embed Maps).
3. **Navigasi Cepat:** Link Home dan About (hover `#E9D477`).
Baris paling bawah dipisahkan garis tipis `rgba(242, 233, 206, 0.15)` berisi copyright.

---

## Motion & Animation

Seluruh gerak bersifat tenang, organik (seperti ombak pelan — selaras dengan *"Beyond The Tide"*), dan tidak mengganggu pembacaan.

| Behavior | Specification | Timing / Easing |
| --- | --- | --- |
| **Floating Photo Bobbing** | `translateY(0px) -> translateY(-10px) -> translateY(0px)` terus-menerus | `5s`–`7s`, `ease-in-out`, infinite, delay staggered (`0s`, `1.2s`, `2.4s`, `0.6s`) |
| **Ambient Blur Orbs** | Pergeseran posisi `±20px` & skala `1 -> 1.08` pada lingkaran blur emas/olive di Hero & Header About | `12s`–`16s`, `ease-in-out`, alternate infinite |
| **Scroll Reveal** | Section & kartu muncul dari `opacity: 0; translateY(24px)` ke `opacity: 1; translateY(0)` | `600ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, stagger `80ms` antar kartu |
| **Card & Photo Hover** | Kartu `translateY(-6px)`, foto di dalam `scale(1.05)` | `300ms` (kartu) / `500ms` (foto), `ease-out` |
| **Nav & Button Hover** | Garis bawah link `scaleX(0 -> 1)`, tombol `translateY(-2px)` | `250ms`, `ease-out` |
| **Reduced Motion** | Wajib membungkus animasi dalam `@media (prefers-reduced-motion: reduce)` | Matikan floating, orb drift, dan translasi scroll (cukup tampil langsung tanpa geser) |

---

## Do's and Don'ts

### Do

* Gunakan teks `#153B2D` (Deep Forest) di atas tombol emas `#C5B947` agar rasio kontras tetap tinggi dan mudah dibaca
* Selang-selingkan latar section konten antara `#F2E9CE` (Warm Cream) dan `#FFFFFF` (Pure White) untuk menciptakan ritme visual tanpa perlu banyak garis pemisah
* Gunakan **Cinzel Decorative** khusus untuk judul `h1`–`h3` dan kutipan tagline dengan ukuran minimal 20px–24px
* Terapkan warna `#E9D477` (Pale Gold) untuk judul dan hover link di atas permukaan gelap `#153B2D`
* Pastikan setiap animasi melayang dan transisi scroll otomatis nonaktif saat `prefers-reduced-motion: reduce` aktif
* Pertahankan navbar minimalis: hanya Logo + menu **Home** dan **About** (hamburger di mobile)

### Don't

* Jangan menaruh teks putih `#FFFFFF` di atas tombol `#C5B947` atau `#E9D477` — kontrasnya terlalu rendah
* Jangan memakai **Cinzel Decorative** untuk paragraf isi, deskripsi kartu, metadata tanggal, atau label tombol
* Jangan menggunakan sudut tajam (`0px`–`4px`) pada kartu, tombol, atau bingkai foto — sistem ini berkarakter organik membulat
* Jangan menumpuk warna emas `#C5B947` sebagai latar section penuh; emas adalah aksen, bukan kanvas
* Jangan menambahkan fitur di luar spesifikasi v1 (tombol CTA di navbar, floating WhatsApp, form kontak, embed Google Maps, social proof, atau halaman tambahan)
* Jangan memakai `#000000` untuk teks body utama — gunakan `#153B2D` agar nuansa natural tetap kohesif

---

## Surfaces

| Level | Name | Value | Purpose |
| --- | --- | --- | --- |
| 0 (Light Base) | Warm Cream | `#F2E9CE` | Kanvas utama halaman, menciptakan nuansa hangat dan natural |
| 0 (Light Alt) | Pure White | `#FFFFFF` | Kanvas section selang-seling agar hierarki antar bagian jelas |
| 1 (Elevated Card) | Inverse Light | `#FFFFFF` / `#F2E9CE` | Kartu selalu kontras satu tingkat dengan section di belakangnya (kartu putih di atas krem, kartu krem di atas putih) |
| 2 (Dark Anchor) | Deep Forest | `#153B2D` | Navbar, Hero, Header About, Kotak Kutipan Tagline, dan Footer |
| 2 (Dark Gradient) | Botanical Green | `#356044` | Gradasi kedalaman pada Hero dan Header About |

---

## Elevation

Berbeda dari tampilan datar total tanpa dimensi, Renacer menggunakan **elevasi organik yang sangat halus** berupa kombinasi kontras permukaan (`#FFFFFF` di atas `#F2E9CE`) dan bayangan bernuansa hijau tua (`rgba(21, 59, 45, 0.08)` hingga `0.14`), bukan abu-abu gelap/hitam pekat. Saat idle, kartu duduk tenang dengan border tipis; saat di-hover, elevasi meningkat perlahan bersamaan dengan gerak naik `-6px` dan aksen border emas `#C5B947`.

---

## Imagery

Fotografi nyata kegiatan mahasiswa dan potret alam/masyarakat Desa Binuang Kampung Cereme adalah tulang punggung visual website ini. Foto harus tampil hangat, jernih, dan natural (tidak terlalu desaturated). Setiap foto utama dibingkai sudut membulat (`16px`–`20px`) dan aksen garis tipis `#C5B947` agar serasi dengan logo Renacer yang memiliki outline emas dan efek glow. Pada tahap pengembangan sebelum dokumentasi asli tersedia, gunakan placeholder foto berasio konsisten (`16:10` untuk kartu kegiatan, `4:3` untuk potensi unggulan, `3:4` untuk galeri potret) dengan overlay label placeholder yang rapi. Pemisah antar bagian gelap dan terang memakai kurva gelombang organik (SVG wave) yang merepresentasikan tema *"Beyond The Tide"*.

---

## Layout & Sitemap

Seluruh konten mengalir dalam container `max-width: 1200px` dengan navigasi top-bar sticky tanpa sidebar. Website terdiri dari **2 halaman**:

1. **Home (`/`)**
* **Sticky Navbar:** Logo kiri, link Home & About kanan (hamburger di mobile).
* **Hero Section (`#153B2D` → `#356044`):** Logo Renacer besar, sub-headline, CTA "Lihat Kegiatan", 3 foto kegiatan melayang, ambient blur orbs, wave divider.
* **Highlight Kegiatan (`#F2E9CE`):** Grid 6 kartu kegiatan dari `data/kegiatan.js` (Sosialisasi Anak, Sosialisasi Sampah, Malam Festival, Pelatihan Digital UMKM, Penghijauan dan Bersih Pantai, Penyuluhan Hidup Sehat).
* **Kutipan Tagline (`#FFFFFF` outer / `#153B2D` inner box):** *"Beyond The Tide, Shaping Sustainable Change"* berbingkai emas.
* **Banner CTA Penutup (`#F2E9CE`):** *"Kenali Desa Kami Lebih Dekat"* + tombol *"Tentang Desa"* → `/about`.
* **Footer (`#153B2D`):** Logo, deskripsi program, kontak desa, navigasi cepat, copyright.


2. **About (`/about`)**
* **Page Header (`#153B2D` → `#356044`):** *"Tentang Desa Binuang Kampung Cereme"*, sub-teks, ambient orbs, wave divider.
* **Profil Desa (`#F2E9CE`):** Split 2 kolom — teks pengantar kiri, 1 foto melayang kanan.
* **Data Singkat Desa (`#FFFFFF`):** Grid 4 kartu info (Lokasi, Jumlah Penduduk, Luas Wilayah, Mata Pencaharian).
* **Sejarah (`#F2E9CE`):** Split 2 kolom — foto di sisi kiri, teks sejarah desa di sisi kanan.
* **Potensi Unggulan (`#FFFFFF`):** Grid 3 kartu foto (Hasil Laut, Wisata Alam, UMKM Lokal).
* **Galeri (`#F2E9CE`):** 4 foto potret desa melayang dengan animasi staggered.
* **Footer (`#153B2D`):** Identik dengan halaman Home.



---

## Agent Prompt Guide

**Quick Color Reference**

* Dark Anchor (Navbar / Hero / Footer / Primary Text): `#153B2D` Deep Forest
* Dark Gradient / Card Title: `#356044` Botanical Green
* Muted Meta / Date / Sub-label: `#788746` Moss Olive
* Primary CTA Fill / Photo Border / Accent Line: `#C5B947` Burnished Gold
* Dark-BG Heading / Hover State: `#E9D477` Pale Gold
* Light Canvas Primary: `#F2E9CE` Warm Cream
* Light Canvas Alternate / Card Surface: `#FFFFFF` Pure White

**Example Component Prompts**

1. **Activity Card:** Create a responsive activity card on `#F2E9CE` canvas: `#FFFFFF` surface, `16px` radius, `1px solid rgba(53, 96, 68, 0.14)` border. Top `16:10` image with `2px` bottom `#C5B947` border that zooms to `scale(1.05)` on card hover. Inside `24px` padding: top row with pill category badge (`rgba(120, 135, 70, 0.14)` bg, `#356044` text, 12px Montserrat SemiBold uppercase) and date (`#788746`, 13px Montserrat Medium); title in 20px Montserrat Bold `#356044`; 2–3 line description in 15px Montserrat Regular `#153B2D`. Card lifts `-6px` on hover with `#C5B947` border.
2. **Hero Section (`/`):** Create a full-bleed hero with gradient `#153B2D` to `#356044`, two slow-moving blurred ambient circles (`#E9D477` and `#788746`), and a bottom SVG wave transitioning cleanly into `#F2E9CE`. Display the glowing Renacer PNG logo as the main headline, sub-headline in 18px Montserrat `#F2E9CE`, gold pill CTA button (`#C5B947` bg, `#153B2D` 16px SemiBold text, smooth scroll to `#kegiatan`), and 3 floating photos bordered with `2px solid #C5B947` and staggered bobbing keyframes respecting `prefers-reduced-motion`.
3. **Tagline Quote Box:** Create a centered callout container (`max-width: 960px`), background `#153B2D`, `24px` border-radius, `1.5px solid #C5B947` border, `56px 32px` padding. Display `"Beyond The Tide, Shaping Sustainable Change"` in Cinzel Decorative 32px (22px mobile) Bold, color `#E9D477`, letter-spacing `0.04em`, flanked by subtle gold hairline dividers.
4. **Sticky Navbar:** Create a sticky `72px` navbar with `#153B2D` background (slightly translucent with backdrop blur on scroll). Place Renacer logo on the left, and only two navigation links (**Home**, **About**) on the right in Montserrat 15px Medium `#FFFFFF` with `#E9D477` hover text and animated underline. No CTA button. Collapse to a hamburger menu below `768px`.

---

## Typography Philosophy

Renacer menyeimbangkan dua suara yang kontras namun saling menguatkan. **Cinzel Decorative** membawa wibawa, kehangatan budaya, dan rasa seremonial yang cocok dengan identitas program unggulan universitas dan semangat perubahan jangka panjang — digunakan secara hemat hanya pada momen tajuk agar ornamentasinya tidak melelahkan mata. **Montserrat** bertugas menjaga kejernihan informasi di seluruh antarmuka: dari jadwal kegiatan, angka demografi desa, hingga alamat kontak di footer. Perpaduan serif dekoratif ber-tracking lapang dengan sans-serif geometris yang bersih membuat website terasa elegan sekaligus mudah diakses warga desa, mahasiswa, maupun mitra eksternal.
