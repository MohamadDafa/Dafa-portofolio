
import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contacts = [
  {
    title: "Email",
    description: "Get in touch via email.",
    label: "Send an email",
    icon: Mail,
    href: "mailto:your-email@gmail.com",
    external: false,
  },
  {
    title: "GitHub",
    description: "Explore my projects and code.",
    label: "Visit GitHub",
    icon: FaGithub,
    href: "https://github.com/",
    external: true,
  },
  {
    title: "LinkedIn",
    description: "Connect with me professionally.",
    label: "Visit LinkedIn",
    icon: FaLinkedin,
    href: "https://linkedin.com/",
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">06 — GET IN TOUCH</span>
          <h2>
            Let's Work <span>Together.</span>
          </h2>
          <p>
            Have an idea, project, or opportunity?
            Feel free to reach out. I'd love to hear from you.
          </p>
        </motion.div>

        <div className="contact-intro">
          <div className="contact-intro-icon">
            <Mail size={27} />
          </div>

          <div>
            <h3>Let's start a conversation.</h3>
            <p>
              I'm open to collaboration, learning opportunities,
              and meaningful projects.
            </p>
          </div>
        </div>

        <div className="contact-grid">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                className="contact-item"
                href={contact.href}
                key={contact.title}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noreferrer" : undefined}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <div className="contact-item-top">
                  <div className="contact-item-icon">
                    <Icon size={23} />
                  </div>

                  <ArrowUpRight size={19} className="contact-arrow" />
                </div>

                <h3>{contact.title}</h3>
                <p>{contact.description}</p>

                <span className="contact-action">
                  {contact.label}
                  <ArrowUpRight size={15} />
                </span>
              </motion.a>
            );
          })}
        </div>

        <div className="contact-bottom-note">
          <span className="status-dot" />
          Open to new opportunities and collaborations
        </div>

      </div>
    </section>
  );
}
