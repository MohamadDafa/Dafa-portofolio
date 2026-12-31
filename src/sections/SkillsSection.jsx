
import { motion } from "framer-motion";
import {
  Globe,
  Database,
  BrainCircuit,
  Code2,
  Layers,
} from "lucide-react";

const skillCategories = [
  {
    title: "Web Development",
    description: "Building responsive and interactive websites.",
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
    title: "Programming Languages",
    description: "Programming languages used in application development.",
    icon: Code2,
    skills: ["Python", "Java", "JavaScript", "PHP"],
  },
  {
    title: "Database Management",
    description: "Managing and organizing relational databases.",
    icon: Database,
    skills: ["MySQL", "SQL", "phpMyAdmin", "XAMPP"],
  },
  {
    title: "Data Science & Analytics",
    description: "Analyzing data, processing text, and creating visual insights.",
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
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY EXPERTISE</span>
          <h2>Skills & Technologies</h2>
          <p>
            Technologies and tools that I use to develop applications
            and explore data.
          </p>
        </motion.div>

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
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-icon">
                  <Icon size={25} />
                </div>

                <h3>{category.title}</h3>
                <p>{category.description}</p>

                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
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
