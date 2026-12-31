
import { Mail, ArrowUpRight, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const goToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              DAFA<span>.</span>
            </Link>

            <p>
              Building digital experiences and transforming
              data into meaningful insights.
            </p>

            <span className="footer-role">
              Data Science & Web Development
            </span>
          </div>

          <div className="footer-navigation">
            <h4>QUICK LINKS</h4>

            <button onClick={() => goToSection("home")}>
              Home
            </button>
            <button onClick={() => goToSection("about")}>
              About
            </button>
            <button onClick={() => goToSection("skills")}>
              Skills
            </button>
            <button onClick={() => goToSection("projects")}>
              Projects
            </button>
            <button onClick={() => goToSection("contact")}>
              Contact
            </button>
          </div>

          <div className="footer-connect">
            <h4>LET'S CONNECT</h4>

            <p>
              Have a project or opportunity in mind?
              Let's connect.
            </p>

            <a href="mailto:your-email@gmail.com">
              Email Me
              <ArrowUpRight size={16} />
            </a>

            <div className="footer-socials">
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

              <a
                href="mailto:your-email@gmail.com"
                aria-label="Email"
              >
                <Mail size={19} />
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Mohamad Dafa Pamungkas.
            All rights reserved.
          </p>

          <button
            className="footer-back-top"
            onClick={() => goToSection("home")}
          >
            Back to top
            <ArrowUp size={15} />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
