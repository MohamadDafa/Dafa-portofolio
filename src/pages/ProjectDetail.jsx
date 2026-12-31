
import { useParams, Link } from "react-router-dom";
import { useLayoutEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  Code2,
  Target,
  Layers,
  CheckCircle2,
  FolderOpen,
  Sparkles,
  Boxes,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

// =====================================
// PROJECT DATA
// =====================================

const projectData = {
  mebelkita: {
    title: "MebelKita",
    category: "Web Development",
    subtitle: "Furniture Catalog Website",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400",

    description:
      "MebelKita is a furniture catalog website designed to help users explore furniture collections and view product information.",

    background:
      "MebelKita is a furniture catalog website developed to provide an organized platform for displaying furniture products. Users can explore available collections and access product information through a user-friendly interface.",

    objectives: [
      "Present furniture products in an organized catalog.",
      "Make product information easier to explore.",
      "Create a responsive and user-friendly interface.",
      "Provide a convenient way to browse furniture collections.",
    ],

    features: [
      "Furniture product catalog",
      "Product information display",
      "Furniture collection browsing",
      "Responsive website interface",
    ],

    technologies: ["HTML", "CSS", "JavaScript"],

    github: "https://github.com/",
    demo: "",
  },

  freshjuice: {
    title: "FreshJuice",
    category: "Web Development",
    subtitle: "Juice Sales Management System",
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=1400",

    description:
      "FreshJuice is a web-based juice sales management application developed to manage products, customers, orders, and sales reports.",

    background:
      "FreshJuice is a web-based application designed to support juice shop administration. The system integrates product management, customer data, order processing, and sales reporting in one application.",

    objectives: [
      "Simplify product and category management.",
      "Organize customer and order data.",
      "Support sales transaction management.",
      "Make sales reporting easier for administrators.",
    ],

    features: [
      "Admin login and registration",
      "Product and category management",
      "Customer management",
      "Shopping cart and checkout",
      "Order management",
      "Payment method management",
      "Sales reports",
    ],

    technologies: [
      "PHP Native",
      "MySQL",
      "Bootstrap",
      "HTML",
      "CSS",
      "JavaScript",
      "Dompdf",
    ],

    github: "https://github.com/",
    demo: "",
  },

  "data-analysis": {
    title: "Data Analysis & NLP",
    category: "Data Science",
    subtitle: "Text Analytics and Natural Language Processing",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400",

    description:
      "A data science project exploring text data through preprocessing, text representation, topic modeling, and natural language processing techniques.",

    background:
      "This project focuses on processing and analyzing unstructured text data. Several NLP techniques are used to transform text into meaningful information and discover patterns within the dataset.",

    objectives: [
      "Understand and prepare text datasets.",
      "Perform text preprocessing.",
      "Transform text into numerical representations.",
      "Explore topics and patterns in text data.",
      "Extract useful insights from textual information.",
    ],

    features: [
      "Text data preprocessing",
      "Tokenization and text cleaning",
      "TF-IDF representation",
      "Word2Vec exploration",
      "Topic modeling using LDA",
      "Text analysis and interpretation",
    ],

    technologies: [
      "Python",
      "NLP",
      "Pandas",
      "TF-IDF",
      "Word2Vec",
      "LDA",
      "Gensim",
      "spaCy",
      "Stanza",
    ],

    github: "https://github.com/",
    demo: "",
  },
};

// =====================================
// REUSABLE SECTION CARD
// =====================================

function DetailCard({ number, icon: Icon, title, children }) {
  return (
    <motion.article
      className="showcase-card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
    >
      <div className="showcase-card-heading">
        <div className="showcase-card-icon">
          <Icon size={20} />
        </div>

        <div>
          <span className="showcase-card-number">{number}</span>
          <h3>{title}</h3>
        </div>
      </div>

      <div className="showcase-card-content">{children}</div>
    </motion.article>
  );
}

// =====================================
// PROJECT DETAIL PAGE
// =====================================

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projectData[slug];

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [slug]);

  if (!project) {
    return (
      <section className="project-not-found">
        <FolderOpen size={55} />
        <h2>Project Not Found</h2>
        <p>
          Sorry, the project you are looking for could not be found.
        </p>

        <Link to="/" className="detail-button primary">
          <ArrowLeft size={18} />
          Back to Portfolio
        </Link>
      </section>
    );
  }

  return (
    <main className="project-showcase">
      <div className="showcase-container">

        {/* TOP NAVIGATION */}
        <Link to="/#projects" className="showcase-back">
          <ArrowLeft size={17} />
          <span>Back to Portfolio</span>
        </Link>

        {/* PROJECT HEADER */}
        <motion.header
          className="showcase-header"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="showcase-category">
            <Sparkles size={15} />
            {project.category}
          </div>

          <h1>{project.title}<span>.</span></h1>

          <h2>{project.subtitle}</h2>

          <p>{project.description}</p>
        </motion.header>

        {/* TECHNOLOGY PREVIEW */}
        <div className="showcase-tech-preview">
          {project.technologies.map((tech, index) => (
            <span className="showcase-tech-pill" key={index}>
              {tech}
            </span>
          ))}
        </div>

        {/* MAIN PROJECT IMAGE */}
        <motion.div
          className="showcase-image-wrapper"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
        >
          <img src={project.image} alt={project.title} />

          <div className="showcase-image-caption">
            <span>PROJECT PREVIEW</span>
            <span>{project.title}</span>
          </div>
        </motion.div>

        {/* PROJECT INFORMATION */}
        <div className="showcase-content-grid">

          {/* MAIN CONTENT */}
          <div className="showcase-main">

            <DetailCard
              number="01"
              icon={Target}
              title="Project Background"
            >
              <p>{project.background}</p>
            </DetailCard>

            <DetailCard
              number="02"
              icon={Layers}
              title="Project Objectives"
            >
              <ul className="showcase-list">
                {project.objectives.map((item, index) => (
                  <li key={index}>
                    <CheckCircle2 size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </DetailCard>

            <DetailCard
              number="03"
              icon={Code2}
              title="Main Features"
            >
              <div className="showcase-feature-grid">
                {project.features.map((item, index) => (
                  <div className="showcase-feature" key={index}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </DetailCard>

          </div>

          {/* SIDEBAR */}
          <aside className="showcase-sidebar">

            <div className="showcase-sidebar-card">
              <div className="showcase-sidebar-title">
                <Boxes size={19} />
                <h3>Technologies Used</h3>
              </div>

              <p className="showcase-sidebar-description">
                Tools and technologies used to develop this project.
              </p>

              <div className="showcase-sidebar-tags">
                {project.technologies.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="showcase-sidebar-card showcase-links-card">
              <h3>Project Resources</h3>

              <p className="showcase-sidebar-description">
                Explore the project repository and live version.
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="showcase-resource-link"
              >
                <FaGithub size={19} />
                <span>GitHub Repository</span>
                <ExternalLink size={16} />
              </a>

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="showcase-resource-link"
                >
                  <ExternalLink size={18} />
                  <span>Live Demo</span>
                  <ArrowLeft size={15} />
                </a>
              )}
            </div>

            <div className="showcase-sidebar-note">
              <Sparkles size={18} />
              <p>
                Designed and developed as part of my learning journey
                in technology and software development.
              </p>
            </div>

          </aside>
        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="showcase-bottom">
          <Link to="/#projects" className="showcase-back-bottom">
            <ArrowLeft size={17} />
            Back to All Projects
          </Link>
        </div>

      </div>
    </main>
  );
}
