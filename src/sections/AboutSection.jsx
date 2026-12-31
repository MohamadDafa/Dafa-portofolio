
import { motion } from "framer-motion";
import {
  UserRound,
  GraduationCap,
  Target,
  Lightbulb,
  School,
  ArrowUpRight,
} from "lucide-react";

const highlights = [
  {
    number: "01",
    icon: GraduationCap,
    title: "Pendidikan",
    description: "Sistem Informasi",
  },
  {
    number: "02",
    icon: Target,
    title: "Bidang Keahlian",
    description: "Data Science & Pengembangan Web",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Minat",
    description: "Analisis Data, AI & Teknologi",
  },
];

const education = [
  {
    school: "Universitas Budi Luhur",
    major: "S1 Sistem Informasi",
    period: "2024 – Sekarang",
    status: "Sedang Menempuh Pendidikan",
  },
  {
    school: "SMAN 32 Jakarta Selatan",
    major: "Sekolah Menengah Atas",
    period: "Alumni",
    status: "Telah Menyelesaikan Pendidikan",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="content-section about-section">
      <div className="section-container">

        {/* JUDUL BAGIAN */}
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>
            Mengenal <span>Saya Lebih Dekat.</span>
          </h2>

          <p>
            Profil singkat, latar belakang pendidikan, dan
            perjalanan saya dalam bidang teknologi informasi.
          </p>
        </motion.div>

        {/* PROFIL SINGKAT */}
        <div className="about-profile-top">
          <motion.div
            className="about-profile-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-profile-header">
              <div className="about-icon">
                <UserRound size={25} />
              </div>

              <div className="about-status">
                <span className="status-dot" />
                PROFIL SINGKAT
              </div>
            </div>

            <div className="about-profile-content">
              <h3>Mohamad Dafa Pamungkas</h3>

              <h4>Profil Singkat</h4>

              <p>
                Mahasiswa Sistem Informasi Universitas Budi Luhur
                yang memiliki ketertarikan pada bidang Data Science,
                Data Analysis, Web Development, dan Artificial
                Intelligence. Memiliki pengalaman dalam mengerjakan
                berbagai proyek akademik, seperti pengembangan
                aplikasi berbasis web, pengolahan dan analisis data,
                perancangan database, serta pemodelan sistem
                informasi.
              </p>

              <p>
                Memiliki pemahaman dasar dalam penggunaan Python,
                PHP, SQL, HTML, CSS, dan Bootstrap. Terbiasa
                menggunakan tools pendukung pengolahan data serta
                menyusun dokumentasi teknis. Selain aktif dalam
                kegiatan organisasi kemahasiswaan, memiliki
                pengalaman dalam koordinasi tim, kepanitiaan, dan
                pengelolaan kegiatan. Mampu bekerja secara mandiri
                maupun kolaboratif, adaptif terhadap teknologi baru,
                serta memiliki motivasi tinggi untuk terus
                mengembangkan kompetensi di bidang teknologi
                informasi.
              </p>
            </div>

            <div className="about-signature">
              <div>
                <strong>Mohamad Dafa Pamungkas</strong>
                <span>Mahasiswa Sistem Informasi</span>
              </div>

              <ArrowUpRight size={23} />
            </div>
          </motion.div>

          {/* INFORMASI SINGKAT */}
          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="about-highlight-card"
                  key={item.number}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <span className="highlight-number">
                    {item.number}
                  </span>

                  <div className="highlight-icon">
                    <Icon size={23} />
                  </div>

                  <div className="highlight-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* RIWAYAT PENDIDIKAN */}
        <motion.div
          className="education-wrapper"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="education-heading">
            <div className="about-icon">
              <School size={24} />
            </div>

            <div>
              <span className="section-label">
                LATAR BELAKANG
              </span>
              <h3>Riwayat Pendidikan</h3>
            </div>
          </div>

          <div className="education-timeline">
            {education.map((item, index) => (
              <div className="education-card" key={item.school}>
                <div className="education-marker">
                  <GraduationCap size={20} />
                </div>

                <div className="education-info">
                  <div className="education-meta">
                    <span className="education-level">
                      {index === 0
                        ? "Perguruan Tinggi"
                        : "Sekolah Menengah Atas"}
                    </span>

                    <span className="education-period">
                      {item.period}
                    </span>
                  </div>

                  <h4>{item.school}</h4>
                  <p>{item.major}</p>

                  <span className="education-current-badge">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutSection;
