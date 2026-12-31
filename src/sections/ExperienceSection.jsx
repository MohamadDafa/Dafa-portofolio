
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  ArrowUpRight,
  Award,
  ExternalLink,
  GraduationCap,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "Proyek Akademik & Pribadi",
    period: "2024 — Sekarang",
    category: "PENGALAMAN PROYEK",
    description:
      "Mengembangkan aplikasi berbasis web serta mengeksplorasi bidang sains data melalui berbagai proyek akademik dan pribadi.",
    icon: Code2,
    tags: [
      "Pengembangan Web",
      "Pemrograman",
      "Pengembangan Proyek",
    ],
  },
  {
    number: "02",
    title: "Sains Data & Pengembangan Web",
    period: "Perjalanan Pembelajaran",
    category: "PENGEMBANGAN KEAHLIAN",
    description:
      "Mengembangkan kemampuan dalam pengembangan web, pengelolaan basis data, analisis data, dan pemrosesan bahasa alami.",
    icon: Database,
    tags: [
      "Analisis Data",
      "Basis Data",
      "Pemrosesan Bahasa Alami",
    ],
  },
];

export default function ExperienceSection() {
  const certificateImage = `${import.meta.env.BASE_URL}images/sertifikat-revou-data-analytics.webp`;

  return (
    <section className="experience-section" id="experience">
      <div className="section-container">

        {/* JUDUL BAGIAN */}

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            05 — PERJALANAN SAYA
          </span>

          <h2>
            Pengalaman & <span>Aktivitas.</span>
          </h2>

          <p>
            Perjalanan pembelajaran, proyek akademik,
            dan pengembangan kemampuan di bidang teknologi.
          </p>
        </motion.div>

        {/* TIMELINE PENGALAMAN */}

        <div className="experience-timeline">
          <div className="experience-timeline-line" />

          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="experience-card"
                key={item.number}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -30 : 30,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <div className="experience-marker">
                  <span>{item.number}</span>
                </div>

                <div className="experience-card-inner">
                  <div className="experience-card-top">
                    <div className="experience-icon">
                      <Icon size={23} />
                    </div>

                    <span className="experience-category">
                      {item.category}
                    </span>

                    <ArrowUpRight
                      size={19}
                      className="experience-arrow"
                    />
                  </div>

                  <span className="experience-period">
                    {item.period}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="experience-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* BAGIAN SERTIFIKASI */}

        <motion.div
          className="certificate-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <div className="certificate-heading">
            <div className="certificate-heading-icon">
              <Award size={22} />
            </div>

            <div>
              <span className="certificate-label">
                PENCAPAIAN & SERTIFIKASI
              </span>
              <h3>Sertifikat Pelatihan</h3>
              <p>
                Bukti partisipasi dalam kegiatan pembelajaran
                dan pengembangan kompetensi.
              </p>
            </div>
          </div>

          <div className="certificate-card">
            <a
              href={certificateImage}
              target="_blank"
              rel="noreferrer"
              className="certificate-image-link"
              aria-label="Lihat sertifikat RevoU"
            >
              <img
                src={certificateImage}
                alt="Sertifikat Intro to Data Analytics dari RevoU atas nama Mohamad Dafa Pamungkas"
                className="certificate-image"
              />

              <span className="certificate-image-overlay">
                <ExternalLink size={20} />
                Lihat Sertifikat
              </span>
            </a>

            <div className="certificate-info">
              <span className="certificate-type">
                <GraduationCap size={15} />
                MINI COURSE
              </span>

              <h4>Intro to Data Analytics</h4>

              <p className="certificate-provider">
                RevoU
              </p>

              <div className="certificate-meta">
                <span>Tanggal Terbit</span>
                <strong>18 Desember 2026</strong>
              </div>

              <p className="certificate-description">
                Mengikuti program mini course selama satu minggu
                yang berfokus pada pengenalan analisis data.
              </p>

              <a
                href={certificateImage}
                target="_blank"
                rel="noreferrer"
                className="certificate-button"
              >
                <ExternalLink size={16} />
                Lihat Sertifikat
              </a>
            </div>
          </div>
        </motion.div>

        {/* PENUTUP */}

        <div className="experience-end-note">
          <span className="status-dot" />
          <p>Terus Belajar, Terus Berkembang.</p>
        </div>

      </div>
    </section>
  );
}
