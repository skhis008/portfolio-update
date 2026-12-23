import type { ProfileData, Project, TechItem, ExperienceItem } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Alif Fahri Octavianto',
  tagline: 'Fullstack Developer & AI Enthusiats',
  education: 'Teknik Informatika • Universitas Dian Nuswantoro',
  status: 'Terbuka untuk proyek baru, belajar bareng, dan ngobrol seputar coding',
  bio: 'Developer asal Kendal yang suka mengubah ide jadi aplikasi yang bisa langsung dipakai orang. Sehari-hari saya banyak ngulik tentang Go, Rust, dan web modern di Linux, dengan fokus bikin aplikasi yang cepat, rapi, dan aman.',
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
    usageContext: 'Sedang belajar dan mengulik tentang dunia mobile developer, target bisa membuat aplikasi untuk membantu permasalahan yang sering ditemuin masyarakat.',
    projectLinks: []
  },
  {
    name: 'Next.js',
    category: 'frontend',
    layer: 'client',
    iconKey: 'nextdotjs',
    color: '#E2E8F0',
    roleTag: 'Framework React',
    usageContext: 'Andalan buat bikin web berbasis React yang terstruktur, cepat diakses, dan gampang dikembangkan.',
    projectLinks: ['doscom-university']
  },
  {
    name: 'Nuxt.js',
    category: 'frontend',
    layer: 'client',
    iconKey: 'nuxt',
    color: '#00DC82',
    roleTag: 'Framework Vue',
    usageContext: 'Membuat web berbasis Vue dengan struktur folder yang rapi dan alur kerja yang nyaman.',
    projectLinks: []
  },
  {
    name: 'SvelteKit',
    category: 'frontend',
    layer: 'client',
    iconKey: 'svelte',
    color: '#FF3E00',
    roleTag: 'Web Ringan & Cepat',
    usageContext: 'Cocok untuk bikin web yang enteng, minim kode berulang, dan perpindahan halamannya mulus.',
    projectLinks: ['sveltekit-streaming']
  },
  {
    name: 'Vue',
    category: 'frontend',
    layer: 'client',
    iconKey: 'vue',
    color: '#4FC08D',
    roleTag: 'Tampilan Web',
    usageContext: 'Membangun halaman web interaktif dan dashboard yang enak dipakai.',
    projectLinks: []
  },
  {
    name: 'React',
    category: 'frontend',
    layer: 'client',
    iconKey: 'react',
    color: '#61DAFB',
    roleTag: 'Komponen UI',
    usageContext: 'Bikin bagian-bagian tampilan yang bisa dipakai ulang biar kode tetap bersih.',
    projectLinks: ['doscom-university']
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    layer: 'client',
    iconKey: 'typescript',
    color: '#3178C6',
    roleTag: 'Kode Lebih Aman',
    usageContext: 'Membantu mencegah error lebih awal sebelum aplikasi benar-benar dijalankan.',
    projectLinks: ['sveltekit-streaming', 'doscom-university']
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    layer: 'client',
    iconKey: 'tailwindcss',
    color: '#38BDF8',
    roleTag: 'Styling Cepat',
    usageContext: 'Bikin desain web yang rapi dan pas di layar HP maupun laptop dalam waktu singkat.',
    projectLinks: ['sveltekit-streaming', 'doscom-university']
  },
  {
    name: 'Go',
    category: 'backend',
    layer: 'backend',
    iconKey: 'go',
    color: '#00ADD8',
    roleTag: 'Bahasa Backend',
    usageContext: 'Bahasa favorit saya buat bikin mesin belakang layar (API) yang kencang dan stabil.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'Rust',
    category: 'backend',
    layer: 'backend',
    iconKey: 'rust',
    color: '#F97316',
    roleTag: 'Sistem & Performa',
    usageContext: 'Sedang mengulik infrastruktur Rust, agar bisa mengembangkan aplikasi dan web yang beforma tinggi.',
    projectLinks: []
  },
  {
    name: 'FastAPI',
    category: 'backend',
    layer: 'backend',
    iconKey: 'fastapi',
    color: '#009688',
    roleTag: 'API Python',
    usageContext: 'Jembatan yang rapi buat menghubungkan fitur AI di Python ke tampilan web atau HP.',
    projectLinks: ['fastapi-ai-service']
  },
  {
    name: 'Gin',
    category: 'backend',
    layer: 'backend',
    iconKey: 'gin',
    color: '#008ECF',
    roleTag: 'Framework Go',
    usageContext: 'Mempermudah mengaturan jalur data dan fitur login pada backend berbasis Go.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'Laravel',
    category: 'backend',
    layer: 'backend',
    iconKey: 'laravel',
    color: '#FF2D20',
    roleTag: 'Framework PHP',
    usageContext: 'Dipakai buat bikin aplikasi web lengkap dengan sistem login dan olah data yang cepat jadi.',
    projectLinks: []
  },
  {
    name: 'Bun',
    category: 'backend',
    layer: 'backend',
    iconKey: 'bun',
    color: '#FBF0DF',
    roleTag: 'Runtime Modern',
    usageContext: 'Bikin proses instalasi paket dan jalanin proyek JavaScript/TypeScript jadi jauh lebih ngebut.',
    projectLinks: []
  },
  {
    name: 'PostgreSQL',
    category: 'backend',
    layer: 'database',
    iconKey: 'postgresql',
    color: '#4169E1',
    roleTag: 'Database Utama',
    usageContext: 'Tempat penyimpanan data utama yang terstruktur, kuat, dan bisa diandalkan.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service']
  },
  {
    name: 'MySQL',
    category: 'backend',
    layer: 'database',
    iconKey: 'mysql',
    color: '#4479A1',
    roleTag: 'Database Klasik',
    usageContext: 'Pilihan praktis buat menyimpan data aplikasi web sehari-hari.',
    projectLinks: []
  },
  {
    name: 'MongoDB',
    category: 'backend',
    layer: 'database',
    iconKey: 'mongodb',
    color: '#47A248',
    roleTag: 'Database Fleksibel',
    usageContext: 'Enak dipakai saat bentuk data aplikasi masih sering berubah-ubah.',
    projectLinks: []
  },
  {
    name: 'NeonDB',
    category: 'backend',
    layer: 'database',
    iconKey: 'neon',
    color: '#00E599',
    roleTag: 'Database Cloud',
    usageContext: 'Database online yang praktis buat eksperimen dan rilis aplikasi tanpa ribet.',
    projectLinks: []
  },
  {
    name: 'Supabase',
    category: 'backend',
    layer: 'database',
    iconKey: 'supabase',
    color: '#3FCF8E',
    roleTag: 'Database & Auth',
    usageContext: 'Solusi serba ada saat pengen bikin purwarupa aplikasi yang butuh database dan login cepat.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'Linux',
    category: 'tools',
    layer: 'devops',
    iconKey: 'linux',
    color: '#FCC624',
    roleTag: 'Sistem Harian',
    usageContext: 'Sistem operasi utama saya buat ngoding, ngatur server, dan aktivitas harian.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service']
  },
  {
    name: 'Docker',
    category: 'tools',
    layer: 'devops',
    iconKey: 'docker',
    color: '#2496ED',
    roleTag: 'Paket Aplikasi',
    usageContext: 'Biar aplikasi bisa jalan lancar di komputer saya maupun di server tanpa beda pengaturan.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service']
  },
  {
    name: 'Git',
    category: 'tools',
    layer: 'devops',
    iconKey: 'git',
    color: '#F05032',
    roleTag: 'Riwayat Kode',
    usageContext: 'Mencatat setiap perubahan kode dan memudahkan kerja bareng tim tanpa saling timpa.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service', 'sveltekit-streaming', 'doscom-university']
  },
  {
    name: 'Vercel',
    category: 'tools',
    layer: 'devops',
    iconKey: 'vercel',
    color: '#E2E8F0',
    roleTag: 'Hosting Web',
    usageContext: 'Tempat rilis tampilan web secara instan setiap kali ada pembaruan kode.',
    projectLinks: ['sveltekit-streaming']
  }
];

