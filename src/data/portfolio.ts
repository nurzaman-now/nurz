export type ProjectFilterKey = "web" | "app" | "case-study";

export interface ProjectImage {
  src: string;
  alt: string;
  placeholderText?: string;
}

export interface PortfolioProject {
  id: number;
  slug: string;
  name: string;
  category: string;
  filterKey: ProjectFilterKey;
  badgeLabel: string;
  summary: string;
  date: string;
  url: string;
  isPlaceholderUrl?: boolean;
  isPrivate?: boolean;
  img: ProjectImage[];
  description?: string;
  masalah?: string;
  peran?: string;
  teknologi?: string;
  hasil?: string;
}

export const PROFILE = {
  name: "Iman Nurjaman",
  role: "Full Stack Developer",
  location: "Bekasi, Jawa Barat",
  email: "nurzamannow69@gmail.com",
  whatsappDisplay: "+62 857-2774-5610",
  whatsappUrl: "https://wa.me/6285727745610",
  githubDisplay: "github.com/nurzaman-now",
  githubUrl: "https://github.com/nurzaman-now",
  linkedinDisplay: "linkedin.com/in/iman-nurjaman-1a460b218",
  linkedinUrl: "https://www.linkedin.com/in/iman-nurjaman-1a460b218/",
  cvPath: "/assets/Iman_Nurjaman_CV.pdf",
  typedItems: [
    "Full Stack Developer",
    "Back-End Developer",
    "Laravel Developer",
  ],
};

export interface SkillGroup {
  title: string;
  iconClass: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Backend",
    iconClass: "bx bx-server",
    items: ["Laravel", "RESTful API", "Golang", "JWT", "RBAC"],
  },
  {
    title: "Database",
    iconClass: "bx bx-data",
    items: ["PostgreSQL", "MongoDB", "Optimasi Query & Indexing"],
  },
  {
    title: "Frontend",
    iconClass: "bx bx-layout",
    items: ["Angular", "JavaScript", "TypeScript", "React.js", "Next.js"],
  },
  {
    title: "Mobile",
    iconClass: "bx bx-mobile-alt",
    items: ["Dart / Flutter"],
  },
  {
    title: "Testing",
    iconClass: "bx bx-check-shield",
    items: ["PHPUnit (Unit/Feature Test)", "Postman"],
  },
  {
    title: "Tools & Deployment",
    iconClass: "bx bx-cog",
    items: ["Git", "Nginx", "VPS"],
  },
  {
    title: "Aksesibilitas",
    iconClass: "bx bx-universal-access",
    items: ["Kompatibilitas Screen Reader", "Navigasi Keyboard"],
  },
];

