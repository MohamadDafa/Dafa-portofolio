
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
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">

        {/* LEFT CONTENT */}

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-label">
            <span className="status-dot" />
            WELCOME TO MY PORTFOLIO
          </span>

          <div className="hero-intro">
            <span className="hero-greeting">Hello, I'm</span>

            <h1>
              Mohamad Dafa
              <br />
              <span>Pamungkas.</span>
            </h1>
          </div>

          <div className="hero-role">
            <Code2 size={19} />
            <h2>Data Science & Web Developer</h2>
          </div>

          <p className="hero-description">
            I transform data into meaningful insights and
            build modern digital experiences through
            technology, creativity, and continuous learning.
          </p>

          {/* BUTTONS */}

          <div className="hero-buttons">
            <button
              type="button"
              className="hero-btn-primary"
              onClick={scrollToProjects}
            >
              Explore My Projects
              <ArrowRight size={18} />
            </button>

            <a
              href="/cv/dafa-cv.pdf"
              download="Mohamad-Dafa-Pamungkas-CV.pdf"
              className="hero-btn-secondary"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>

          {/* SOCIAL MEDIA */}

          <div className="hero-social-area">
            <span className="hero-social-label">
              FIND ME ON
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

        {/* RIGHT VISUAL - PROFILE PHOTO */}

        <motion.div
          className="hero-visual hero-photo-visual"
          initial={{ opacity: 0, x: 40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          {/* BACKGROUND EFFECTS */}

          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-glow" />

          {/* PROFILE FRAME */}

          <div className="hero-profile-frame">

            {/* TOP BAR */}

            <div className="hero-profile-top">
              <div className="hero-window-dots">
                <span />
                <span />
                <span />
              </div>

              <span className="hero-profile-label">
                developer.profile
              </span>

              <Sparkles size={16} />
            </div>

            {/* PROFILE IMAGE */}

            <div className="hero-photo-wrapper">
  <img
    src="/images/dafa-profile.jpg"
    alt="Mohamad Dafa Pamungkas"
    className="hero-profile-photo"
  />
</div>

            {/* PROFILE FOOTER */}

            <div className="hero-profile-footer">
              <div>
                <span className="hero-profile-name">
                  Mohamad Dafa Pamungkas
                </span>

                <span className="hero-profile-caption">
                  Data Science & Web Developer
                </span>
              </div>

              <Sparkles size={20} />
            </div>
          </div>

          {/* WEB DEVELOPMENT CARD */}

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
              <strong>Web Development</strong>
              <span>Building digital experiences</span>
            </div>
          </motion.div>

          {/* DATA SCIENCE CARD */}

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
              <span>Discovering meaningful insights</span>
            </div>
          </motion.div>

          {/* DECORATIONS */}

          <span className="hero-decoration hero-decoration-one">
            {"<"}
          </span>

          <span className="hero-decoration hero-decoration-two">
            {" />"}
          </span>

        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}

      <div className="hero-scroll-indicator">
        <span />
        SCROLL TO EXPLORE
      </div>
    </section>
  );
};

export default HeroSection;
