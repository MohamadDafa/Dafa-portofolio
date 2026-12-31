
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  Database,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "Academic & Personal Projects",
    period: "2024 — Present",
    category: "PROJECT EXPERIENCE",
    description:
      "Developing web applications and exploring data science through academic and personal projects.",
    icon: Code2,
    tags: ["Web Development", "Programming", "Project Development"],
  },
  {
    number: "02",
    title: "Data Science & Web Development",
    period: "Learning Journey",
    category: "SKILL DEVELOPMENT",
    description:
      "Building skills in web development, database management, data analytics, and natural language processing.",
    icon: Database,
    tags: ["Data Analytics", "Database", "Natural Language Processing"],
  },
];

export default function ExperienceSection() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-container">

        {/* SECTION HEADING */}

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">05 — MY JOURNEY</span>

          <h2>
            Experience & <span>Activities.</span>
          </h2>

          <p>
            My learning journey, academic projects,
            and continuous development in technology.
          </p>
        </motion.div>

        {/* TIMELINE */}

        <div className="experience-timeline">

          <div className="experience-timeline-line" />

          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="experience-card"
                key={item.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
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

        {/* END NOTE */}

        <div className="experience-end-note">
          <span className="status-dot" />
          <p>Always learning. Always growing.</p>
        </div>

      </div>
    </section>
  );
}