export interface ExperienceItem {
  role: string;
  period: string;
  company: string;
  highlights: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Full Stack Web Developer",
    period: "03/2024 - Sekarang",
    company: "PT Transindo Data Perkasa",
    highlights: [
      "Merancang dan mengembangkan arsitektur SIMRS dengan RESTful API Laravel.",
      "Menggunakan PostgreSQL untuk data transaksional dan MongoDB untuk data rekam medis.",
      "Mengoptimasi query melalui indexing, eager loading, dan caching dari 500 ms menjadi 50 ms.",
      "Menerapkan autentikasi JWT dan otorisasi RBAC di level middleware, serta Global Response Helper dan penanganan eksepsi terpusat.",
      "Menulis Unit/Feature Test dan melakukan code review secara rutin.",
    ],
  },
  {
    role: "Back-End Web Developer",
    period: "09/2023 - 01/2024",
    company: "CV. Motekar Cipta Teknologi",
    highlights: [
      "Membangun backend dan API Laravel untuk platform G-MOOC 4D dengan rata-rata respons API di bawah 300 ms.",
      "Mengintegrasikan API Face Recognition dan Voice Recognition.",
      "Mendukung fitur aksesibilitas (screen reader, alur keyboard) dan gamifikasi pembelajaran.",
      "Melakukan deployment aplikasi di VPS menggunakan Nginx.",
    ],
  },
  {
    role: "Full Stack Web Developer (Magang MSIB)",
    period: "02/2023 - 06/2023",
    company: "Ditjen Dikti Riset dan Teknologi Kemdikbudristek",
    highlights: [
      "Mengembangkan Sistem Informasi Sumberdaya Terintegrasi Beban Kerja Dosen (SISTER BKD).",
      "Membangun fitur Helpdesk termasuk sistem tiketing.",
    ],
  },
  {
    role: "Full Stack Web Developer (Magang)",
    period: "07/2022 - 08/2022",
    company: "Investree",
    highlights: [
      "Mengembangkan fitur aplikasi web fintech menggunakan Laravel.",
      "Melakukan code review dan debugging.",
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    slug: "manusia",
    name: "MANUSIA",
    category: "Web",
    filterKey: "web",
    badgeLabel: "Web",
    summary:
      "Aplikasi pembelajaran online menggunakan framework Laravel (Back-End).",
    date: "2022",
    url: "https://ecs-dicoding.netlify.app",
    img: [
      {
        src: "/assets/img/portfolio/portfolio-1.png",
        alt: "Tampilan aplikasi MANUSIA - 1",
      },
      {
        src: "/assets/img/portfolio/portfolio-1-1.png",
        alt: "Tampilan aplikasi MANUSIA - 2",
      },
      {
        src: "/assets/img/portfolio/portfolio-1-2.png",
        alt: "Tampilan aplikasi MANUSIA - 3",
      },
    ],
    description:
      "Menggunakan framework Laravel, Aplikasi ini merupakan Aplikasi Pembelajaran Online, saya bertanggung jawab pada bagian Back-End.",
  },
  {
    id: 2,
    slug: "sim-blu",
    name: "SIM BLU",
    category: "Web",
    filterKey: "web",
    badgeLabel: "Web",
    summary:
      "Aplikasi pendaftaran diklat online menggunakan framework Laravel (Fullstack).",
    date: "2023",
    url: "https://admin.bppptegal.id",
    img: [
      {
        src: "/assets/img/portfolio/portfolio-2.png",
        alt: "Tampilan aplikasi SIM BLU - 1",
      },
      {
        src: "/assets/img/portfolio/portfolio-2-1.png",
        alt: "Tampilan aplikasi SIM BLU - 2",
      },
    ],
    description:
      "Menggunakan framework Laravel, Aplikasi ini merupakan Pendaftaran Diklat Online, saya bertanggung jawab pada bagian Fullstack.",
  },
  {
    id: 3,
    slug: "g-mooc-4d",
    name: "G-MOOC 4D",
    category: "Web & Backend API",
    filterKey: "web",
    badgeLabel: "Laravel & API",
    summary:
      "Platform pembelajaran gamifikasi untuk pengguna tunanetra, Juara 1 InHacks 2023 (GDSC).",
    date: "09/2023 - 01/2024",
    url: "https://gmooc4d.id",
    img: [
      {
        src: "/assets/img/portfolio/portfolio-3.png",
        alt: "Tampilan halaman masuk G-MOOC 4D dengan fitur pengenalan wajah",
      },
      {
        src: "/assets/img/portfolio/portfolio-3-1.png",
        alt: "Tampilan halaman pendaftaran akun baru G-MOOC 4D",
      },
    ],
    masalah:
      "Penyandang disabilitas netra membutuhkan platform pembelajaran daring yang aksesibel, mudah dinavigasi tanpa mouse, serta memiliki mekanisme autentikasi dan keterlibatan belajar yang sesuai.",
    peran:
      "Back-End Web Developer (CV. Motekar Cipta Teknologi) yang merancang dan membangun backend serta RESTful API menggunakan Laravel, mengoptimasi query database, mengintegrasikan API Face Recognition dan Voice Recognition, serta mendukung alur aksesibilitas (screen reader dan navigasi keyboard) dan gamifikasi. Proyek ini meraih Juara 1 tingkat nasional Innovation Hacks Indonesia (InHacks) 2023 oleh Google Developer Student Clubs.",
    teknologi: "Laravel, Nginx, VPS, Face & Voice Recognition API",
    hasil:
      "Rata-rata waktu respons API berada di bawah 300 ms dan platform berhasil meraih Juara 1 Nasional Innovation Hacks Indonesia (InHacks) 2023.",
  },
  {
    id: 4,
    slug: "roomstock-store",
    name: "ROOMSTOCK STORE",
    category: "Mobile (Flutter)",
    filterKey: "app",
    badgeLabel: "Mobile",
    summary:
      "Aplikasi e-commerce penjualan sepatu menggunakan framework Flutter (Fullstack).",
    date: "2023",
    url: "https://github.com/nurzaman-now/store",
    img: [
      {
        src: "/assets/img/portfolio/portfolio-4.png",
        alt: "Tampilan aplikasi ROOMSTOCK STORE - 1",
      },
      {
        src: "/assets/img/portfolio/portfolio-4-1.png",
        alt: "Tampilan aplikasi ROOMSTOCK STORE - 2",
      },
      {
        src: "/assets/img/portfolio/portfolio-4-2.png",
        alt: "Tampilan aplikasi ROOMSTOCK STORE - 3",
      },
    ],
    description:
      "Menggunakan Framework Flutter, Aplikasi ini merupakan aplikasi E-Commerce Shoes atau penjualan sepatu, saya bertanggung jawab pada bagian fullstack.",
  },
  {
    id: 5,
    slug: "diagnosa-dbd",
    name: "Diagnosa DBD",
    category: "Mobile (Flutter)",
    filterKey: "app",
    badgeLabel: "Mobile",
    summary:
      "Aplikasi mobile untuk mendiagnosa DBD menggunakan framework Flutter (Fullstack).",
    date: "2023",
    url: "",
    img: [
      {
        src: "/assets/img/portfolio/portfolio-5.png",
        alt: "Tampilan aplikasi Diagnosa DBD - 1",
      },
      {
        src: "/assets/img/portfolio/portfolio-5-1.png",
        alt: "Tampilan aplikasi Diagnosa DBD - 2",
      },
      {
        src: "/assets/img/portfolio/portfolio-5-2.png",
        alt: "Tampilan aplikasi Diagnosa DBD - 3",
      },
    ],
    description:
      "Menggunakan framework Flutter, Aplikasi ini adalah aplikasi untuk mendiagnosa DBD, saya bertanggung jawab pada bagian Fullstack.",
  },
  {
    id: 6,
    slug: "sister-bkd-helpdesk",
    name: "SISTER BKD (Helpdesk)",
    category: "Full Stack Web",
    filterKey: "web",
    badgeLabel: "Full Stack Web",
    summary:
      "Fitur Helpdesk dan sistem tiketing pada Sistem Informasi Sumberdaya Terintegrasi Beban Kerja Dosen, Kemdikbudristek.",
    date: "02/2023 - 06/2023",
    url: "Privat (Layanan internal / akses terbatas)",
    isPrivate: true,
    img: [
      {
        src: "",
        alt: "Ilustrasi fitur Helpdesk dan tiketing SISTER BKD",
        placeholderText: "Fitur Helpdesk & Tiketing (Akses Terbatas)",
      },
    ],
    masalah:
      "Pengguna Sistem Informasi Sumberdaya Terintegrasi Beban Kerja Dosen (SISTER BKD) Kemdikbudristek membutuhkan saluran bantuan terstruktur untuk melaporkan kendala dan melacak penyelesaiannya.",
    peran:
      "Full Stack Web Developer (Magang MSIB di Ditjen Dikti Riset dan Teknologi Kemdikbudristek) yang berkontribusi mengembangkan SISTER BKD dan membangun fitur Helpdesk termasuk sistem tiketing.",
    teknologi: "Laravel, Blade, Pusher, jQuery",
    hasil:
      "Fitur Helpdesk dan tiketing memfasilitasi pelaporan serta pengelolaan kendala pengguna pada layanan SISTER BKD.",
  },
  {
    id: 7,
    slug: "simrs-studi-kasus",
    name: "SIMRS (Studi Kasus Arsitektur)",
    category: "Studi Kasus Arsitektur",
    filterKey: "case-study",
    badgeLabel: "Studi Kasus",
    summary:
      "Arsitektur dua database (PostgreSQL & MongoDB) dengan optimasi query dari 500 ms menjadi 50 ms.",
    date: "03/2024 - Sekarang",
    url: "Privat (Studi Kasus - Kode dan data pasien bersifat rahasia)",
    isPrivate: true,
    img: [
      {
        src: "",
        alt: "Studi Kasus Arsitektur SIMRS",
        placeholderText: "Studi Kasus Arsitektur SIMRS (PostgreSQL + MongoDB)",
      },
    ],
    masalah:
      "Operasional rumah sakit membutuhkan sistem informasi terpadu yang mampu menangani data transaksional terstruktur sekaligus data rekam medis yang kompleks dengan waktu respons cepat.",
    peran:
      "Full Stack Web Developer (PT Transindo Data Perkasa) yang merancang dan mengembangkan arsitektur SIMRS menggunakan RESTful API Laravel. Mengimplementasikan arsitektur dua database (PostgreSQL untuk data transaksional dan MongoDB untuk data rekam medis), autentikasi JWT dan RBAC di level middleware, Global Response Helper, penanganan eksepsi terpusat, serta Unit/Feature Test dan code review.",
    teknologi:
      "Laravel, RESTful API, PostgreSQL, MongoDB, JWT, RBAC, PHPUnit",
    hasil:
      "Optimasi query melalui indexing, eager loading, dan caching berhasil memangkas waktu eksekusi dari 500 ms menjadi 50 ms.",
  },
  {
    id: 8,
    slug: "core-system-penjaminan-asuransi",
    name: "Core System Penjaminan & Asuransi",
    category: "Web & Sistem Operasional",
    filterKey: "web",
    badgeLabel: "Sistem Inti",
    summary:
      "Portal sistem inti untuk operasional dan administrasi layanan penjaminan (Bank Garansi, Surety Bond, Custom Bond) serta asuransi umum.",
    date: "09/2024 - 12/2025",
    url: "Privat (Nama instansi dan tautan dirahasiakan)",
    isPrivate: true,
    img: [
      {
        src: "",
        alt: "Studi Kasus Core System Penjaminan & Asuransi",
        placeholderText: "Core System Penjaminan & Asuransi (Privat)",
      },
    ],
    masalah:
      "Kebutuhan operasional dan administrasi layanan penjaminan (Bank Garansi, Surety Bond, Custom Bond) serta asuransi umum memerlukan portal sistem inti terpusat dengan akses terkontrol bagi pengguna dan mitra terdaftar.",
    peran:
      "Menganalisis dan mengimplementasikan sistem pengajuan asuransi secara end-to-end, mulai dari proses pendaftaran, integrasi dengan pihak asuransi, hingga penerbitan hasil pengajuan untuk produk Bank Garansi, Surety Bond, maupun Custom Bond.",
    teknologi: "Laravel, Next.js, MySQL, JWT",
    hasil:
      "Proses pengajuan hingga penerimaan hasil penerbitan Bank Garansi, Surety Bond, dan Custom Bond terdokumentasi secara terpusat sehingga memudahkan pemantauan status pengajuan dan administrasi operasional.",
  },
];
