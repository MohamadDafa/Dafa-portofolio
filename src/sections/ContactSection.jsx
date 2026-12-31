
import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contacts = [
  {
    title: "Email",
    description: "Hubungi saya melalui email untuk diskusi dan kolaborasi.",
    label: "Kirim Email",
    icon: Mail,
    href: "mailto:mhmddfa18@gmail.com",
    external: false,
  },
  {
    title: "GitHub",
    description: "Lihat berbagai proyek, kode, dan hasil pengembangan saya.",
    label: "Kunjungi GitHub",
    icon: FaGithub,
    href: "https://github.com/MohamadDafa",
    external: true,
  },
  {
    title: "LinkedIn",
    description: "Terhubung dengan saya secara profesional.",
    label: "Kunjungi LinkedIn",
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/mohamad-dafa-pamungkas-600904459/",
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact">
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
            06 — HUBUNGI SAYA
          </span>

          <h2>
            Mari Terhubung dan <span>Berkolaborasi.</span>
          </h2>

          <p>
            Memiliki ide, proyek, atau peluang kerja sama?
            Jangan ragu untuk menghubungi saya.
            Saya terbuka untuk berdiskusi dan berkolaborasi.
          </p>
        </motion.div>

        {/* PENGANTAR KONTAK */}

        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="contact-intro-icon">
            <Mail size={27} />
          </div>

          <div>
            <h3>Mari Mulai Percakapan.</h3>
            <p>
              Saya terbuka terhadap peluang kolaborasi,
              pembelajaran, dan proyek yang bermanfaat.
            </p>
          </div>
        </motion.div>

        {/* KARTU KONTAK */}

        <div className="contact-grid">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                className="contact-item"
                href={contact.href}
                key={contact.title}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
                aria-label={`${contact.label}: ${contact.title}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -6 }}
              >
                <div className="contact-item-top">
                  <div className="contact-item-icon">
                    <Icon size={23} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="contact-arrow"
                  />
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

        {/* CATATAN PENUTUP */}

        <div className="contact-bottom-note">
          <span className="status-dot" />
          Terbuka untuk peluang dan kolaborasi baru.
        </div>

      </div>
    </section>
  );
}