export const projectsData: Project[] = [
  {
    id: 'smartresto-ai',
    title: 'SmartResto AI',
    subtitle: 'Sistem belakang layar & asisten AI untuk pesan makanan mandiri di restoran',
    category: 'backend',
    summary: 'Aplikasi backend pakai Go yang mengatur pesanan lewat scan QR di meja, alur kerja staf restoran, hingga rekomendasi menu pintar dari Google Gemini AI.',
    description: 'Saya merancang bagian backend untuk sistem restoran mandiri. Pelanggan bisa pesan langsung dari meja, staf dapur dan kasir bisa memantau status pesanan, plus ada asisten AI yang bantu kasih saran menu. Semuanya dilengkapi sistem login dengan hak akses berbeda (Admin, Kasir, Dapur).',
    architecture: [
      'Sistem API dengan Go (Gin) yang mengatur login dan peran masing-masing staf',
      'Data menu, pesanan, dan status disimpan rapi di PostgreSQL (Supabase)',
      'Terhubung ke Google Gemini AI dengan jalur cadangan kalau server AI sedang sibuk',
      'Dilengkapi dokumentasi dan Docker supaya gampang dipasang di server mana pun'
    ],
    stack: ['Go', 'Gin', 'PostgreSQL', 'Supabase', 'Gemini AI', 'Docker'],
    highlights: [
      'Alur lengkap dari scan QR meja, pesan makan, sampai pantau status pesanan secara langsung',
      'Fitur AI untuk bantu rekomendasi menu, saran tambahan di keranjang, dan draf promosi staf',
      'Ada sistem cadangan otomatis sehingga pelanggan tetap bisa bayar meski layanan AI lagi gangguan'
    ],
    challenges: 'Memastikan AI hanya merekomendasikan menu yang benar-benar ada di database, dan menjaga proses bayar tetap lancar saat koneksi ke AI sedang penuh.',
    role: 'Backend & AI Engineer',
    githubUrl: 'https://github.com/skhis008/web-resto-with-ai',
    demoUrl: 'https://smartresto-ai.vercel.app',
    imageUrl: '/projects/websmartresto.png',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Mesin', value: 'Go + Gin' },
      { label: 'AI', value: 'Gemini SDK' },
      { label: 'Fokus', value: 'Backend API' }
    ]
  },
  {
    id: 'fastapi-ai-service',
    title: 'FastAPI AI Service',
    subtitle: 'Layanan Python sederhana untuk menghubungkan fitur AI ke aplikasi',
    category: 'fullstack',
    summary: 'Layanan backend ringan yang membungkus fitur AI menjadi jalur data yang rapi dan siap dipakai oleh web maupun aplikasi HP.',
    description: 'Proyek ini saya buat untuk belajar cara mengelola fitur AI di Python dengan rapi. Data yang masuk dan keluar diperiksa dulu agar selalu sesuai aturan, sementara bagian AI-nya dipisah supaya gampang diganti atau dites tanpa mengacak-acak bagian lain.',
    architecture: [
      'Jalur khusus untuk tiap fungsi AI agar mudah diatur',
      'Pengecekan data otomatis supaya minim error saat dipakai',
      'Pengaturan AI dipisah dari kode utama agar gampang gonta-ganti model',
      'Sudah siap dijalankan di komputer lokal maupun di server'
    ],
    stack: ['Python', 'FastAPI', 'AI Service', 'REST API', 'PostgreSQL', 'Docker'],
    highlights: [
      'Validasi data yang rapi dan jelas untuk setiap permintaan',
      'Kode AI terpisah sehingga lebih gampang dirawat dan diuji',
      'Siap disambungkan ke berbagai jenis tampilan aplikasi'
    ],
    challenges: 'Merapikan struktur kode supaya saat saya ingin mengubah cara kerja AI, tampilan depan atau aplikasi lain tidak perlu ikut diubah.',
    role: 'AI & Backend Engineer',
    githubUrl: 'https://github.com/skhis008/fast-api-with-ai',
    imageUrl: '/projects/fast-api-with-ai.webp',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Bahasa', value: 'Python' },
      { label: 'Alat', value: 'FastAPI' },
      { label: 'Fokus', value: 'Fitur AI' }
    ]
  },
  {
    id: 'sveltekit-streaming',
    title: 'SvelteKit Streaming UI',
    subtitle: 'Tampilan web streaming yang ringan dan gesit dengan SvelteKit',
    category: 'fullstack',
    summary: 'Eksperimen bikin aplikasi web mirip platform nonton film pakai SvelteKit agar perpindahan halaman terasa cepat dan nyaman di mata.',
    description: 'Lewat proyek ini, saya mengasah cara membuat tampilan yang padat namun tetap rapi dan enak dilihat di HP maupun laptop. Fokus utamanya adalah kecepatan saat berpindah halaman dan kerapian susunan kode komponen.',
    architecture: [
      'Pengaturan halaman yang praktis bawaan SvelteKit',
      'Kartu media dan navigasi yang dibuat modular agar gampang dipakai ulang',
      'Tampilan responsif dengan Tailwind CSS yang pas di berbagai ukuran layar',
      'Struktur data sudah disiapkan jika nanti ingin disambungkan ke API sungguhan'
    ],
    stack: ['SvelteKit', 'Svelte', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Perpindahan halaman terasa enteng dan cepat',
      'Nyaman dibuka baik di layar komputer maupun ponsel',
      'Struktur kode bersih dan mudah dibaca ulang'
    ],
    challenges: 'Menyusun banyak poster dan informasi media dalam satu halaman tanpa bikin tampilan terasa penuh atau kodenya berantakan.',
    role: 'Frontend Engineer',
    githubUrl: 'https://github.com/skhis008/dummy-web-streaming-sveltekit',
    demoUrl: 'https://dummy-web-streaming-sveltekit.vercel.app/',
    imageUrl: '/projects/streaming.png',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Alat', value: 'SvelteKit' },
      { label: 'Bahasa', value: 'TypeScript' },
      { label: 'Fokus', value: 'Tampilan Web' }
    ]
  },
  {
    id: 'doscom-university',
    title: 'Doscom University',
    subtitle: 'Platform belajar terbuka dari komunitas Dian Nuswantoro Computer Club',
    category: 'frontend',
    summary: 'Ikut merapikan tampilan Doscom University dengan menambahkan animasi tunggu (loading skeleton) dan membereskan beberapa bug tampilan dari hasil pengecekan tim.',
    description: 'Di proyek komunitas ini, saya fokus membuat pengalaman membuka halaman terasa lebih halus saat data masih dimuat. Selain itu, saya juga membantu memperbaiki tampilan yang kurang pas tanpa mengganggu fitur yang sudah berjalan normal.',
    architecture: [
      'Tampilan berbasis komponen menggunakan Next.js dan React',
      'Efek tunggu (skeleton) yang rapi saat halaman sedang mengambil data',
      'Kerja bareng tim lewat GitHub berdasarkan daftar temuan bug'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Git'],
    highlights: [
      'Menambahkan tampilan tunggu agar pengguna nyaman saat menunggu data muncul',
      'Memperbaiki beberapa bug tampilan yang dilaporkan tim penguji',
      'Terbiasa kolaborasi langsung di proyek komunitas yang aktif'
    ],
    challenges: 'Memperbaiki kode milik tim tanpa sengaja merusak bagian atau tata letak halaman lain yang sudah jalan.',
    role: 'Kontributor Frontend',
    demoUrl: 'https://d-kelas.doscom.org',
    imageUrl: '/projects/webdu.png',
    imageFit: 'cover',
    featured: false,
    metrics: [
      { label: 'Alat', value: 'Next.js' },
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
      'Di sinilah saya pertama kali kenal dunia coding—mulai dari logika dasar, bikin halaman HTML/CSS, sampai nyoba PHP. Walau proyeknya masih sederhana, dari sini saya yakin pengen terus berkarya di dunia web.',
    highlights: [
      'Belajar logika dan dasar-dasar pemrograman',
      'Membuat halaman web sederhana dengan HTML, CSS, dan PHP',
      'Mengenal dasar pengolahan data untuk backend'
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
      'Terjun langsung merakit dan memperbaiki PC, instal ulang sistem, setting jaringan ringan, sampai melayani kendala harian pelanggan. Pengalaman ini ngajarin saya buat nyari akar masalah dengan runtut, bukan asal tebak.',
    highlights: [
      'Rakit, cek kerusakan, dan servis perangkat komputer',
      'Instalasi sistem operasi dan pengaturan dasar',
      'Setup jaringan lokal dan bantu keluhan pelanggan secara langsung'
    ],
    tech: ['Perakitan PC', 'Instalasi OS', 'Jaringan Dasar', 'Troubleshooting']
  },
  {
    id: 'edu-lulus-smk',
    period: '2025',
    role: 'Lulus SMK & Belajar Mandiri',
    organization: 'Jeda menuju Kuliah',
    badge: 'Transisi',
    category: 'project',
    description:
      'Waktu jeda sebelum masuk kuliah saya pakai buat memperdalam skill fullstack: belajar JavaScript modern, bikin backend pakai Go, dan lebih rapi dalam mengolah database.',
    highlights: [
      'Mendalami pembuatan web modern dengan React, Vue, dan TypeScript',
      'Belajar bikin API sendiri menggunakan Go dan database',
      'Menyiapkan bekal sebelum mulai kuliah informatika'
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
      'Saat ini sedang kuliah Informatika di UDINUS sambil mendalami algoritma, kalkulus, dan struktur data. Di luar jam kelas, saya tetap aktif bikin proyek nyata biar ilmu di kampus nggak cuma berhenti di teori.',
    highlights: [
      'Belajar kalkulus dan fondasi pemrograman',
      'Mendalami struktur data dan cara memecahkan masalah',
      'Membangun proyek sampingan fullstack dan AI'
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
      'Ikut berkontribusi di platform belajar Doscom University (d-kelas.doscom.org) pakai Next.js. Tugas saya seputar bikin tampilan loading yang mulus dan membereskan bug tampilan dari pengecekan tim.',
    highlights: [
      'Membuat efek loading (skeleton) agar perpindahan data terasa lebih halus',
      'Membereskan bug tampilan supaya tetap rapi di berbagai layar',
      'Bekerja bareng tim lewat alur Git dan GitHub'
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Git']
  }
];
