
import { useState, useEffect } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  Menu,
  X,
  Sun,
  Moon,
  Code2,
} from "lucide-react";

const Navbar = ({ theme, toggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [targetSection, setTargetSection] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: "Beranda", id: "home" },
    { name: "Tentang", id: "about" },
    { name: "Keahlian", id: "skills" },
    { name: "Proyek", id: "projects" },
    { name: "Pengalaman", id: "experience" },
    { name: "Kontak", id: "contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const scrollToSection = (id) => {
    closeMenu();

    if (location.pathname !== "/") {
      setTargetSection(id);
      navigate("/");
      return;
    }

    const section = document.getElementById(id);

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== "/" || !targetSection) return;

    const section = document.getElementById(targetSection);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setTargetSection(null);
    }
  }, [location.pathname, location.key, targetSection]);

  return (
    <header className="navbar-wrapper">
      <nav className="glass-navbar">

        {/* LOGO */}
        <Link
          to="/"
          className="navbar-logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          <span className="logo-icon">
            <Code2 size={22} />
          </span>

          <span className="navbar-brand-text">
            Mohamad Dafa
            <span className="logo-dot"> - Portofolio</span>
          </span>
        </Link>

        {/* NAVIGATION */}
        <div className={`navbar-menu ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.id);
              }}
            >
              {link.name}
            </a>
          ))}

          {/* THEME TOGGLE */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            type="button"
          >
            {theme === "dark" ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>
        </div>

        {/* MOBILE MENU */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          type="button"
        >
          {menuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </nav>
    </header>
  );
};

export default Navbar;
