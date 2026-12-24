import type { ProfileData, Project, TechItem, ExperienceItem } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Alif Fahri Octavianto',
  tagline: 'Fullstack Developer & AI Engineer Enthusiats',
  education: 'Teknik Informatika • Universitas Dian Nuswantoro',
  status: 'Terbuka untuk proyek baru, kesempatan belajar, dan diskusi seputar pemrograman',
  bio: 'Pengembang perangkat lunak asal Kendal yang senang mengubah ide menjadi aplikasi yang benar-benar bermanfaat. Sehari-hari saya banyak bekerja dengan Go, Rust, dan ekosistem web modern di Linux, dengan fokus pada kecepatan, kerapian kode, dan keamanan.',
  experienceStart: 'Berkarya sejak 2025',
  avatarUrl: '/foro.jpeg',
  interests: [
    'AI Engineering',
    'Backend Systems',
    'Cyber Security',
    'Web Interfaces',
    'Linux Workflows'
  ],
  contact: {
    email: 'aliffahrioctavianto@gmail.com',
    github: 'https://github.com/skhis008',
    linkedin: 'https://www.linkedin.com/in/alif-fahri-octavianto-bb25a1432',
    location: 'Kendal, Indonesia'
  }
};

export const techStackData: TechItem[] = [
  {
    name: 'Flutter',
    category: 'mobile',
    layer: 'client',
    iconKey: 'flutter',
    color: '#47C5FB',
    roleTag: 'Aplikasi Mobile',
    usageContext: 'Saat ini sedang mendalami pengembangan aplikasi mobile dengan target membuat solusi yang relevan bagi kebutuhan sehari-hari masyarakat.',
    projectLinks: []
  },
  {
    name: 'Next.js',
    category: 'frontend',
    layer: 'client',
    iconKey: 'nextdotjs',
    color: '#E2E8F0',
    roleTag: 'Framework React',
    usageContext: 'Pilihan utama untuk membangun aplikasi web berbasis React yang terstruktur, cepat diakses, dan mudah dikembangkan lebih lanjut.',
    projectLinks: ['doscom-university']
  },
  {
    name: 'Nuxt.js',
    category: 'frontend',
    layer: 'client',
    iconKey: 'nuxt',
    color: '#00DC82',
    roleTag: 'Framework Vue',
    usageContext: 'Digunakan untuk membangun aplikasi web berbasis Vue dengan struktur folder yang rapi dan alur pengembangan yang nyaman.',
    projectLinks: []
  },
  {
    name: 'SvelteKit',
    category: 'frontend',
    layer: 'client',
    iconKey: 'svelte',
    color: '#FF3E00',
    roleTag: 'Web Ringan & Cepat',
    usageContext: 'Cocok untuk membangun antarmuka web yang ringan, minim kode berulang, dan memiliki perpindahan halaman yang mulus.',
    projectLinks: ['sveltekit-streaming']
  },
  {
    name: 'Vue',
    category: 'frontend',
    layer: 'client',
    iconKey: 'vue',
    color: '#4FC08D',
    roleTag: 'Tampilan Web',
    usageContext: 'Digunakan untuk merancang halaman web interaktif dan dashboard yang nyaman digunakan.',
    projectLinks: []
  },
  {
    name: 'React',
    category: 'frontend',
    layer: 'client',
    iconKey: 'react',
    color: '#61DAFB',
    roleTag: 'Komponen UI',
    usageContext: 'Membangun komponen antarmuka yang dapat digunakan kembali agar struktur kode tetap bersih dan terorganisasi.',
    projectLinks: ['doscom-university']
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    layer: 'client',
    iconKey: 'typescript',
    color: '#3178C6',
    roleTag: 'Keamanan Tipe',
    usageContext: 'Membantu mendeteksi potensi kesalahan sejak tahap penulisan kode sebelum aplikasi dijalankan.',
    projectLinks: ['sveltekit-streaming', 'doscom-university']
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    layer: 'client',
    iconKey: 'tailwindcss',
    color: '#38BDF8',
    roleTag: 'Styling Cepat',
    usageContext: 'Mempercepat perancangan tampilan web agar tetap rapi dan responsif di layar ponsel maupun laptop.',
    projectLinks: ['sveltekit-streaming', 'doscom-university']
  },
  {
    name: 'Go',
    category: 'backend',
    layer: 'backend',
    iconKey: 'go',
    color: '#00ADD8',
    roleTag: 'Bahasa Backend',
    usageContext: 'Bahasa utama yang saya andalkan untuk membangun layanan backend (API) yang cepat, ringan, dan stabil.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'Rust',
    category: 'backend',
    layer: 'backend',
    iconKey: 'rust',
    color: '#F97316',
    roleTag: 'Sistem & Performa',
    usageContext: 'Sedang mengeksplorasi ekosistem Rust untuk membangun aplikasi dan layanan web yang berperforma tinggi serta aman.',
    projectLinks: []
  },
  {
    name: 'FastAPI',
    category: 'backend',
    layer: 'backend',
    iconKey: 'fastapi',
    color: '#009688',
    roleTag: 'API Python',
    usageContext: 'Berperan sebagai penghubung yang rapi antara fitur AI berbasis Python dengan antarmuka web maupun aplikasi mobile.',
    projectLinks: ['fastapi-ai-service']
  },
  {
    name: 'Gin',
    category: 'backend',
    layer: 'backend',
    iconKey: 'gin',
    color: '#008ECF',
    roleTag: 'Framework Go',
    usageContext: 'Mempermudah pengaturan rute data, middleware, dan sistem autentikasi pada backend berbasis Go.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'Laravel',
    category: 'backend',
    layer: 'backend',
    iconKey: 'laravel',
    color: '#FF2D20',
    roleTag: 'Framework PHP',
    usageContext: 'Digunakan untuk mengembangkan aplikasi web lengkap dengan sistem autentikasi dan pengolahan data secara efisien.',
    projectLinks: []
  },
  {
    name: 'Bun',
    category: 'backend',
    layer: 'backend',
    iconKey: 'bun',
    color: '#FBF0DF',
    roleTag: 'Runtime Modern',
    usageContext: 'Mempercepat proses manajemen paket dan eksekusi proyek JavaScript maupun TypeScript.',
    projectLinks: []
  },
  {
    name: 'PostgreSQL',
    category: 'backend',
    layer: 'database',
    iconKey: 'postgresql',
    color: '#4169E1',
    roleTag: 'Database Utama',
    usageContext: 'Penyimpanan data utama untuk kebutuhan skema terstruktur dan transaksi yang andal.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service']
  },
  {
    name: 'MySQL',
    category: 'backend',
    layer: 'database',
    iconKey: 'mysql',
    color: '#4479A1',
    roleTag: 'Database Relasional',
    usageContext: 'Pilihan praktis untuk menyimpan dan mengelola data aplikasi web sehari-hari.',
    projectLinks: []
  },
  {
    name: 'MongoDB',
    category: 'backend',
    layer: 'database',
    iconKey: 'mongodb',
    color: '#47A248',
    roleTag: 'Database Fleksibel',
    usageContext: 'Tepat digunakan ketika struktur data aplikasi bersifat dinamis dan sering berkembang.',
    projectLinks: []
  },
  {
    name: 'NeonDB',
    category: 'backend',
    layer: 'database',
    iconKey: 'neon',
    color: '#00E599',
    roleTag: 'Database Cloud',
    usageContext: 'Layanan database cloud yang praktis untuk kebutuhan eksperimen maupun peluncuran aplikasi.',
    projectLinks: []
  },
  {
    name: 'Supabase',
    category: 'backend',
    layer: 'database',
    iconKey: 'supabase',
    color: '#3FCF8E',
    roleTag: 'Database & Auth',
    usageContext: 'Solusi terpadu saat membutuhkan database PostgreSQL dan sistem autentikasi dalam waktu singkat.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'Linux',
    category: 'tools',
    layer: 'devops',
    iconKey: 'linux',
    color: '#FCC624',
    roleTag: 'Sistem Harian',
    usageContext: 'Sistem operasi utama yang saya gunakan untuk pengembangan perangkat lunak, pengelolaan server, dan aktivitas harian.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service']
  },
  {
    name: 'Docker',
    category: 'tools',
    layer: 'devops',
    iconKey: 'docker',
    color: '#2496ED',
    roleTag: 'Containerization',
    usageContext: 'Memastikan aplikasi berjalan konsisten baik di komputer lokal maupun di server produksi.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service']
  },
  {
    name: 'Git',
    category: 'tools',
    layer: 'devops',
    iconKey: 'git',
    color: '#F05032',
    roleTag: 'Kontrol Versi',
    usageContext: 'Mencatat setiap perubahan kode dan mempermudah kolaborasi tim secara tertib.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service', 'sveltekit-streaming', 'doscom-university']
  },
  {
    name: 'Vercel',
    category: 'tools',
    layer: 'devops',
    iconKey: 'vercel',
    color: '#E2E8F0',
    roleTag: 'Hosting Web',
    usageContext: 'Platform deployment praktis untuk menayangkan pembaruan antarmuka web secara instan.',
    projectLinks: ['sveltekit-streaming']
  }
];

