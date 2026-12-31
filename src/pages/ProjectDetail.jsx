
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
// DATA PROYEK
// =====================================

const projectData = {
  mebelkita: {
    title: "KANZ Kitchen Furniture",
    category: "Pengembangan Web",
    subtitle:
      "Website Katalog dan Pemesanan Furniture Berbasis Laravel",

    image: `${import.meta.env.BASE_URL}images/kanz-kitchen.jpg`,

    description:
      "KANZ Kitchen Furniture merupakan website katalog dan pemesanan furniture yang dikembangkan untuk memudahkan pelanggan dalam melihat, memilih, dan memesan berbagai produk furniture dapur.",

    background:
      "KANZ Kitchen Furniture merupakan website katalog dan pemesanan furniture yang dikembangkan untuk memudahkan pelanggan dalam melihat, memilih, dan memesan berbagai produk furniture dapur. Website ini menyediakan informasi produk secara lengkap, fitur pemesanan online, layanan permintaan furniture custom, serta dashboard admin untuk mengelola produk, pesanan, dan transaksi pelanggan.",

    objectives: [
      "Membangun website furniture yang profesional dan responsif.",
      "Menyediakan katalog produk furniture yang terstruktur dan mudah diakses.",
      "Memudahkan pelanggan melihat produk dan melakukan pemesanan secara online.",
      "Menyediakan layanan permintaan desain furniture sesuai kebutuhan pelanggan.",
      "Mempermudah admin dalam mengelola produk, kategori, pesanan, dan pembayaran.",
      "Meningkatkan kenyamanan pelanggan melalui notifikasi email dan pelacakan status pesanan.",
    ],

    features: [
      "Katalog Produk Furniture",
      "Detail Produk dan Kategori",
      "Keranjang Belanja dan Checkout",
      "Registrasi dan Login Pelanggan",
      "Permintaan Furniture Custom",
      "Manajemen Pemesanan Online",
      "Unggah Bukti Pembayaran",
      "Pelacakan Status Pesanan",
      "Notifikasi Email Otomatis",
      "Dashboard Admin dan Statistik",
      "Pengaturan Rekening Pembayaran",
      "Tampilan Responsif untuk Perangkat Mobile",
    ],

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "Laravel",
      "MySQL",
      "Chart.js",
      "Git",
      "GitHub",
    ],

    development:
      "Website ini dirancang dan dikembangkan secara mandiri sebagai proyek pengembangan web untuk menerapkan kemampuan dalam membangun aplikasi berbasis Laravel, mengelola database MySQL, merancang antarmuka responsif, serta mengembangkan sistem pemesanan furniture secara online.",

    github: "",
    demo: "",
  },

  freshjuice: {
    title: "FreshJuice",
    category: "Pengembangan Web",
    subtitle: "Sistem Pengelolaan Penjualan Jus Berbasis Web",

    image:
      `${import.meta.env.BASE_URL}images/freshjuice-dashboard.webp`,

    description:
      "FreshJuice merupakan aplikasi berbasis web yang dikembangkan untuk membantu pengelolaan produk, pelanggan, transaksi pemesanan, dan laporan penjualan pada usaha minuman jus.",

    background:
      "FreshJuice dirancang sebagai sistem administrasi penjualan yang mengintegrasikan pengelolaan produk, kategori, data pelanggan, proses pemesanan, pembayaran, dan laporan penjualan dalam satu aplikasi.",

    objectives: [
      "Mempermudah pengelolaan produk dan kategori.",
      "Mengorganisasi data pelanggan dan pemesanan.",
      "Mendukung pengelolaan transaksi penjualan.",
      "Mempermudah proses penyusunan laporan penjualan.",
    ],

    features: [
      "Login dan Registrasi Admin",
      "Pengelolaan Produk dan Kategori",
      "Pengelolaan Data Pelanggan",
      "Keranjang Belanja dan Checkout",
      "Pengelolaan Pesanan",
      "Pengaturan Metode Pembayaran",
      "Laporan Penjualan",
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

    development:
      "Proyek ini dikembangkan untuk menerapkan kemampuan dalam membangun aplikasi web menggunakan PHP Native, mengelola basis data MySQL, serta mengimplementasikan proses transaksi dan pengelolaan laporan penjualan.",

    github: "",
    demo: "",
  },

  "data-analysis": {
    title: "Analisis Data dan NLP",
    category: "Sains Data",
    subtitle:
      "Analisis Teks dan Pemrosesan Bahasa Alami",

    image:
      `${import.meta.env.BASE_URL}images/data-analysis-dashboard.webp`,

    description:
      "Proyek analisis data yang berfokus pada pengolahan data teks menggunakan teknik prapemrosesan, representasi teks, pemodelan topik, dan pemrosesan bahasa alami.",

    background:
      "Proyek ini berfokus pada pengolahan dan analisis data teks tidak terstruktur. Berbagai teknik Natural Language Processing digunakan untuk mengubah teks menjadi informasi yang dapat dianalisis serta menemukan pola dan topik dalam kumpulan data.",

    objectives: [
      "Memahami dan mempersiapkan kumpulan data teks.",
      "Melakukan tahapan prapemrosesan teks.",
      "Mengubah teks menjadi representasi numerik.",
      "Mengidentifikasi topik dan pola dalam data teks.",
      "Menghasilkan informasi dan wawasan dari data tekstual.",
    ],

    features: [
      "Prapemrosesan Data Teks",
      "Tokenisasi dan Pembersihan Teks",
      "Representasi Teks Menggunakan TF-IDF",
      "Eksplorasi Word2Vec",
      "Pemodelan Topik Menggunakan LDA",
      "Analisis dan Interpretasi Teks",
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

    development:
      "Proyek ini dikembangkan untuk menerapkan berbagai teknik pengolahan data dan Natural Language Processing dalam menganalisis data teks, menemukan pola, serta menghasilkan informasi yang dapat digunakan sebagai dasar pemahaman terhadap suatu kumpulan data.",

    github: "",
    demo: "",
  },

  "starbucks-rewards": {
    title: "Starbucks Rewards Data Visualization & Analysis",
    category: "Sains Data",
    subtitle:
      "Visualisasi dan Analisis Data Program Starbucks Rewards Menggunakan Microsoft Excel",

    image: `${import.meta.env.BASE_URL}images/starbucks-rewards-dashboard.webp`,

    description:
      "Melakukan visualisasi dan analisis data program Starbucks Rewards menggunakan Microsoft Excel. Proyek ini berfokus pada analisis distribusi event, tren aktivitas pelanggan, serta nominal transaksi untuk menghasilkan insight yang mudah dipahami melalui dashboard visual.",

    background:
      "Proyek ini dibuat untuk mengeksplorasi data aktivitas pelanggan pada program Starbucks Rewards. Analisis dilakukan dengan mengolah data menggunakan Microsoft Excel, kemudian menyajikan hasilnya melalui visualisasi yang membantu memahami pola event, aktivitas pelanggan berdasarkan waktu, serta distribusi nominal transaksi.",

    objectives: [
      "Menganalisis distribusi event berdasarkan jenis event.",
      "Mengidentifikasi tren aktivitas pelanggan berdasarkan waktu.",
      "Menganalisis distribusi nominal transaksi pelanggan.",
      "Menyajikan hasil analisis dalam bentuk visualisasi data.",
      "Menghasilkan insight berdasarkan pola yang ditemukan pada data.",
    ],

    features: [
      "Ringkasan KPI dan Statistik Data",
      "Visualisasi Jumlah Event Berdasarkan Jenis",
      "Analisis Tren Event Berdasarkan Waktu",
      "Distribusi Nominal Transaksi Pelanggan",
      "Visualisasi Data Menggunakan PivotChart",
      "Penyajian Insight Hasil Analisis",
    ],

    technologies: [
      "Microsoft Excel",
      "PivotTable",
      "PivotChart",
      "Data Visualization",
    ],

    development:
      "Proyek ini dikerjakan menggunakan Microsoft Excel dengan memanfaatkan PivotTable dan PivotChart untuk mengolah, meringkas, serta memvisualisasikan data. Hasil analisis disusun dalam bentuk dashboard yang menampilkan ringkasan statistik, grafik distribusi, tren aktivitas, dan insight utama.",

    github: "",
    demo: "",
  },


};

// =====================================
// KARTU INFORMASI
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
          <span className="showcase-card-number">
            {number}
          </span>
          <h3>{title}</h3>
        </div>
      </div>

      <div className="showcase-card-content">
        {children}
      </div>
    </motion.article>
  );
}

