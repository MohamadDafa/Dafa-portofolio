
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
    icon: GraduationCap,
    title: "Education",
    description: "Information Systems",
    number: "01",
  },
  {
    icon: Target,
    title: "Specialization",
    description: "Data Science & Web Development",
    number: "02",
  },
  {
    icon: Lightbulb,
    title: "Interests",
    description: "Data Analytics, AI & Technology",
    number: "03",
  },
];

const education = [
  {
    school: "Budi Luhur University",
    degree: "Bachelor of Information Systems",
    period: "2024 — Present",
    level: "Undergraduate",
    current: true,
  },
  {
    school: "SMAN 32 Jakarta Selatan",
    degree: "Senior High School",
    period: "Alumni",
    level: "High School",
    current: false,
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="content-section about-section">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">01 — ABOUT ME</span>
          <h2>
            Get to Know <span>Me Better.</span>
          </h2>
          <p>
            A little introduction about who I am,
            what I do, and what drives me.
          </p>
        </motion.div>

        <div className="about-grid">

          <motion.div
            className="about-description"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-profile-top">
              <div className="about-icon">
                <UserRound size={27} />
              </div>

              <span className="about-status">
                <span className="status-dot" />
                ABOUT MYSELF
              </span>
            </div>

            <h3>Hello, I'm Dafa!</h3>

            <p>
              I am a student of Information Systems at
              Budi Luhur University with a strong interest
              in Data Science and Web Development.
            </p>

            <p>
              I enjoy exploring data, discovering meaningful
              insights, and building modern web applications.
              I continuously develop my skills through
              academic projects, independent learning,
              and practical experimentation.
            </p>

            <div className="about-signature">
              <div>
                <span>Mohamad Dafa Pamungkas</span>
                <small>
                  Data Science & Web Development Enthusiast
                </small>
              </div>

              <ArrowUpRight size={23} />
            </div>
          </motion.div>

          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="about-highlight-card"
                  key={item.title}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <span className="highlight-number">
                    {item.number}
                  </span>

                  <div className="highlight-icon">
                    <Icon size={23} />
                  </div>

                  <div className="highlight-content">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* EDUCATION TIMELINE */}

        <div className="education-wrapper">

          <motion.div
            className="education-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">MY BACKGROUND</span>
            <h3>Academic Journey</h3>
            <p>
              My educational journey and academic background.
            </p>
          </motion.div>

          <div className="education-timeline">
            {education.map((item, index) => (
              <motion.div
                className={`education-card ${
                  item.current ? "education-current" : ""
                }`}
                key={item.school}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="education-marker">
                  <div className="education-icon">
                    <School size={22} />
                  </div>
                </div>

                <div className="education-info">
                  <div className="education-meta">
                    <span className="education-level">
                      {item.level}
                    </span>

                    {item.current && (
                      <span className="education-current-badge">
                        Currently Studying
                      </span>
                    )}
                  </div>

                  <h4>{item.school}</h4>
                  <p>{item.degree}</p>

                  <span className="education-period">
                    {item.period}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
