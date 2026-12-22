import React from 'react'
import Image from 'next/image'
import RenacerNavbar from '@/components/renacer/RenacerNavbar'
import VideoShowcase from '@/components/renacer/VideoShowcase'
import './renacer.css'

const PLANNED_PROGRAMS = [
  {
    index: '01',
    category: 'Edukasi',
    title: 'Sosialisasi Anak',
    description:
      'Kegiatan belajar kreatif dan pendampingan literasi bagi anak-anak Desa Binuang Kampung Cereme.',
  },
  {
    index: '02',
    category: 'Lingkungan',
    title: 'Sosialisasi Sampah',
    description:
      'Edukasi pemilahan dan pengelolaan sampah rumah tangga yang mudah diterapkan sehari-hari oleh warga.',
  },
  {
    index: '03',
    category: 'Budaya',
    title: 'Malam Festival',
    description:
      'Ruang kebersamaan warga dan mahasiswa melalui pertunjukan seni, tradisi lokal, serta panggung komunitas.',
  },
  {
    index: '04',
    category: 'Digital',
    title: 'Pelatihan Digital UMKM',
    description:
      'Pendampingan pencatatan dan pemasaran digital bagi pelaku usaha mikro desa agar jangkauan pasar meluas.',
  },
  {
    index: '05',
    category: 'Lingkungan',
    title: 'Penghijauan dan Bersih Pantai',
    description:
      'Aksi gotong royong menjaga kebersihan pesisir dan penanaman vegetasi untuk keberlanjutan lingkungan desa.',
  },
  {
    index: '06',
    category: 'Kesehatan',
    title: 'Penyuluhan Hidup Sehat',
    description:
      'Sesi berbagi informasi kebersihan diri, pola makan seimbang, dan kebiasaan hidup sehat bersama keluarga desa.',
  },
] as const

