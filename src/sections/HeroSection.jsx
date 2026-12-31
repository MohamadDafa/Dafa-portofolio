
import {
  ArrowRight,
  Download,
  Code2,
  Sparkles,
  Database,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const HeroSection = () => {
  const fotoProfil = `${import.meta.env.BASE_URL}images/dafa-profile.jpg`;

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">

        {/* KONTEN SEBELAH KIRI */}

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-label">
            <span className="status-dot" />
            SELAMAT DATANG DI PORTOFOLIO SAYA
          </span>

          <div className="hero-intro">
            <span className="hero-greeting">
              Halo, saya
            </span>

            <h1>
              Mohamad Dafa
              <br />
              <span>Pamungkas.</span>
            </h1>
          </div>

          <div className="hero-role">
            <Code2 size={19} />
            <h2>Pengembang Web & Data Science</h2>
          </div>

          <p className="hero-description">
  Saya merupakan mahasiswa Sistem Informasi yang memiliki minat
  pada pengembangan web dan data science. Saya berfokus membangun
  aplikasi web yang fungsional serta mengolah dan menganalisis
  data untuk menghasilkan informasi yang bernilai. Saya senantiasa
  mengembangkan kemampuan teknis melalui berbagai proyek dan
  pembelajaran berkelanjutan.
</p>

          {/* TOMBOL */}

          <div className="hero-buttons">
            <button
              type="button"
              className="hero-btn-primary"
              onClick={scrollToProjects}
            >
              Lihat Proyek Saya
              <ArrowRight size={18} />
            </button>

            <a
              href={`${import.meta.env.BASE_URL}cv/dafa-cv.pdf`}
              download="CV-Mohamad-Dafa-Pamungkas.pdf"
              className="hero-btn-secondary"
            >
              <Download size={18} />
              Unduh CV
            </a>
          </div>

          {/* MEDIA SOSIAL */}

          <div className="hero-social-area">
            <span className="hero-social-label">
              TEMUKAN SAYA DI
            </span>

            <div className="hero-socials">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={19} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* FOTO PROFIL SEBELAH KANAN */}

        <motion.div
          className="hero-visual hero-photo-visual"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <div className="hero-photo-glow" />

          <div className="hero-photo-wrapper">
            <img
              src={fotoProfil}
              alt="Foto Mohamad Dafa Pamungkas"
              className="hero-profile-photo"
              onError={(e) => {
                console.error("Foto profil tidak ditemukan:", fotoProfil);
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          {/* KETERANGAN FOTO */}

          <div className="hero-photo-caption">
            <span className="status-dot" />

            <div>
              <strong>Mohamad Dafa Pamungkas</strong>
              <span>Pengembang Web & Data Science</span>
            </div>

            <Sparkles size={19} />
          </div>

          {/* KARTU TEKNOLOGI */}

          <motion.div
            className="hero-floating-card hero-floating-top"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="floating-icon">
              <Code2 size={19} />
            </div>

            <div>
              <strong>Pengembangan Web</strong>
              <span>Membangun pengalaman digital</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-floating-card hero-floating-bottom"
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="floating-icon">
              <Database size={19} />
            </div>

            <div>
              <strong>Data Science</strong>
              <span>Menemukan wawasan dari data</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* INDIKATOR SCROLL */}

      <div className="hero-scroll-indicator">
        <span />
        GULIR UNTUK MENJELAJAHI
      </div>
    </section>
  );
};

export default HeroSection;
