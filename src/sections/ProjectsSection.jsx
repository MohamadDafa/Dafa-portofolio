
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "MebelKita",
    slug: "mebelkita",
    category: "Web Development",
    description:
      "A furniture catalog website designed to display furniture products and help users explore available collections.",
    tech: ["HTML", "CSS", "JavaScript"],
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800",
    github: "https://github.com/",
    demo: "#contact",
  },
  {
    title: "FreshJuice",
    slug: "freshjuice",
    category: "Web Development",
    description:
      "A juice sales management website with product management, customer data, orders, and reports.",
    tech: ["PHP Native", "MySQL", "Bootstrap"],
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800",
    github: "https://github.com/",
    demo: "#contact",
  },
  {
    title: "Data Analysis & NLP",
    slug: "data-analysis",
    category: "Data Science",
    description:
      "Exploring text data through preprocessing, topic modeling, and text analysis techniques.",
    tech: ["Python", "NLP", "LDA", "TF-IDF"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    github: "https://github.com/",
    demo: "#contact",
  },
];

const filters = ["All", "Web Development", "Data Science"];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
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
        >
          <span className="section-label">MY WORK</span>
          <h2>Featured Projects</h2>
          <p>Some projects and experiments I have worked on.</p>
        </motion.div>

        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`project-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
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
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -8 }}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="project-detail-link"
                  aria-label={`View details of ${project.title}`}
                >
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <span className="project-category">
                      {project.category}
                    </span>
                  </div>

                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="skill-tags">
                      {project.tech.map((tech) => (
                        <span className="skill-tag" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaGithub size={17} />
                    GitHub
                  </a>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="view-details"
                  >
                    View Details
                    <ArrowRight size={17} />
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
