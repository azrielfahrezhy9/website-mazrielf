/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

const skills = [
  { badge: 'CS', name: 'CISCO' },
  { badge: 'VL', name: 'VLAN & VTP' },
  { badge: 'RO', name: 'ROAS' },
  { badge: 'LN', name: 'LINUX' },
  { badge: 'WS', name: 'WIND SERVER' },
  { badge: 'CC', name: 'SADP CCTV' },
  { badge: 'PR', name: 'PRINTER' },
  { badge: 'LAN', name: 'CRIMPING LAN' },
  { badge: 'GAS', name: 'APPS SCRIPT' },
  { badge: 'WEB', name: 'HTML / JS' },
  { badge: 'GS', name: 'SHEETS' },
  { badge: 'IT', name: 'SUPPORT' }
];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);

  const perPage = 6;
  const totalPages = Math.ceil(skills.length / perPage);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const nextSlide = () => {
    setCurrentPage(prev => (prev + 1) % totalPages);
  };

  const currentSkills = skills.slice(currentPage * perPage, (currentPage + 1) * perPage);

  return (
    <>
      <div
        className={`overlay ${drawerOpen ? 'open' : ''}`}
        id="overlay"
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
      ></div>

      <aside className={`drawer ${drawerOpen ? 'open' : ''}`} id="drawer" inert={!drawerOpen ? true : undefined}>
        <div className="drawer-header">
          <strong>Menu</strong>
          <button
            className="icon-btn"
            id="closeMenu"
            type="button"
            aria-label="Tutup menu"
            onClick={() => setDrawerOpen(false)}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>
        <nav className="drawer-links" aria-label="Navigasi utama">
          <a href="#beranda" onClick={() => setDrawerOpen(false)}>Beranda</a>
          <a href="#kompetensi" onClick={() => setDrawerOpen(false)}>Kompetensi / Kemampuan</a>
          <a href="#pekerjaan" onClick={() => setDrawerOpen(false)}>Deskripsi / Pekerjaan</a>
          <a href="#kontak" onClick={() => setDrawerOpen(false)}>Silahkan Hubungi Saya</a>
        </nav>
      </aside>

      <header id="beranda" tabIndex={-1}>
        <div className="container navbar">
          <a href="#beranda" className="brand">
            <img src="assets/logo.png" alt="Logo Muhammad Azriel Fahrezhy" className="brand-logo-img" />
            <span className="brand-text">Azriel<br />Fahrezhy</span>
          </a>
          <div className="nav-actions">
            <button
              className="icon-btn"
              id="themeToggle"
              type="button"
              aria-label={theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
              onClick={toggleTheme}
            >
              <i className={theme === 'dark' ? 'fa-regular fa-sun' : 'fa-regular fa-moon'} id="themeIcon" aria-hidden="true"></i>
            </button>
            <div className="divider"></div>
            <button
              className="icon-btn"
              id="openMenu"
              type="button"
              aria-label="Buka menu"
              aria-controls="drawer"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <i className="fa-solid fa-bars" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <p className="hero-subtitle">Siswa TJKT-2025 &amp; IT Support Intern</p>
            <h1 className="hero-title">Hai, Saya Muhammad Azriel Fahrezhy</h1>
            <p className="hero-desc">
              Saya adalah siswa Teknik Komputer dan Jaringan (TJKT-2025) di SMK AL-BAHRI yang
              sedang menjalani Praktik Kerja Lapangan (PKL) di divisi IT PT AMERICAN STANDARD
              (23 November 2026 – 21 Mei 2027). Sehari-hari saya menangani crimping kabel LAN,
              diagnosa jaringan, konfigurasi &amp; backup CCTV (SADP Tools), instalasi ulang Windows,
              perawatan printer kantor, serta membangun aplikasi internal berbasis HTML, JavaScript,
              dan Google Apps Script.
            </p>
            <div className="hero-cta-row">
              <a href="https://wa.me/62881025681757?s=t" target="_blank" rel="noopener noreferrer" className="btn-blue">
                Hubungi Saya
              </a>
              <div className="social-row">
                <a href="https://www.instagram.com/arlflow_?lqvp=ODdtazN5NWZoaWoy" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <i className="fa-brands fa-instagram" aria-hidden="true"></i>
                </a>
                <a href="https://github.com/azrielfahrezhy9" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <i className="fa-brands fa-github" aria-hidden="true"></i>
                </a>
                <a href="https://wa.me/62881025681757?s=t" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <img src="assets/logo.png" alt="Foto profil Muhammad Azriel Fahrezhy" className="hero-photo" />
          </div>
        </section>

        <section className="section-block" id="kompetensi" tabIndex={-1}>
          <h2 className="section-title">Kompetensi / Kemampuan</h2>
          <p className="section-subtitle">Dapat mengkonfigurasi perangkat atau tools dari beberapa vendor</p>

          <div className="carousel-wrap">
            <div className="carousel-track" id="carouselTrack" aria-live="polite">
              {currentSkills.map((skill, idx) => (
                <div className="skill-card" key={idx}>
                  <div className="skill-badge">{skill.badge}</div>
                  <div className="skill-name">{skill.name}</div>
                </div>
              ))}
            </div>
            <button
              className="carousel-arrow"
              id="nextSlide"
              type="button"
              aria-label="Geser kompetensi"
              aria-controls="carouselTrack"
              onClick={nextSlide}
            >
              <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </button>
          </div>
          <div className="carousel-dots" id="carouselDots">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                type="button"
                className="dot"
                aria-label={`Halaman ${index + 1}`}
                aria-controls="carouselTrack"
                aria-current={index === currentPage ? 'true' : 'false'}
                onClick={() => setCurrentPage(index)}
              ></button>
            ))}
          </div>
        </section>

        <section className="section-block" id="pekerjaan" tabIndex={-1}>
          <h2 className="section-title">Deskripsi / Pekerjaan</h2>
          <p className="section-subtitle">Pekerjaan Yang Sedang Berlangsung Atau Sudah Selesai.</p>

          <div className="jobs-grid">
            <div className="job-item">
              <div className="job-frame">
                <img
                  src="https://via.placeholder.com/600x375/2f2f2f/ffffff?text=IT+INTERN+PT+AMERICAN+STANDARD"
                  alt="IT Intern PT American Standard"
                />
              </div>
              <h3 className="job-title">IT INTERN (PKL)</h3>
            </div>

            <div className="job-item">
              <div className="job-frame">
                <img
                  src="https://via.placeholder.com/600x375/2f2f2f/ffffff?text=CCTV+%26+NETWORK+SUPPORT"
                  alt="CCTV dan Network Support"
                />
              </div>
              <h3 className="job-title">CCTV &amp; NETWORK SUPPORT</h3>
            </div>

            <div className="job-item">
              <div className="job-frame">
                <img
                  src="https://via.placeholder.com/600x375/2f2f2f/ffffff?text=TINTASTOK+%26+APPS+SCRIPT"
                  alt="TintaStok dan Google Apps Script"
                />
              </div>
              <h3 className="job-title">TINTASTOK &amp; APPS SCRIPT</h3>
            </div>
          </div>
        </section>

        <section className="section-block" id="kontak" tabIndex={-1}>
          <div className="cta-panel">
            <h2>Silahkan Hubungi Saya</h2>
            <p>
              Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang
              untuk menjadi bagian dari visi Anda.
            </p>
            <a href="https://wa.me/62881025681757?s=t" target="_blank" rel="noopener noreferrer" className="btn-blue">
              Hubungi Saya
            </a>
            <div className="social-row">
              <a href="https://www.instagram.com/arlflow_?lqvp=ODdtazN5NWZoaWoy" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fa-brands fa-instagram" aria-hidden="true"></i>
              </a>
              <a href="https://github.com/azrielfahrezhy9" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <i className="fa-brands fa-github" aria-hidden="true"></i>
              </a>
              <a href="https://wa.me/62881025681757?s=t" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          @Copyright Muhammad Azriel Fahrezhy. All Rights Reserved
        </div>
      </footer>

      <a
        href="https://wa.me/62881025681757?s=t"
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float"
      >
        <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
        <span>Bisa di Bantu.?</span>
      </a>
    </>
  );
}
