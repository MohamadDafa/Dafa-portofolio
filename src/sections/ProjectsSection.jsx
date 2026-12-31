
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "KANZ Kitchen Furniture",
    slug: "mebelkita",
    category: "Pengembangan Web",
    description:
      "Website katalog dan pemesanan furniture dapur berbasis Laravel yang menyediakan katalog produk, pemesanan online, layanan furniture custom, serta dashboard admin.",
    image: `${import.meta.env.BASE_URL}images/kanz-kitchen.jpg`,
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "Laravel",
      "MySQL",
    ],
    github: "#",
    demo: "#",
  },
  {
    title: "FreshJuice",
    slug: "freshjuice",
    category: "Pengembangan Web",
    description:
      "Website pengelolaan penjualan jus yang mendukung manajemen produk, kategori, pelanggan, pemesanan, pembayaran, dan laporan penjualan.",
    image: `${import.meta.env.BASE_URL}images/freshjuice-dashboard.webp`,
    technologies: ["PHP Native", "MySQL", "Bootstrap"],
    github: "#",
    demo: "#",
  },
  {
    title: "Analisis Data dan NLP",
    slug: "data-analysis",
    category: "Sains Data",
    description:
      "Proyek pengolahan dan analisis data teks menggunakan teknik preprocessing, pemodelan topik, serta metode analisis Natural Language Processing.",
    image:
     `${import.meta.env.BASE_URL}images/data-analysis-dashboard.webp`,
    technologies: ["Python", "NLP", "LDA", "TF-IDF"],
    github: "#",
    demo: "#",
  },

{
  title: "Starbucks Rewards Data Visualization & Analysis",
  slug: "starbucks-rewards",
  category: "Sains Data",
  description:
    "Proyek visualisasi dan analisis data program Starbucks Rewards menggunakan Microsoft Excel. Berfokus pada distribusi event, tren aktivitas pelanggan, serta nominal transaksi untuk menghasilkan insight melalui dashboard visual.",
  image: `${import.meta.env.BASE_URL}images/starbucks-rewards-dashboard.webp`,
  technologies: [
    "Microsoft Excel",
    "PivotTable",
    "PivotChart",
    "Data Visualization",
  ],
  github: "#",
  demo: "#",
},


];

const filters = [
  "Semua",
  "Pengembangan Web",
  "Sains Data",
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filteredProjects =
    activeFilter === "Semua"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section className="projects-section" id="projects">
      <div className="section-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">HASIL KARYA SAYA</span>
          <h2>Proyek Pilihan</h2>
          <p>
            Berbagai proyek pengembangan aplikasi web,
            pengolahan data, dan eksplorasi teknologi
            yang telah saya kerjakan.
          </p>
        </motion.div>

        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`project-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                className="project-card"
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
              >
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                  />

                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="skill-tags">
                    {project.technologies.map((tech) => (
                      <span className="skill-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-links">
                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      className="github-link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  )}

                  <Link
                    to={`/projects/${project.slug}`}
                    className="view-details"
                  >
                    Lihat Detail
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