export default function HomePage() {
  return (
    <div id="beranda">
      <RenacerNavbar />

      <main>
        {/* Full-Bleed Scene Hero */}
        <section className="rn-hero" aria-labelledby="rn-hero-heading">
          <div className="rn-hero-media" aria-hidden="true">
            <Image
              src="/assets/images/Gemini_Generated_Image_047f9a3203bbd677.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="rn-hero-scene"
            />
          </div>
          <div className="rn-hero-scrim" aria-hidden="true" />

          <div className="rn-container">
            <div className="rn-hero-content">
              <div className="rn-dev-pill">
                <span className="rn-dev-dot" aria-hidden="true" />
                <span>Situs dalam pengembangan · Menuju 2027</span>
              </div>

              <h1 id="rn-hero-heading" className="sr-only">
                Renacer — Desa Binaan FTI Untar 2027
              </h1>

              <div className="rn-hero-emblem">
                <span className="rn-logo-crop">
                  <Image
                    src="/assets/logo/LOGO RENACER.png"
                    alt="Renacer — Desa Binaan FTI Untar 2027: Beyond The Tide, Shaping Sustainable Change"
                    width={960}
                    height={960}
                    sizes="(max-width: 768px) 340px, 460px"
                    priority
                    className="rn-logo-crop-img"
                  />
                </span>
              </div>

              <p className="rn-hero-subtitle">
                Halaman resmi program pengabdian mahasiswa FTI Universitas Tarumanagara bersama
                warga Desa Binuang Kampung Cereme sedang kami siapkan. Sambil menunggu peluncuran,
                simak cuplikan perjalanan kami di bawah ini.
              </p>

              <div className="rn-hero-actions">
                <a href="#pratinjau" className="rn-btn-primary">
                  <span>Tonton pratinjau</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14" />
                    <path d="m19 12-7 7-7-7" />
                  </svg>
                </a>

                <a href="#program" className="rn-link-secondary">
                  Lihat rencana program
                </a>
              </div>
            </div>
          </div>

          <div className="rn-wave" aria-hidden="true">
            <svg viewBox="0 0 1440 84" preserveAspectRatio="none">
              <path
                d="M0,48 C240,86 520,10 820,44 C1060,72 1280,26 1440,42 L1440,84 L0,84 Z"
                fill="#F2E9CE"
              />
            </svg>
          </div>
        </section>

        {/* Section 2: Video Preview & Development Status (#F2E9CE Warm Cream) */}
        <section id="pratinjau" className="rn-section rn-section-cream">
          <div className="rn-container">
            <div className="rn-section-header">
              <span className="rn-eyebrow">Cuplikan dokumentasi</span>
              <h2 className="rn-heading">Sekilas Perjalanan di Desa</h2>
              <p className="rn-lead">
                Pratinjau awal kebersamaan mahasiswa FTI Untar dan warga sementara arsip foto serta
                halaman profil desa lengkap sedang disusun.
              </p>
            </div>

            <VideoShowcase />

            <div className="rn-info-grid">
              <div className="rn-info-card">
                <span className="rn-info-label">Lokasi desa binaan</span>
                <p className="rn-info-value">Desa Binuang, Kampung Cereme</p>
                <p className="rn-info-note">
                  Profil demografi, sejarah, dan potensi lokal desa akan tayang di halaman Tentang.
                </p>
              </div>

              <div className="rn-info-card">
                <span className="rn-info-label">Penyelenggara</span>
                <p className="rn-info-value">FTI Universitas Tarumanagara</p>
                <p className="rn-info-note">
                  Kolaborasi mahasiswa bersama BEM FTI dan DPM FTI Untar untuk Desa Binaan 2027.
                </p>
              </div>

              <div className="rn-info-card">
                <span className="rn-info-label">Status pengembangan</span>
                <p className="rn-info-value">Halaman pratinjau sementara</p>
                <p className="rn-info-note">
                  Integrasi manajemen konten dan galeri kegiatan sedang dipersiapkan sebelum rilis.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: 6 Planned Activities (#FFFFFF Pure White) */}
        <section id="program" className="rn-section rn-section-white">
          <div className="rn-container">
            <div className="rn-section-header">
              <span className="rn-eyebrow">Rencana kegiatan 2027</span>
              <h2 className="rn-heading">Enam Program Utama</h2>
              <p className="rn-lead">
                Daftar kegiatan inti Renacer yang akan dilengkapi dokumentasi foto dan laporan
                pelaksanaan begitu situs diluncurkan penuh.
              </p>
            </div>

            <div className="rn-program-grid">
              {PLANNED_PROGRAMS.map((item) => (
                <article key={item.index} className="rn-program-card">
                  <div className="rn-program-top">
                    <span className="rn-category-pill">{item.category}</span>
                    <span className="rn-program-index">{item.index}</span>
                  </div>
                  <h3 className="rn-program-title">{item.title}</h3>
                  <p className="rn-program-desc">{item.description}</p>
                  <p className="rn-program-footer">Dokumentasi sedang disiapkan</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Tagline Quote Callout (#F2E9CE Warm Cream outer / #153B2D inner) */}
        <section className="rn-section rn-section-cream" aria-label="Semboyan Renacer">
          <div className="rn-container">
            <div className="rn-quote-box">
              <span className="rn-gold-rule" aria-hidden="true" />
              <blockquote className="rn-quote-text">
                Beyond The Tide, Shaping Sustainable Change
              </blockquote>
              <span className="rn-gold-rule" aria-hidden="true" />
              <p className="rn-quote-caption">Renacer — Desa Binaan FTI Untar 2027</p>
            </div>
          </div>
        </section>

        {/* Section 5: Institutional Lockup (#FFFFFF Pure White for crisp dark/color logos) */}
        <section className="rn-section rn-section-white" aria-labelledby="rn-partners-heading">
          <div className="rn-container">
            <div className="rn-section-header rn-section-header-center">
              <span className="rn-eyebrow">Diselenggarakan oleh</span>
              <h2 id="rn-partners-heading" className="rn-heading-sm">
                Keluarga Besar FTI Untar
              </h2>
            </div>

            <div className="rn-partners-row">
              <div className="rn-partner-slot">
                <div className="rn-partner-fti">
                  <Image
                    src="/assets/logo/LOGO FTI.png"
                    alt="Fakultas Teknologi Informasi Universitas Tarumanagara"
                    width={320}
                    height={320}
                    sizes="160px"
                  />
                </div>
              </div>

              <span className="rn-partner-divider" aria-hidden="true" />

              <div className="rn-partner-slot">
                <div className="rn-partner-bem">
                  <Image
                    src="/assets/logo/LOGO BEM FTI WARNA.png"
                    alt="Badan Eksekutif Mahasiswa FTI Universitas Tarumanagara"
                    width={360}
                    height={360}
                    sizes="180px"
                  />
                </div>
              </div>

              <span className="rn-partner-divider" aria-hidden="true" />

              <div className="rn-partner-slot">
                <div className="rn-partner-dpm">
                  <Image
                    src="/assets/logo/LOGO DPM FTI.png"
                    alt="Dewan Perwakilan Mahasiswa FTI Universitas Tarumanagara"
                    width={180}
                    height={128}
                    sizes="160px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer (#153B2D Deep Forest with 2px Burnished Gold top border) */}
      <footer className="rn-footer">
        <div className="rn-container">
          <div className="rn-footer-grid">
            <div className="rn-footer-brand">
              <span className="rn-logo-crop">
                <Image
                  src="/assets/logo/LOGO RENACER.png"
                  alt="Renacer — Desa Binaan FTI Untar 2027"
                  width={400}
                  height={400}
                  sizes="184px"
                  className="rn-logo-crop-img"
                />
              </span>
              <p className="rn-footer-text">
                Program pengabdian mahasiswa Fakultas Teknologi Informasi Universitas Tarumanagara
                bersama masyarakat Desa Binuang Kampung Cereme.
              </p>
            </div>

            <div className="rn-footer-col">
              <h3 className="rn-footer-heading">Desa Binaan</h3>
              <div className="rn-footer-meta">
                <p>Desa Binuang, Kampung Cereme</p>
                <p>
                  Informasi kontak resmi desa dan halaman profil lengkap akan diterbitkan saat situs
                  selesai dikembangkan.
                </p>
              </div>
            </div>

            <div className="rn-footer-col">
              <h3 className="rn-footer-heading">Navigasi</h3>
              <ul className="rn-footer-nav">
                <li>
                  <a href="#beranda" className="rn-footer-link">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#pratinjau" className="rn-footer-link">
                    Pratinjau video
                  </a>
                </li>
                <li>
                  <a href="#program" className="rn-footer-link">
                    Program 2027
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="rn-footer-bottom">
            <span>© 2027 Renacer — Desa Binaan FTI Untar</span>
            <span>Halaman pratinjau tahap pengembangan</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