// =====================================
// HALAMAN DETAIL PROYEK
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

  // PROYEK TIDAK DITEMUKAN

  if (!project) {
    return (
      <section className="project-not-found">
        <FolderOpen size={55} />

        <h2>Proyek Tidak Ditemukan</h2>

        <p>
          Maaf, proyek yang kamu cari tidak tersedia.
        </p>

        <Link to="/" className="detail-button primary">
          <ArrowLeft size={18} />
          Kembali ke Portofolio
        </Link>
      </section>
    );
  }

  return (
    <main className="project-showcase">
      <div className="showcase-container">

        {/* NAVIGASI KEMBALI */}

        <Link to="/#projects" className="showcase-back">
          <ArrowLeft size={17} />
          <span>Kembali ke Portofolio</span>
        </Link>

        {/* JUDUL PROYEK */}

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

          <h1>
            {project.title}
            <span>.</span>
          </h1>

          <h2>{project.subtitle}</h2>

          <p>{project.description}</p>
        </motion.header>

        {/* TEKNOLOGI PROYEK */}

        <div className="showcase-tech-preview">
          {project.technologies.map((tech, index) => (
            <span className="showcase-tech-pill" key={index}>
              {tech}
            </span>
          ))}
        </div>

        {/* GAMBAR PROYEK */}

        <motion.div
          className="showcase-image-wrapper"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
        >
          <img
            src={project.image}
            alt={`Tampilan ${project.title}`}
          />

          <div className="showcase-image-caption">
            <span>TAMPILAN PROYEK</span>
            <span>{project.title}</span>
          </div>
        </motion.div>

        {/* INFORMASI PROYEK */}

        <div className="showcase-content-grid">

          {/* KONTEN UTAMA */}

          <div className="showcase-main">

            {/* LATAR BELAKANG */}

            <DetailCard
              number="01"
              icon={Target}
              title="Latar Belakang Proyek"
            >
              <p>{project.background}</p>
            </DetailCard>

            {/* TUJUAN PROYEK */}

            <DetailCard
              number="02"
              icon={Layers}
              title="Tujuan Pengembangan"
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

            {/* FITUR UTAMA */}

            <DetailCard
              number="03"
              icon={Code2}
              title="Fitur Utama"
            >
              <div className="showcase-feature-grid">
                {project.features.map((item, index) => (
                  <div
                    className="showcase-feature"
                    key={index}
                  >
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </DetailCard>

            {/* PROSES PENGEMBANGAN */}

            <DetailCard
              number="04"
              icon={Sparkles}
              title="Proses Pengembangan"
            >
              <p>{project.development}</p>
            </DetailCard>

          </div>

          {/* SIDEBAR */}

          <aside className="showcase-sidebar">

            {/* TEKNOLOGI */}

            <div className="showcase-sidebar-card">
              <div className="showcase-sidebar-title">
                <Boxes size={19} />
                <h3>Teknologi yang Digunakan</h3>
              </div>

              <p className="showcase-sidebar-description">
                Teknologi dan perangkat yang digunakan
                dalam proses pengembangan proyek ini.
              </p>

              <div className="showcase-sidebar-tags">
                {project.technologies.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>
            </div>

            {/* SUMBER PROYEK */}

            {(project.github || project.demo) && (
              <div className="showcase-sidebar-card showcase-links-card">
                <h3>Sumber Proyek</h3>

                <p className="showcase-sidebar-description">
                  Akses repositori dan versi langsung proyek.
                </p>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="showcase-resource-link"
                  >
                    <FaGithub size={19} />
                    <span>Repositori GitHub</span>
                    <ExternalLink size={16} />
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="showcase-resource-link"
                  >
                    <ExternalLink size={18} />
                    <span>Lihat Demo Proyek</span>
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            )}

            {/* CATATAN PROYEK */}

            <div className="showcase-sidebar-note">
              <Sparkles size={18} />

              <p>
                Proyek ini merupakan bagian dari perjalanan
                pembelajaran dan pengembangan kemampuan
                saya di bidang teknologi informasi.
              </p>
            </div>

          </aside>
        </div>

        {/* KEMBALI KE DAFTAR PROYEK */}

        <div className="showcase-bottom">
          <Link
            to="/#projects"
            className="showcase-back-bottom"
          >
            <ArrowLeft size={17} />
            Kembali ke Semua Proyek
          </Link>
        </div>

      </div>
    </main>
  );
}