export const projectsData: Project[] = [
  {
    id: 'smartresto-ai',
    title: 'SmartResto AI',
    subtitle: 'Layanan backend dan asisten AI untuk sistem pemesanan mandiri restoran',
    category: 'backend',
    summary: 'Layanan backend berbasis Go yang mengelola pemesanan melalui scan QR meja, alur kerja staf restoran, serta rekomendasi menu cerdas dari Google Gemini AI.',
    description: 'Saya merancang bagian backend untuk platform pemesanan restoran mandiri. Pelanggan dapat memesan langsung dari meja, staf dapur dan kasir dapat memantau status pesanan, serta tersedia asisten AI yang membantu memberikan saran menu. Sistem ini juga dilengkapi login dengan hak akses berbeda (Admin, Kasir, Dapur).',
    architecture: [
      'REST API menggunakan Go (Gin) untuk mengelola autentikasi dan hak akses staf',
      'Penyimpanan data menu, pesanan, dan status secara terstruktur di PostgreSQL (Supabase)',
      'Integrasi Google Gemini AI dengan skema cadangan apabila layanan AI sedang mengalami gangguan',
      'Dilengkapi dokumentasi dan konfigurasi Docker agar mudah dipasang di berbagai server'
    ],
    stack: ['Go', 'Gin', 'PostgreSQL', 'Supabase', 'Gemini AI', 'Docker'],
    highlights: [
      'Mendukung alur lengkap dari scan QR meja, pemesanan, hingga pemantauan status secara langsung',
      'Fitur AI untuk rekomendasi menu, saran tambahan di keranjang, dan draf teks promosi staf',
      'Mekanisme cadangan otomatis agar proses pembayaran pelanggan tetap berjalan saat layanan AI tidak tersedia'
    ],
    challenges: 'Memastikan rekomendasi AI selalu sesuai dengan stok menu yang tersedia di database sekaligus menjaga alur checkout tetap lancar saat layanan AI mengalami kendala koneksi.',
    role: 'Backend & AI Engineer',
    githubUrl: 'https://github.com/skhis008/web-resto-with-ai',
    demoUrl: 'https://smartresto-ai.vercel.app',
    imageUrl: '/projects/websmartresto.png',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Backend', value: 'Go + Gin' },
      { label: 'AI', value: 'Gemini SDK' },
      { label: 'Fokus', value: 'Backend API' }
    ]
  },
  {
    id: 'fastapi-ai-service',
    title: 'FastAPI AI Service',
    subtitle: 'Layanan Python ringan untuk mengintegrasikan fitur AI ke dalam aplikasi',
    category: 'fullstack',
    summary: 'Layanan backend berbasis FastAPI yang membungkus proses AI menjadi endpoint REST yang rapi dan siap digunakan oleh web maupun aplikasi mobile.',
    description: 'Proyek ini saya buat untuk melatih pengelolaan fitur AI di Python dengan struktur yang bersih. Setiap data yang masuk dan keluar divalidasi terlebih dahulu, sementara logika model AI dipisahkan agar lebih mudah diuji atau diganti tanpa mengganggu bagian lain.',
    architecture: [
      'Endpoint terpisah untuk masing-masing tugas AI agar mudah dikelola',
      'Validasi data otomatis untuk meminimalkan kesalahan input maupun output',
      'Pemisahan konfigurasi model AI dari kode utama agar mudah diperbarui',
      'Siap dijalankan di lingkungan lokal maupun server berbasis container'
    ],
    stack: ['Python', 'FastAPI', 'AI Service', 'REST API', 'PostgreSQL', 'Docker'],
    highlights: [
      'Validasi data yang jelas dan konsisten pada setiap permintaan',
      'Struktur kode AI yang terpisah sehingga lebih mudah dirawat dan diuji',
      'Siap dihubungkan ke berbagai antarmuka web maupun aplikasi mobile'
    ],
    challenges: 'Menyusun arsitektur kode agar perubahan pada prompt atau penggantian model AI tidak mengharuskan penyesuaian ulang pada sisi antarmuka pengguna.',
    role: 'AI & Backend Engineer',
    githubUrl: 'https://github.com/skhis008/fast-api-with-ai',
    imageUrl: '/projects/fast-api-with-ai.webp',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Bahasa', value: 'Python' },
      { label: 'Framework', value: 'FastAPI' },
      { label: 'Fokus', value: 'Fitur AI' }
    ]
  },
  {
    id: 'sveltekit-streaming',
    title: 'SvelteKit Streaming UI',
    subtitle: 'Antarmuka web streaming yang ringan dan responsif dengan SvelteKit',
    category: 'fullstack',
    summary: 'Eksperimen membangun tampilan aplikasi web bertema streaming menggunakan SvelteKit agar perpindahan halaman terasa cepat dan nyaman dilihat.',
    description: 'Melalui proyek ini, saya mengasah kemampuan menyusun tampilan padat informasi agar tetap rapi dan nyaman diakses di ponsel maupun laptop. Fokus utamanya terletak pada kelancaran transisi halaman dan kerapian komponen.',
    architecture: [
      'Pengaturan rute halaman berbasis file bawaan SvelteKit',
      'Komponen kartu media dan navigasi yang modular serta mudah digunakan ulang',
      'Tata letak responsif dengan Tailwind CSS untuk berbagai ukuran layar',
      'Struktur data yang telah disiapkan agar mudah dihubungkan ke API di kemudian hari'
    ],
    stack: ['SvelteKit', 'Svelte', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Perpindahan halaman terasa ringan dan responsif',
      'Nyaman diakses baik melalui layar desktop maupun perangkat mobile',
      'Struktur kode bersih dan mudah dipahami'
    ],
    challenges: 'Menampilkan banyak konten visual dalam satu halaman tanpa membuat antarmuka terasa sesak ataupun kode komponen menjadi rumit.',
    role: 'Frontend Engineer',
    githubUrl: 'https://github.com/skhis008/dummy-web-streaming-sveltekit',
    demoUrl: 'https://dummy-web-streaming-sveltekit.vercel.app/',
    imageUrl: '/projects/streaming.png',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Framework', value: 'SvelteKit' },
      { label: 'Bahasa', value: 'TypeScript' },
      { label: 'Fokus', value: 'Tampilan Web' }
    ]
  },
  {
    id: 'doscom-university',
    title: 'Doscom University',
    subtitle: 'Platform pembelajaran terbuka dari organisasi Dinus Open Source Community',
    category: 'frontend',
    summary: 'Berkontribusi pada tampilan Doscom University dengan menambahkan komponen loading skeleton serta memperbaiki beberapa kendala tampilan dari hasil pengujian tim.',
    description: 'Dalam proyek komunitas ini, saya berfokus meningkatkan kenyamanan pengguna saat halaman sedang memuat data. Selain itu, saya juga membantu menyelesaikan bug tampilan agar antarmuka tetap konsisten tanpa mengganggu alur fitur yang sudah berjalan.',
    architecture: [
      'Antarmuka berbasis komponen menggunakan Next.js dan React',
      'Komponen loading skeleton yang rapi saat proses pengambilan data berlangsung',
      'Alur kolaborasi tim melalui GitHub berdasarkan daftar laporan bug QA'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Git'],
    highlights: [
      'Menambahkan tampilan loading agar pengguna tetap nyaman saat menunggu data dimuat',
      'Memperbaiki beberapa kendala UI yang ditemukan oleh tim penguji',
      'Terbiasa berkolaborasi langsung pada repositori komunitas yang aktif'
    ],
    challenges: 'Menyelesaikan perbaikan pada basis kode bersama tanpa memicu kendala baru pada tata letak halaman lain yang sudah berjalan baik.',
    role: 'Kontributor Frontend',
    demoUrl: 'https://d-kelas.doscom.org',
    imageUrl: '/projects/webdu.png',
    imageFit: 'cover',
    featured: false,
    metrics: [
      { label: 'Framework', value: 'Next.js' },
      { label: 'Fokus', value: 'Tampilan & UX' },
      { label: 'Tipe', value: 'Kontribusi' }
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'edu-smk-rpl',
    period: '2022 – 2025',
    role: 'SMK — Rekayasa Perangkat Lunak',
    organization: 'SMKS BINA UTAMA KENDAL',
    badge: 'Pendidikan',
    category: 'education',
    description:
      'Masa awal saya mengenal dunia pemrograman mulai dari logika dasar, pembuatan halaman HTML/CSS, hingga PHP. Meski proyeknya masih sederhana, pengalaman ini memantapkan minat saya untuk terus berkarya di bidang pengembangan web.',
    highlights: [
      'Mempelajari logika dan dasar-dasar pemrograman',
      'Membangun halaman web sederhana dengan HTML, CSS, dan PHP',
      'Mengenal dasar pengelolaan data untuk sisi backend'
    ],
    tech: ['Logika Dasar', 'HTML', 'CSS', 'PHP', 'Dasar Web']
  },
  {
    id: 'exp-pkl-panda-komputer',
    period: '2023 – 2024',
    role: 'Magang — Teknisi Komputer',
    organization: 'Panda Komputer',
    badge: 'Magang',
    category: 'work',
    description:
      'Terlibat langsung dalam perakitan dan perbaikan PC, instalasi sistem operasi, pengaturan jaringan dasar, serta penanganan kendala pelanggan. Pengalaman ini melatih saya menelusuri akar masalah secara runtut dan teliti.',
    highlights: [
      'Merakit, memeriksa kerusakan, dan melakukan perbaikan perangkat komputer',
      'Instalasi sistem operasi beserta pengaturan dasarnya',
      'Pengaturan jaringan lokal dasar dan pelayanan kendala teknis pelanggan'
    ],
    tech: ['Perakitan PC', 'Instalasi OS', 'Jaringan Dasar', 'Troubleshooting']
  },
  {
    id: 'edu-lulus-smk',
    period: '2025',
    role: 'Lulus SMK & Belajar Mandiri',
    organization: 'Persiapan menuju Perguruan Tinggi',
    badge: 'Transisi',
    category: 'project',
    description:
      'Memanfaatkan waktu jeda sebelum kuliah untuk memperkuat kemampuan fullstack, mulai dari ekosistem JavaScript modern, pengembangan backend dengan Go, hingga pengelolaan database yang lebih terstruktur.',
    highlights: [
      'Mendalami pengembangan web modern menggunakan React, Vue, dan TypeScript',
      'Membangun API mandiri dengan bahasa Go dan database relasional',
      'Mempersiapkan dasar pengetahuan sebelum memasuki perkuliahan informatika'
    ],
    tech: ['JavaScript', 'React', 'Vue', 'Bun', 'Golang', 'Database']
  },
  {
    id: 'edu-udinus',
    period: '2026 – Sekarang',
    role: 'Mahasiswa S1 Informatika',
    organization: 'Universitas Dian Nuswantoro, Semarang',
    badge: 'Pendidikan',
    category: 'education',
    description:
      'Saat ini menempuh pendidikan Teknik Informatika di UDINUS sambil mendalami algoritma, kalkulus, dan struktur data. Di luar jam kuliah, saya tetap aktif mengerjakan proyek nyata agar teori yang dipelajari dapat langsung diterapkan.',
    highlights: [
      'Mempelajari kalkulus dan fondasi pemrograman',
      'Mendalami struktur data dan metode pemecahan masalah',
      'Mengembangkan proyek sampingan di bidang fullstack dan AI'
    ],
    tech: ['Kalkulus', 'Pemrograman', 'Struktur Data', 'Ilmu Komputer']
  },
  {
    id: 'org-doscom-university',
    period: 'Nov 2026 – Sekarang',
    role: 'Kontributor Frontend Developer',
    organization: 'DOSCOM — Doscom University',
    badge: 'Kontribusi',
    category: 'project',
    description:
      'Berkontribusi pada platform belajar Doscom University (d-kelas.doscom.org) menggunakan Next.js. Fokus saya meliputi pembuatan efek loading agar perpindahan data terasa mulus serta perbaikan bug tampilan dari hasil pengujian tim.',
    highlights: [
      'Mengimplementasikan loading skeleton untuk transisi data yang lebih nyaman',
      'Memperbaiki kendala tampilan agar tetap rapi di berbagai ukuran layar',
      'Berkolaborasi bersama tim melalui alur kerja Git dan GitHub'
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Git']
  }
];
