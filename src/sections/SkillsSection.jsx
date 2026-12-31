
import { motion } from "framer-motion";
import {
  Globe,
  Database,
  BrainCircuit,
  Code2,
} from "lucide-react";

const skillCategories = [
  {
    title: "Pengembangan Web",
    description:
      "Teknologi untuk membangun aplikasi web yang responsif, interaktif, dan fungsional.",
    icon: Globe,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP Native",
      "Laravel",
      "Bootstrap",
      "React",
    ],
  },
  {
    title: "Bahasa Pemrograman",
    description:
      "Bahasa pemrograman yang digunakan dalam pengembangan aplikasi dan penyelesaian berbagai permasalahan komputasi.",
    icon: Code2,
    skills: ["Python", "Java", "JavaScript", "PHP"],
  },
  {
    title: "Pengelolaan Basis Data",
    description:
      "Pemahaman dalam perancangan, pengelolaan, dan pengolahan basis data untuk mendukung kebutuhan sistem informasi.",
    icon: Database,
    skills: ["MySQL", "SQL", "phpMyAdmin", "XAMPP"],
  },
  {
    title: "Sains Data dan Analisis",
    description:
      "Teknik pengolahan, eksplorasi, dan analisis data untuk menemukan pola serta menghasilkan informasi yang bernilai.",
    icon: BrainCircuit,
    skills: [
      "Pandas",
      "RapidMiner",
      "Tableau",
      "NLP",
      "TF-IDF",
      "Word2Vec",
      "LDA",
      "Gensim",
      "spaCy",
      "Stanza",
      "CountVectorizer",
      "TfidfVectorizer",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section className="skills-section" id="skills">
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
            KEAHLIAN SAYA
          </span>

          <h2>Keahlian dan Teknologi</h2>

          <p>
            Teknologi, bahasa pemrograman, dan perangkat pendukung
            yang saya pelajari serta gunakan dalam pengembangan
            aplikasi dan pengolahan data.
          </p>
        </motion.div>

        {/* DAFTAR KATEGORI KEAHLIAN */}
        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                className="skill-card"
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
              >
                <div className="skill-icon">
                  <Icon size={25} />
                </div>

                <h3>{category.title}</h3>

                <p>{category.description}</p>

                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span
                      className="skill-tag"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
