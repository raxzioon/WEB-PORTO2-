export interface Metric {
  category: string;
  value: string;
  label: string;
  detail: string;
}

export type ProjectThemeAccent = 'highlight' | 'telkom' | 'accent-blue' | 'mint';

export interface ProjectModuleHighlight {
  label: string;
  badge: string;
  badgeTone: 'white' | 'highlight' | 'mint';
  titleColor: 'ink' | 'telkom' | 'accent-blue';
  description: string;
}

export interface CaseStudy {
  id: string;
  numberLabel: string;
  badge: string;
  shortCategory: string;
  awardBadge?: string;
  accentTheme: ProjectThemeAccent;
  domain: string;
  thumbnail: string;
  shortDescription: string;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  client: string;
  targetAudience: string;
  problem: string;
  problemNote?: string;
  whatAdzkaBuilt: string[];
  techStack: string[];
  modulesTitle?: string;
  modulesMeta?: string;
  modules?: ProjectModuleHighlight[];
  resultsTitle?: string;
  results: string[];
  businessModel?: {
    studentFee: string;
    clientFee: string;
    security: string;
    targetMarket: string;
  };
  circularModel?: {
    buybackPrice: string;
    conversionRatio: string;
    retailPrice: string;
    breakEven: string;
  };
  visualAssets: {
    hero?: string;
    logo?: string;
    kadesAvatar?: string;
    sragenLogo?: string;
    screens?: string[];
    victoryPhoto?: string;
    pitchPhoto?: string;
  };
  ctaLabel?: string;
  ctaUrl?: string;
}

export interface ExperienceItem {
  period: string;
  title: string;
  organization: string;
  category:
    | 'Akademik & Riset'
    | 'Pengajaran'
    | 'Engineering'
    | 'Operasional'
    | 'Kepemimpinan & Engineering'
    | 'Pengabdian Masyarakat'
    | 'Organisasi Mahasiswa';
  highlights: string[];
  badgeColor?: string;
  media?: {
    image: string;
    caption: string;
    objectPosition?: string;
  };
  mediaGallery?: {
    image: string;
    caption: string;
    objectPosition?: string;
  }[];
  initiatives?: {
    title: string;
    url?: string;
    tech: string;
    desc: string;
  }[];
}

export interface TeachingItem {
  category: string;
  title: string;
  institution: string;
  period: string;
  description: string;
  stats: string;
  tags: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category: 'Cloud & AI' | 'Data & BI' | 'Coding' | 'Edukasi' | 'Kompetisi';
  verifyNote?: string;
  image?: string;
  verifyUrl?: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  tagline: string;
  priceNote: string;
  durationNote: string;
  scopeItems: string[];
  targetClient: string;
  isPopular?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  placeholderTag: string;
}

export const siteContent = {
  meta: {
    title: 'Adzka Arroya — Full-Stack Builder & Educator | Telkom University',
    description: 'Portofolio Muhammad Adzka Arroya: Builder web berskala nyata untuk 4.500+ warga desa Denanyar, Juara 1 BizCREATE 2026, dan pengajar IT & STEM.',
    author: 'Muhammad Adzka Arroya',
    url: 'https://www.adzkaarroya.my.id',
  },

  personal: {
    fullName: 'Muhammad Adzka Arroya',
    displayName: 'Adzka Arroya',
    nickname: 'Roy',
    campus: 'Telkom University',
    major: 'S1 Sistem Informasi',
    location: 'Kabupaten Bekasi & Bandung, Jawa Barat',
    headline: 'Website desa untuk 4.500 warga. Dibangun berdua dari nol.',
    subheadline: 'Saya membangun sistem yang benar-benar dipakai orang, dan saya bisa menjelaskannya sampai orang non-teknis paham.',
    statusBadge: 'TERBUKA UNTUK PROYEK & KONTRAK',
    whatsappNumber: '+62 851-2606-3230',
    whatsappLink: 'https://wa.me/6285126063230?text=Halo%20Adzka,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi%20proyek...',
    email: 'yakokapa@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/adzkaarroya',
    linkedinDisplay: 'linkedin.com/in/adzkaarroya',
  },

  proofMetrics: [
    {
      category: 'IMPLEMENTASI PUBLIK',
      value: '4.500+',
      label: 'Warga Terlayani',
      detail: 'Platform digital Desa Denanyar mandiri birokrasi',
    },
    {
      category: 'PRESTASI KOMPETISI',
      value: 'Juara 1',
      label: 'BizCREATE 2026',
      detail: 'Juara 1 BizCREATE Telkom, Semifinalist BPC FEB UI & UNTIDAR',
    },
    {
      category: 'ASISTENSI AKADEMIK',
      value: '5 Modul',
      label: 'Praktikum Diajar',
      detail: 'Word, Excel, Canva, Power BI & WordPress di SAG Lab',
    },
    {
      category: 'KREDENSIAL INDUSTRI',
      value: '8+',
      label: 'Sertifikasi & Prestasi',
      detail: 'Google BI, Google AI, DQLab, Dicoding, IDX & UI',
    },
  ] as Metric[],

  ticker: [
    'IT DEV DIRECTOR SRE TELKOM',
    'IT HELPDESK SYSTEM LARAVEL 13',
    'SISTEM SURAT MENYURAT ONLINE',
    'LARAVEL & DOCKER SPECIALIST',
    '4.500+ WARGA DESA TERLAYANI',
    'JUARA 1 BIZCREATE 2026',
    'SEMIFINALIST BPC FEB UI 2026',
    'SEMIFINALIST BPC FISIPRENEUR UNTIDAR 2026',
    'SOILOAP CIRCULAR ECONOMY',
    'REACT & FULL-STACK ECOSYSTEMS',
    'POWER BI & DATA VISUALIZATION',
    'MASTER TEACHER ROBLOX STUDIO',
    'ASISTEN PRAKTIKUM SAG LAB TELKOM',
    'MACHINE LEARNING RESEARCHER',
    'FULL-STACK ENGINEER & EDUCATOR',
  ],

  caseStudies: [
    {
      id: 'desa-denanyar',
      numberLabel: '01',
      badge: 'PROYEK #01 — GOVTECH PELAYANAN PUBLIK',
      shortCategory: 'GOVTECH WEB APP',
      accentTheme: 'highlight',
      domain: 'denanyar-tangen.desa.id',
      thumbnail: '/images/denanyar-hero.jpg',
      shortDescription: 'Portal pelayanan publik mandiri & surat menyurat online berbasis Laravel untuk 4.500+ warga Desa Denanyar, Sragen.',
      title: 'Platform Digital Desa Denanyar',
      subtitle: 'Modernisasi Birokrasi Pelayanan Publik & Surat Menyurat Online Mandiri Warga',
      role: 'Full Stack Developer (Kontrak)',
      period: 'Juli 2026 - Agustus 2026',
      client: 'Pemerintah Desa Denanyar, Kec. Tangen, Kab. Sragen',
      targetAudience: '4.500+ Warga Desa (1.503 Kepala Keluarga, 19 RT, 4 Kebayanan)',
      problem: 'Sebelumnya, seluruh proses permohonan surat keterangan (Surat Domisili, Surat Usaha, SKTM) mewajibkan warga datang langsung dan mengantre di kantor desa. Berkas fisik rentan tercecer, proses validasi lambat, dan perangkat desa kesulitan menampilkan data demografi kependudukan secara real-time untuk laporan instansi tingkat kabupaten.',
      problemNote: 'Bottleneck: Warga harus izin kerja hanya untuk antre berkas fisik surat di balai desa.',
      whatAdzkaBuilt: [
        'Merancang dan membangun web app mandiri dari nol dengan Laravel, Livewire, dan Tailwind CSS.',
        'Mengembangkan sistem mandiri "Surat Menyurat Online" dengan formulir terstruktur yang langsung masuk ke antrean verifikasi perangkat desa.',
        'Membangun Dynamic Administrator Dashboard untuk visualisasi real-time demografi penduduk, arsip berkas, dan warta kegiatan desa.',
        'Mengonfigurasi environment kontainer Docker Sail dan database MySQL untuk memastikan keandalan deployment.',
      ],
      techStack: ['Laravel', 'Livewire', 'Tailwind CSS', 'Docker Sail', 'MySQL'],
      modulesTitle: 'ARSITEKTUR & FITUR KUNCI SISTEM DENANYAR',
      modulesMeta: 'Sragen, Jawa Tengah',
      modules: [
        {
          label: 'Modul 01: Surat Online',
          badge: 'Warga Mandiri',
          badgeTone: 'white',
          titleColor: 'telkom',
          description: 'Warga mengisi formulir surat (Domisili, Usaha, SKTM) lewat HP tanpa perlu antre fisik di balai desa.',
        },
        {
          label: 'Modul 02: Dashboard Demografi',
          badge: 'Real-Time Data',
          badgeTone: 'highlight',
          titleColor: 'accent-blue',
          description: 'Visualisasi data 4.458 penduduk, 1.503 KK, dan 19 RT untuk kebutuhan pelaporan cepat aparatur desa.',
        },
        {
          label: 'Modul 03: Docker & Admin Super',
          badge: 'Containerized',
          badgeTone: 'white',
          titleColor: 'ink',
          description: 'Pengelolaan hak akses staf desa, publikasi warta komunitas, dan environment Docker Sail yang reliabel.',
        },
      ],
      resultsTitle: 'HASIL & IMPACT NYATA',
      results: [
        'Sistem siap melayani 4.458 warga desa tanpa kendala bottleneck birokrasi manual.',
        'Pangkas waktu tunggu pengurusan surat administrasi dari hari ke menit.',
        'Data kependudukan 1.503 KK dan 19 RT kini terpetakan secara digital dan transparan.',
        'Aparatur desa memiliki panel kendali terpusat yang mudah dipahami staf non-teknis.',
      ],
      ctaLabel: 'Kunjungi Website Resmi',
      ctaUrl: 'https://denanyar-tangen.desa.id/',
      visualAssets: {
        hero: '/images/denanyar-hero.jpg',
        kadesAvatar: '/images/kades-avatar.jpg',
        sragenLogo: '/images/sragen-logo.png',
        screens: [
          '/images/denanyar-mobile-1.jpg',
          '/images/denanyar-mobile-2.jpg',
          '/images/denanyar-mobile-3.jpg',
        ],
      },
    },
    {
      id: 'telugig',
      numberLabel: '02',
      badge: 'PROYEK #02 — STARTUP & BIZ PLAN KAMPUS',
      shortCategory: 'STARTUP & PROTOTYPE',
      awardBadge: '🏆 JUARA 1 BIZCREATE 2026',
      accentTheme: 'telkom',
      domain: 'tel-u-gig.vercel.app',
      thumbnail: '/images/telugig-prototype.jpg',
      shortDescription: 'Juara 1 BizCREATE 2026: marketplace freelance mahasiswa Telkom x UMKM lokal dengan skema 0% komisi & Escrow.',
      title: 'TelUGig — Hyper-Local Campus Freelance',
      subtitle: 'Platform Penghubung Talenta Mahasiswa Telkom University x Digitalisasi UMKM Lokal',
      role: 'Co-Founder & Business/Tech Strategist (Tim Power Ranger Bojongsoang)',
      period: 'Oktober 2026',
      client: 'Ekosistem Mahasiswa Telkom University & UMKM Sekitar Kampus',
      targetAudience: 'Talenta Mahasiswa Aktif & Pemilik Usaha Mikro/Kecil/Menengah',
      problem: 'Mahasiswa bertalenta sering kesulitan mendapatkan jam terbang proyek nyata karena platform freelance global mengenakan potongan fee besar (hingga 20%) serta risiko gagal bayar. Di saat bersamaan, ratusan UMKM di sekitar kampus butuh bantuan desain, digital marketing, dan pembuatan web terjangkau, namun ragu menyewa pihak luar tanpa jaminan kepastian hasil.',
      problemNote: 'Kesenjangan: Mahasiswa butuh jam terbang riil; UMKM butuh harga wajar tanpa risiko uang dibawa kabur.',
      whatAdzkaBuilt: [
        'Merancang arsitektur produk dan model bisnis freelance hiper-lokal berlandaskan survei dan wawancara pasar langsung.',
        'Menerapkan skema "Zero-Fee Policy" bagi mahasiswa: mahasiswa menerima 100% dari bayaran proyek tanpa potongan komisi sama sekali.',
        'Mendesain model pendapatan B2B via 15% Client Success Fee kepada UMKM sebagai biaya jaminan kualitas dan koordinasi proyek.',
        'Mengonsep arsitektur sistem Escrow / Mandatory DP untuk melindungi kedua pihak dari wanprestasi pembayaran.',
        'Membangun web prototype interaktif (tel-u-gig.vercel.app) dengan mode Mahasiswa & Klien, fitur Bursa Aktif, jalur Beginner Lane, serta tampilan Alur Escrow (DP 50% Wajib).',
      ],
      techStack: ['Product Strategy', 'Market Validation', 'Escrow System Design', 'Fintech Model', 'B2B Workflow', 'Web Prototype', 'Vercel'],
      modulesTitle: 'WEB PROTOTYPE INTERAKTIF & FITUR KUNCI',
      modulesMeta: 'Live Preview • tel-u-gig.vercel.app',
      modules: [
        {
          label: 'Fitur 01: Beginner Lane',
          badge: 'Ramah Pemula',
          badgeTone: 'white',
          titleColor: 'accent-blue',
          description: 'Jalur khusus agar mahasiswa dapat mengambil proyek pertama dan membangun portofolio otomatis tanpa bersaing langsung melawan freelancer senior.',
        },
        {
          label: 'Fitur 02: Bursa Proyek Aktif',
          badge: 'Dual Mode',
          badgeTone: 'highlight',
          titleColor: 'telkom',
          description: 'Navigasi peran Mahasiswa & Klien dengan kartu brief proyek aktif (tag keahlian, estimasi waktu, & jumlah pelamar) serta aksi Posting Proyek Klien.',
        },
        {
          label: 'Fitur 03: Alur Escrow',
          badge: 'DP 50% Wajib',
          badgeTone: 'mint',
          titleColor: 'ink',
          description: 'Panel anggaran terproteksi dan toggle Alur Escrow untuk mensimulasikan kewajiban DP 50% guna mengamankan pembayaran bagi kedua belah pihak.',
        },
      ],
      ctaLabel: 'Buka Prototype TelUGig',
      ctaUrl: 'https://tel-u-gig.vercel.app/',
      businessModel: {
        studentFee: '0% Komisi (Mahasiswa terima 100% utuh)',
        clientFee: '15% Client Success Fee (Dibayar UMKM)',
        security: 'Escrow / Mandatory DP (Proteksi dana dua arah)',
        targetMarket: 'Mahasiswa Telkom University x UMKM Bandung Raya',
      },
      resultsTitle: 'HASIL & PENGAKUAN RESMI',
      results: [
        'Meraih Juara 1 Business Plan Competition BizCREATE 2026 (FKS Telkom University).',
        'Validasi model bisnis yang berkelanjutan dan adil bagi ekosistem talenta muda.',
        'Rancangan finansial dan alur escrow diakui dewan juri sebagai solusi konkret nyata.',
        'Menyajikan web prototype aktif di tel-u-gig.vercel.app yang mendemonstrasikan alur mahasiswa pemula dan proteksi anggaran UMKM.',
      ],
      visualAssets: {
        hero: '/images/telugig-prototype.jpg',
        victoryPhoto: '/images/telugig-juara-1.jpg',
        pitchPhoto: '/images/telugig-pitch.jpg',
        logo: '/images/bizcreate-logo.jpg',
      },
    },
    {
      id: 'it-helpdesk-system',
      numberLabel: '03',
      badge: 'PROYEK #03 — TUGAS AKHIR PENGEMBANGAN APLIKASI WEBSITE',
      shortCategory: 'FULL-STACK LARAVEL 13',
      accentTheme: 'accent-blue',
      domain: 'helpdesk-it-gacor.vercel.app',
      thumbnail: '/images/it-helpdesk-hero.jpg',
      shortDescription: 'Portal helpdesk Laravel 13 & Sanctum REST API dengan nomor tiket otomatis, Knowledge Base mandiri, dan inventaris aset PC.',
      title: 'IT Helpdesk System — Tugas Akhir Pengembangan Aplikasi Website',
      subtitle: 'Portal Pelaporan Kendala IT Terpusat, Knowledge Base Mandiri, Inventaris Aset PC & RESTful API',
      role: 'Full-Stack Web Developer (Laravel 13 & Sanctum API)',
      period: 'Desember 2026',
      client: 'Tugas Akhir Mata Kuliah Pengembangan Aplikasi Website (Telkom University)',
      targetAudience: 'Karyawan / Pengguna Internal, Teknisi IT, & Administrator Sistem',
      problem: 'Pelaporan kendala IT di lingkungan organisasi kerap tersebar tanpa nomor tiket standar, panduan solusi mandiri, maupun keterkaitan dengan kode perangkat PC yang bermasalah. Pengguna membutuhkan portal satu pintu untuk mencari solusi cepat sebelum melapor, sementara admin memerlukan panel manajemen data dan API yang terstruktur.',
      problemNote: 'Tujuan: Satu portal terpadu untuk pelaporan tiket, panduan mandiri, inventaris aset, & RESTful API.',
      whatAdzkaBuilt: [
        'Membangun form pengajuan tiket kendala IT berbasis Laravel 13 dengan nomor tiket otomatis (TKT-YYYYMM-XXXX), pilihan prioritas, serta auto-fill parameter kategori (?kategori=) dan aset (?aset=).',
        'Mengembangkan modul Knowledge Base mandiri (/knowledge-base) lengkap dengan pencarian judul (search), filter kategori, panduan langkah perbaikan, dan tombol eskalasi pembuatan tiket.',
        'Membuat direktori Teknisi IT beserta status ketersediaan (Tersedia, Sibuk, Libur) serta tabel Inventaris Aset PC per departemen (Baik, Perlu Servis, Rusak) dengan fitur lapor cepat per perangkat.',
        'Mengimplementasikan autentikasi berbasis role (auth & role:admin), pembatasan percobaan login (throttle:20,1), 4 modul CRUD Admin (/admin/kategori, /artikel, /teknisi, /aset), dan RESTful API Laravel Sanctum (/api/kategori, /api/knowledge-base, /api/user).',
      ],
      techStack: ['Laravel 13', 'PHP', 'Blade & Tailwind CSS', 'Laravel Sanctum', 'RESTful API', 'SQL Database', 'Vercel'],
      modulesTitle: 'ARSITEKTUR & MODUL TERIMPLEMENTASI',
      modulesMeta: 'Laravel 13 • Sanctum API',
      modules: [
        {
          label: 'Modul 01: Tiket & Knowledge Base',
          badge: 'TKT-YYYYMM',
          badgeTone: 'white',
          titleColor: 'accent-blue',
          description: 'Pelaporan masalah dengan ID tiket otomatis, auto-fill ?kategori= & ?aset=, serta artikel panduan langkah demi langkah dengan pencarian & filter.',
        },
        {
          label: 'Modul 02: Teknisi & Aset PC',
          badge: 'Per Departemen',
          badgeTone: 'highlight',
          titleColor: 'telkom',
          description: 'Status ketersediaan teknisi (Tersedia/Sibuk/Libur) dan inventaris PC per departemen (Baik, Perlu Servis, Rusak) dengan tombol Laporkan cepat.',
        },
        {
          label: 'Modul 03: Admin CRUD & REST API',
          badge: 'Sanctum Auth',
          badgeTone: 'mint',
          titleColor: 'ink',
          description: 'Panel /admin/* (Kategori, Artikel KB, Teknisi, Aset PC) terproteksi role:admin serta endpoint JSON /api/kategori, /api/knowledge-base, & /api/user.',
        },
      ],
      resultsTitle: 'RINGKASAN KAPABILITAS SISTEM',
      results: [
        'Pengajuan tiket terstandar dengan kode unik otomatis TKT-YYYYMM-XXXX dan keterkaitan langsung ke inventaris PC.',
        'Tautan lintas modul aktif: pembuatan tiket bisa langsung membawa konteks kategori maupun kode aset dari halaman terkait.',
        'Akses pengguna dan admin dipisahkan lewat middleware role:admin, rate limiter login, serta autentikasi Laravel Sanctum.',
        'Tersedia endpoint RESTful API JSON untuk kategori dan Knowledge Base serta sudah live ter-deploy di Vercel.',
      ],
      ctaLabel: 'Buka Aplikasi IT Helpdesk Live',
      ctaUrl: 'https://helpdesk-it-gacor.vercel.app/',
      visualAssets: {
        hero: '/images/it-helpdesk-hero.jpg',
      },
    },
    {
      id: 'soiloap',
      numberLabel: '04',
      badge: 'PROYEK #04 — ECO-CIRCULAR BUSINESS & PROTOTYPE',
      shortCategory: 'ECO-CIRCULAR BIZ PLAN',
      awardBadge: '🏅 SEMIFINALIST BPC UNTIDAR 2026',
      accentTheme: 'mint',
      domain: 'soil-oap.vercel.app',
      thumbnail: '/images/soiloap-prototype.jpg',
      shortDescription: 'Semifinalis Nasional BPC Fisipreneur UNTIDAR 2026: konversi minyak jelantah UMKM menjadi sabun cuci piring sirkular SNI.',
      title: 'SoilOAP — Sabun Cuci Piring & Dapur Sirkular',
      subtitle: 'Ekonomi Sirkular Konversi Minyak Jelantah Melalui Skema Kemitraan Inklusif dengan UMKM Kuliner',
      role: 'Ketua Tim & Business/Product Strategist (Telkom University)',
      period: 'November 2026',
      client: 'National Business Plan Competition Fisipreneur 2026 — Universitas Tidar (UNTIDAR)',
      targetAudience: 'UMKM Kuliner (Bojongsoang, Dayeuhkolot, Baleendah) & Rumah Tangga',
      problem: 'Observasi lapangan pada 30 UMKM kuliner di sepanjang kawasan Bojongsoang & Dayeuhkolot menunjukkan tiap warung menghasilkan rata-rata 8–15 liter minyak jelantah per bulan, namun kerap dibuang ke drainase atau bergantung pada pengepul informal yang harganya fluktuatif. Di saat bersamaan, warung makan dan rumah tangga harus mengeluarkan biaya rutin Rp13.000–Rp20.000 per 500 mL untuk sabun cuci piring komersial.',
      problemNote: 'Celah Pasar: Menjembatani limbah jelantah UMKM menuju kebutuhan sabun dapur higienis & ekonomis.',
      whatAdzkaBuilt: [
        'Memimpin tim Telkom University menyusun proposal bisnis ekonomi sirkular hingga lolos tahap Semifinal Nasional Business Plan Competition Fisipreneur 2026 (UNTIDAR).',
        'Merancang skema kemitraan hulu inklusif: pembelian tunai jelantah Rp4.500/liter disertai penjemputan terjadwal gratis, peminjaman jeriken bersih 20L, pencatatan transaksi digital, dan bonus 1 botol sabun tiap 15 liter setoran.',
        'Menetapkan alur pemurnian 8 tahap (mesh 100, adsorpsi arang aktif 3%, saponifikasi KOH) guna menghasilkan sabun cair standar SNI (pH 8,5–9,5) beraroma ekstrak jeruk nipis dengan rendemen 1 L jelantah → 4 L sabun (8 botol 500 mL).',
        'Membangun web prototype aktif (soil-oap.vercel.app) yang memvisualisasikan masalah limbah, proses pemurnian, perbandingan produk, skema kemitraan UMKM, dampak lingkungan, serta pemesanan WhatsApp.',
      ],
      techStack: ['Circular Economy', 'Unit Economics', 'Business Model Canvas', 'UMKM Supply Chain', 'Web Prototype', 'Vercel'],
      modulesTitle: 'WEB SHOWCASE INTERAKTIF & PILAR SIRKULAR',
      modulesMeta: 'Live Deployment • soil-oap.vercel.app',
      modules: [
        {
          label: 'Pilar 01: Kemitraan Hulu UMKM',
          badge: 'Rp4.500/L Cash',
          badgeTone: 'white',
          titleColor: 'accent-blue',
          description: 'Pembelian minyak jelantah UMKM kuliner Bojongsoang–Dayeuhkolot disertai jemput gratis mingguan, pinjaman jeriken 20L, & bonus 1 botol tiap 15L setoran.',
        },
        {
          label: 'Pilar 02: Pemurnian 8 Tahap',
          badge: 'pH 8,5–9,5',
          badgeTone: 'highlight',
          titleColor: 'telkom',
          description: 'Saringan mesh 100, adsorpsi arang aktif 3% penghilang bau tengik, & saponifikasi KOH menghasilkan sabun aroma jeruk nipis (1 L → 8 botol 500 mL).',
        },
        {
          label: 'Pilar 03: Unit Economics & Varian',
          badge: 'BEP 437 Unit',
          badgeTone: 'mint',
          titleColor: 'ink',
          description: '4 SKU (Reguler Rp10rb, Paket 3 Rp27rb, Jeriken 5L Rp80rb, Refill Rp8rb), HPP Rp5.500, laba bersih Thn 1 Rp35,35 jt & ROI CAPEX 5,1 bulan.',
        },
      ],
      circularModel: {
        buybackPrice: 'Rp4.500/L Cash (Jemput gratis & bonus 1 botol/15 L)',
        conversionRatio: '1 L Jelantah → 8 Botol 500 mL (pH 8,5–9,5 SNI)',
        retailPrice: 'Rp8.000 – Rp10.000 / 500 mL (Hemat hingga 30%)',
        breakEven: 'BEP 437 unit/bln · Payback CAPEX 5,1 bulan',
      },
      resultsTitle: 'CAPAIAN KOMPETISI & DAMPAK PROYEKSI',
      results: [
        'Lolos sebagai Semifinalist National Business Plan Competition Fisipreneur 2026 — Universitas Tidar (UNTIDAR).',
        'Proyeksi Tahun 1 menargetkan 25 mitra UMKM dan mengalihkan minimal 1.800 liter minyak jelantah per tahun dari drainase.',
        'Struktur biaya ramping: HPP Rp5.500/500 mL, harga rata-rata tertimbang Rp9.000 (margin kotor 38,9%), dan laba bersih Tahun 1 Rp35,35 juta.',
        'Menghadirkan web showcase interaktif di soil-oap.vercel.app untuk edukasi proses kimia dan akuisisi mitra UMKM kuliner.',
      ],
      ctaLabel: 'Buka Website SoilOAP Live',
      ctaUrl: 'https://soil-oap.vercel.app/',
      visualAssets: {
        hero: '/images/soiloap-prototype.jpg',
      },
    },
  ] as CaseStudy[],

  experience: [
    {
      period: 'November 2026 - Sekarang',
      title: 'IT Dev Director',
      organization: 'Society of Renewable Energy (SRE) Telkom University',
      category: 'Kepemimpinan & Engineering',
      badgeColor: '#7BE0B3',
      highlights: [
        'Memimpin divisi IT Development dalam merancang arsitektur, mengembangkan, dan memelihara ekosistem digital end-to-end organisasi.',
        'Mensupervisi langsung Project Managers (PIC) dan staf developer, mengawal eksekusi sprint, standar teknis, arsitektur sistem, dan alur kerja deployment di berbagai platform web.',
        'Mengarahkan 4 platform digital kunci: SRE Official Company Profile (Laravel 11, Tailwind CSS, MySQL, Docker Sail), REACT 2026 Competition Platform (React 18, PHP REST API, MySQL 8, Docker, GitHub Actions CI/CD), Learnergy LMS (React 18, PHP REST API, MariaDB), serta SRE Event RSVP & Gateway QRIS (React 19, Supabase PostgreSQL, Vercel).',
      ],
      media: {
        image: '/images/sre-discussion.jpg',
        caption: 'Sesi Diskusi Strategis bersama Jajaran Direktur SRE Telkom University',
      },
      initiatives: [
        {
          title: 'SRE Official Company Profile',
          url: 'https://sretelu.com',
          tech: 'Laravel 11 • Tailwind CSS • MySQL • Docker Sail',
          desc: 'Portal utama organisasi dengan CMS dinamis departemen, program kerja, statistik anggota, dan publikasi karya.',
        },
        {
          title: 'REACT 2026 Competition Platform',
          url: 'https://comp.sretelu.com',
          tech: 'React 18 • PHP REST API • MySQL 8 • Docker • GitHub Actions CI/CD',
          desc: 'Sistem manajemen kompetisi nasional: registrasi tim, pengumpulan multi-kategori, broadcast, dan alur kerja multi-peran.',
        },
        {
          title: 'Learnergy E-Learning Platform',
          url: 'https://learn.sretelu.com',
          tech: 'React 18 • PHP REST API • MySQL/MariaDB',
          desc: 'Learning Management System internal dengan modul pembelajaran terstruktur, kuis interaktif, event, dan analitik pengguna.',
        },
        {
          title: 'SRE Event RSVP & Digital Gateway',
          url: 'https://sre-rsvp.vercel.app',
          tech: 'React 19 • Supabase (PostgreSQL) • Vercel',
          desc: 'Sistem registrasi event, katering, dan validasi pembayaran QRIS terintegrasi.',
        },
      ],
    },
    {
      period: 'November 2026 - Sekarang',
      title: 'Research Assistant (Research Division)',
      organization: 'SAG Laboratory, Telkom University',
      category: 'Akademik & Riset',
      highlights: [
        'Melakukan riset dan analisis data terapan untuk mendukung proyek laboratorium dan studi teknologi informasi terkini.',
        'Berkolaborasi erat bersama tim peneliti laboratorium dalam merumuskan solusi komputasional dan mendokumentasikan temuan teknis.',
      ],
      badgeColor: '#3A5BFF',
      media: {
        image: '/images/sag-research-assistant.jpg',
        caption: 'Tim Research Assistant (Research Division) — SAG Laboratory Telkom University',
        objectPosition: '50% 60%',
      },
    },
    {
      period: '26 November 2026',
      title: 'Master of Ceremonies — Pengabdian Masyarakat 2026',
      organization: 'SAG Laboratory (Research Division), Telkom University · SMK Telkom Bandung',
      category: 'Pengabdian Masyarakat',
      highlights: [
        'Memandu kegiatan Pengabdian Masyarakat yang dinaungi Research Division SAG Laboratory Telkom University bertema "Think, Analyze, Transform: From Understanding Problems to Creating Solutions" bagi pengurus OSIS dan MPK SMK Telkom Bandung.',
        'Mengatur dinamika ruang kelas dari sesi pembukaan dan ice-breaking interaktif hingga pendampingan peserta saat mengerjakan studi kasus permasalahan organisasi.',
        'Mendukung penyampaian materi inti pengenalan Business Process Modeling (BPMN), analisis akar masalah (5 Whys), dan optimasi alur kerja AS-IS ke TO-BE.',
      ],
      badgeColor: '#FFD23F',
      mediaGallery: [
        {
          image: '/images/sag-abdimas-mc.jpg',
          caption: 'Sesi Pembukaan & Pemanduan Acara di SMK Telkom Bandung',
          objectPosition: '50% 71%',
        },
        {
          image: '/images/sag-abdimas-doc.jpg',
          caption: 'Dokumentasi Bersama Pengurus OSIS/MPK & Tim SAG Laboratory',
          objectPosition: '50% 53%',
        },
      ],
    },
    {
      period: 'September 2026 - Sekarang',
      title: 'Practicum Assistant (Pengantar Sistem Informasi)',
      organization: 'SAG Laboratory, Telkom University',
      category: 'Pengajaran',
      highlights: [
        'Mengajar dan memandu mahasiswa melalui 5 modul praktikum komprehensif: Microsoft Word, Microsoft Excel, Canva, Power BI, dan WordPress.',
        'Memberikan asistensi teknis pemecahan masalah secara langsung, evaluasi performa belajar, dan penilaian tugas praktikum mahasiswa.',
      ],
      badgeColor: '#FFD23F',
      media: {
        image: '/images/sag-practicum-assistant.jpg',
        caption: 'Tim Asisten Praktikum Pengantar Sistem Informasi — SAG Laboratory Telkom University',
      },
    },
    {
      period: 'November 2026 - Sekarang',
      title: 'Active Member — Himpunan Mahasiswa Sistem Informasi (HMSI)',
      organization: 'HMSI Telkom University',
      category: 'Organisasi Mahasiswa',
      highlights: [
        'Resmi dilantik sebagai Anggota Aktif Himpunan Mahasiswa Sistem Informasi (HMSI) Telkom University setelah menyelesaikan rangkaian program kaderisasi dan regenerasi organisasi.',
        'Menuntaskan pembekalan terstruktur mengenai tata kelola organisasi mahasiswa, kerja sama tim, kepemimpinan dasar, dan budaya akademik Sistem Informasi.',
        'Berpartisipasi aktif dalam inisiatif himpunan, diskusi berbagi pengetahuan, lokakarya jurusan, serta kolaborasi lintas angkatan.',
      ],
      badgeColor: '#3A5BFF',
      media: {
        image: '/images/hmsi-member.jpg',
        caption: 'Pelantikan Resmi Anggota Himpunan Mahasiswa Sistem Informasi (HMSI) Telkom University',
        objectPosition: '50% 42%',
      },
    },
    {
      period: 'Agustus 2026 - Oktober 2026',
      title: 'Roblox Studio Master Teacher & Mentor',
      organization: 'Ruangguru',
      category: 'Pengajaran',
      highlights: [
        'Mengajar dasar pemrograman, logika komputasi, scripting bahasa Lua, dan pengembangan lingkungan game 3D untuk peserta Roblox Scholarship Program.',
        'Merancang aktivitas pembelajaran interaktif berbasis proyek guna menumbuhkan kemampuan computational thinking sejak dini.',
      ],
      badgeColor: '#FFD23F',
      media: {
        image: '/images/ruangguru-roblox-mentor.jpg',
        caption: 'Sesi Mentoring & Panduan LMS Roblox Studio — Ruangguru x Roblox Scholarship Program',
        objectPosition: '50% 60%',
      },
    },
    {
      period: 'Juli 2026 - Oktober 2026',
      title: 'IT Teacher',
      organization: 'Sekolah Hamidah Sampurna',
      category: 'Pengajaran',
      highlights: [
        'Menyusun dan menyampaikan kurikulum Teknologi Informasi aplikatif untuk siswa kelas 4 (SD), 7, 8, dan 9 (SMP).',
        'Mengintegrasikan platform edukasi interaktif Code.org dan modul robotika untuk melatih pemecahan masalah komputasional siswa.',
      ],
      badgeColor: '#FFD23F',
      media: {
        image: '/images/hamidah-it-teacher.jpg',
        caption: 'Kegiatan Mengajar IT di Kelas — Sekolah Hamidah Sampurna',
        objectPosition: '50% 82%',
      },
    },
    {
      period: 'Juli 2026 - November 2026',
      title: 'Web Maintenance Specialist',
      organization: 'Hamidah Group',
      category: 'Engineering',
      highlights: [
        'Memantau operasi harian, performa server, dan protokol keamanan di seluruh platform web perusahaan.',
        'Memastikan stabilitas dan uptime server konsisten tanpa downtime kritis sepanjang masa jabatan.',
      ],
      badgeColor: '#B3202A',
      media: {
        image: '/images/hamidah-handover.jpg',
        caption: 'Serah Terima Resmi Sistem Web — Hamidah Group',
        objectPosition: '50% 30%',
      },
    },
    {
      period: 'Juli 2026 - Oktober 2026',
      title: 'Research Assistant (Machine Learning)',
      organization: 'PUI-PT AICOMS, Telkom University',
      category: 'Akademik & Riset',
      highlights: [
        'Berkontribusi dalam proyek riset akademik berfokus pada algoritma Machine Learning dan integrasi teknologi pada Pusat Unggulan Iptek Telkom University.',
      ],
      badgeColor: '#3A5BFF',
      media: {
        image: '/images/aicoms-internship.jpg',
        caption: 'Pengembangan Aplikasi & Riset Laboratorium — PUI-PT AICOMS Telkom University',
        objectPosition: '50% 22%',
      },
    },
    {
      period: 'Juli 2026 - Agustus 2026',
      title: 'Full Stack Developer (Contract)',
      organization: 'Pemerintah Desa Denanyar',
      category: 'Engineering',
      highlights: [
        'Membangun platform pelayanan publik terpadu melayani 4.500+ warga dengan Laravel, Livewire, Docker Sail, Tailwind CSS, dan MySQL.',
        'Mengembangkan sistem mandiri Surat Menyurat Online dan dashboard visualisasi demografi real-time.',
      ],
      badgeColor: '#B3202A',
      media: {
        image: '/images/denanyar-hero.jpg',
        caption: 'Portal Layanan Publik Resmi Desa Denanyar — denanyar-tangen.desa.id',
        objectPosition: '0% 50%',
      },
    },
    {
      period: 'Januari 2023 - Juni 2023',
      title: 'Social Media Team & Barista',
      organization: 'Rudy Project Indonesia',
      category: 'Operasional',
      highlights: [
        'Mengelola strategi konten media sosial untuk mendongkrak brand engagement dan menganalisis metrik performa digital.',
        'Menjalankan operasional gerai harian serta melayani interaksi langsung pelanggan sebagai barista.',
      ],
      badgeColor: '#0A0A0A',
      media: {
        image: '/images/rudy-web-dev.jpg',
        caption: 'Pengembangan Web & Konten Produk Digital — Rudy Project Indonesia',
        objectPosition: '50% 32%',
      },
    },
  ] as ExperienceItem[],

  teachingAndResearch: [
    {
      category: 'LABORATORIUM & RISET',
      title: 'Asisten Riset & Praktikum (5 Modul)',
      institution: 'SAG Laboratory — Telkom University',
      period: 'Sep 2026 - Sekarang (Aktif)',
      description: 'Aktif membimbing mahasiswa S1 Sistem Informasi di 5 modul praktikum inti (Word, Excel, Canva, Power BI, WordPress) serta menjalankan riset terapan di Research Division SAG Lab. Berfokus pada logika praktis dan pemecahan masalah komputasional.',
      stats: 'Research Division & 5 Modul Praktikum Lab',
      tags: ['Research Division', 'Power BI', 'Excel', 'WordPress', 'Mentoring Mahasiswa'],
    },
    {
      category: 'MENTORING & GAME DEV',
      title: 'Master Teacher Roblox Studio & Lua Scripting',
      institution: 'Ruangguru (Roblox Scholarship Program)',
      period: 'Agt 2026 - Okt 2026 (Selesai)',
      description: 'Mengampu beasiswa resmi untuk talenta muda. Mentransformasi antusiasme bermain game menjadi pemahaman arsitektur software: variabel, loop, event-driven programming, dan spatial 3D reasoning dengan bahasa Lua.',
      stats: 'Sertifikasi Resmi Ruangguru & Roblox',
      tags: ['Lua Scripting', 'Game Development 3D', 'STEM Education', 'Algoritma'],
    },
    {
      category: 'EDUKASI & KURIKULUM',
      title: 'Kurikulum IT Lintas Jenjang (SD & SMP)',
      institution: 'Sekolah Hamidah Sampurna',
      period: 'Jul 2026 - Okt 2026 (Selesai)',
      description: 'Merancang kurikulum teknologi yang berjenjang: dari computational thinking dasar kelas 4 SD menggunakan Code.org hingga logika robotika dan internet sehat untuk kelas 7, 8, dan 9 SMP.',
      stats: '4 Jenjang Kelas (Kelas 4, 7, 8, dan 9)',
      tags: ['Code.org', 'Robotika', 'Digital Literacy', 'Desain Kurikulum'],
    },
    {
      category: 'RISET TERAPAN',
      title: 'Riset Machine Learning Terapan',
      institution: 'PUI-PT AICOMS (Pusat Unggulan Iptek Telkom University)',
      period: 'Jul 2026 - Okt 2026 (Selesai)',
      description: 'Meneliti implementasi algoritma Machine Learning terapan bersama tim periset Center of Excellence, menghubungkan pemodelan data teoritis dengan kebutuhan analitik sistem nyata.',
      stats: 'Riset Akademik & Center of Excellence',
      tags: ['Machine Learning', 'Python', 'Algoritma Data', 'Data Science'],
    },
  ] as TeachingItem[],

  skills: [
    {
      category: 'Web Engineering (Full-Stack)',
      description: 'Membangun aplikasi web tangguh yang cepat dan siap pakai bagi pengguna awam.',
      skills: ['Laravel', 'Livewire', 'Tailwind CSS', 'PHP (OOP)', 'MySQL', 'RESTful APIs', 'WordPress', 'HTML5 / Modern CSS', 'JavaScript'],
    },
    {
      category: 'Data & Business Intelligence',
      description: 'Mengekstrak data mentah menjadi dasbor keputusan yang bisa dipahami manajemen non-teknis.',
      skills: ['Power BI', 'Google Data Studio / Looker Studio', 'Machine Learning', 'Credit Risk Analysis', 'Data Modeling', 'Data Visualization', 'Python', 'R', 'SQL'],
    },
    {
      category: 'Tools & Infrastruktur',
      description: 'Alat kerja untuk reproduksibilitas kode, isolasi sistem, dan visual branding.',
      skills: ['Docker', 'Docker Sail', 'Git & GitHub', 'Roblox Studio (Lua)', 'Linux Environment', 'Canva'],
    },
    {
      category: 'Pedagogi & Edukasi Teknis',
      description: 'Kemampuan langka menerjemahkan kode menjadi materi pembelajaran yang jelas.',
      skills: ['Asistensi Praktikum Lab', 'Penyusunan Kurikulum IT', 'Pengajaran Algoritma Pemula', 'Mentoring Interaktif', 'Bilingual IT (ID/EN)'],
    },
  ] as SkillCategory[],

  certifications: [
    {
      title: 'Google Business Intelligence Professional Certificate',
      issuer: 'Google / Coursera',
      date: '7 Juli 2026',
      credentialId: 'WIMOACQ4TTV9',
      category: 'Data & BI',
      verifyNote: 'Kompetensi: Data modeling, BI metrics, dashboard design & SQL (4 Kursus Spesialisasi)',
      image: '/images/cert-google-bi.jpg',
      verifyUrl: 'https://coursera.org/verify/professional-cert/WIMOACQ4TTV9',
    },
    {
      title: 'Google AI Professional Certificate & AI for Data Analysis',
      issuer: 'Google / Coursera',
      date: '2 Juni 2026',
      credentialId: 'UYWCE1EUPW1I',
      category: 'Cloud & AI',
      verifyNote: 'Kompetensi: AI workflow, machine learning fundamentals, prompt engineering & vibe coding (7 Kursus)',
      image: '/images/cert-google-ai.jpg',
      verifyUrl: 'https://coursera.org/verify/professional-cert/UYWCE1EUPW1I',
    },
    {
      title: 'Data Science in Finance: Credit Risk Analysis',
      issuer: 'DQLab',
      date: '19 Juli 2026',
      credentialId: '#DQLABMLFCRFTAGEC',
      category: 'Data & BI',
      verifyNote: 'Kompetensi: Pemodelan risiko kredit finansial berbasis data analitik',
      image: '/images/cert-dqlab-finance.jpg',
    },
    {
      title: 'R Fundamental for Data Science',
      issuer: 'DQLab',
      date: '19 Juli 2026',
      credentialId: '#DQLABINTR1ENLRKH',
      category: 'Data & BI',
      verifyNote: 'Kompetensi: Manipulasi dataframe, visualisasi dan statistik dasar R',
      image: '/images/cert-dqlab-r.jpg',
    },
    {
      title: 'Master Teacher of Roblox Education, Safety, and Civility',
      issuer: 'Ruangguru x Roblox',
      date: 'September 2026',
      credentialId: 'CERT-7UVDG7CE',
      category: 'Edukasi',
      verifyNote: 'Kompetensi: Pedagogi komputasional, Lua scripting, dan keamanan digital anak',
      image: '/images/cert-roblox.jpg',
    },
    {
      title: 'Spec-Driven Development dengan Kiro',
      issuer: 'Dicoding Indonesia',
      date: '12 September 2026',
      credentialId: 'MRZMVQ5E3ZYQ',
      category: 'Coding',
      verifyNote: 'Kompetensi: Spec-Driven Development, unit test architecture, dan AI code workflow',
      image: '/images/cert-dicoding-kiro.jpg',
      verifyUrl: 'https://www.dicoding.com/certificates/MRZMVQ5E3ZYQ',
    },
    {
      title: 'Sekolah Pasar Modal (SPM)',
      issuer: 'PT Bursa Efek Indonesia (IDX) / KSEI',
      date: '18 September 2026',
      category: 'Data & BI',
      verifyNote: 'Kompetensi: Analisis instrumen pasar modal, mekanisme bursa efek & literasi keuangan formal',
      image: '/images/cert-idx-spm.jpg',
    },
    {
      title: 'Semifinalist — Business Plan Competition (The 21st Management E[x]posed)',
      issuer: 'MSS FEB UI (Universitas Indonesia)',
      date: '2026',
      category: 'Kompetisi',
      verifyNote: 'Capaian: Semifinalis kompetisi rencana bisnis tingkat nasional oleh Management Student Society FEB UI',
      image: '/images/cert-bpc-ui.jpg',
    },
  ] as CertificationItem[],

  servicesRateCard: [
    {
      id: 'paket-desa-instansi',
      name: 'Website Layanan Publik / Instansi Desa',
      tagline: 'Portal resmi, sistem surat online mandiri warga, dan dashboard data kependudukan.',
      targetClient: 'Pemerintah Desa, Kelurahan, Kecamatan, atau Instansi Publik Komunitas',
      priceNote: 'Rp 5.500.000 – Rp 12.000.000',
      durationNote: '3 – 5 minggu pengerjaan',
      isPopular: true,
      scopeItems: [
        'Desain antarmuka responsif custom (cepat dibuka di HP warga & hemat kuota)',
        'Sistem Surat Menyurat Online mandiri warga (Surat Domisili, Usaha, SKTM, dll.)',
        'Dashboard Admin: visualisasi data demografi real-time & arsip surat terpusat',
        'Modul warta desa resmi, profil perangkat, dan etalase program BUMDes',
        'Setup kontainerisasi Docker / deployment server cloud instansi',
        'Garansi teknis 30 hari pasca-serah terima + sesi pelatihan operator balai desa',
      ],
    },
    {
      id: 'paket-dashboard-bi',
      name: 'Dashboard Business Intelligence & Data Viz',
      tagline: 'Ubah spreadsheet berantakan menjadi panel kendali keputusan bisnis yang jernih.',
      targetClient: 'UMKM, Startups, Unit Usaha Kampus, atau Lembaga Riset',
      priceNote: 'Rp 3.500.000 – Rp 7.500.000',
      durationNote: '2 – 3 minggu pengerjaan',
      isPopular: false,
      scopeItems: [
        'Audit & pembersihan sumber data mentah (Excel, CSV, database MySQL/Postgres)',
        'Pemodelan data terstruktur & perumusan indikator KPI bisnis utama',
        'Desain interaktif Power BI atau Google Looker Studio dengan visualisasi tajam',
        'Penyusunan kamus data dan panduan interpretasi bagi tim non-teknis',
        'Konfigurasi refresh data berkala & 2 kali sesi penyesuaian/revisi metrik',
      ],
    },
    {
      id: 'paket-workshop-mentoring',
      name: 'Pelatihan IT, Coding & Literasi STEM',
      tagline: 'Workshop praktis ramah pemula untuk sekolah, organisasi mahasiswa, atau komunitas.',
      targetClient: 'Sekolah (SD-SMP-SMA), Laboratorium Kampus, atau Komunitas Talenta Muda',
      priceNote: 'Rp 750.000 – Rp 1.500.000 / sesi',
      durationNote: 'Fleksibel (1 sesi 3 jam hingga program mingguan)',
      isPopular: false,
      scopeItems: [
        'Pilihan topik: Dasar Web (HTML/CSS/Laravel), Power BI Praktis, atau Roblox 3D Lua',
        'Materi dan modul praktik hands-on (langsung hasilkan karya nyata)',
        'Gaya mengajar komunikatif, terstruktur, dan tidak menakutkan bagi pemula',
        'Konsultasi proyek mini dan umpan balik kode per peserta',
        'Kapasitas hingga 30 peserta per kelas, tersedia moda Daring atau Luring',
      ],
    },
  ] as ServicePackage[],

  // Set to true to show testimonials; set to false if real testimonials are not yet collected
  // As requested: "Jika tidak ada data, sembunyikan seksi lewat satu flag di config"
  testimonialsConfig: {
    showTestimonials: false, // Ubah ke true jika data kutipan asli sudah diisi
    items: [
      {
        id: 'testi-1',
        placeholderTag: '[ISI: KUTIPAN ASLI DARI KEPALA DESA DENANYAR]',
        quote: '[ISI: "Sistem surat menyurat online yang dibangun Adzka memangkas waktu tunggu warga kami dan memudahkan aparatur desa memantau administrasi secara tertib."]',
        author: '[ISI: Nama Kepala Desa / Perangkat Desa]',
        role: '[ISI: Kepala Desa Denanyar]',
        organization: 'Pemerintah Desa Denanyar, Kec. Tangen, Kab. Sragen',
      },
      {
        id: 'testi-2',
        placeholderTag: '[ISI: KUTIPAN ASLI DARI KOORDINATOR SAG LAB]',
        quote: '[ISI: "Adzka memiliki dedikasi tinggi dalam membimbing 5 modul praktikum; penjelasannya runtut dan mahasiswa sangat terbantu."]',
        author: '[ISI: Nama Dosen Pembina / Koordinator Lab]',
        role: '[ISI: Koordinator Praktikum]',
        organization: 'SAG Laboratory, Telkom University',
      },
      {
        id: 'testi-3',
        placeholderTag: '[ISI: KUTIPAN ASLI DARI RUANGGURU / SEKOLAH HAMIDAH]',
        quote: '[ISI: "Pendekatan Adzka dalam mengajarkan logika komputasi dan scripting game membuat siswa sangat antusias dan cepat menguasai konsep dasar."]',
        author: '[ISI: Nama Rekan Pengajar / Koordinator Program]',
        role: '[ISI: Koordinator Program STEM]',
        organization: 'Ruangguru / Sekolah Hamidah',
      },
    ] as TestimonialItem[],
  },

  education: [
    {
      institution: 'Telkom University',
      degree: 'S1 Sistem Informasi (Bachelor of Science in Information Systems)',
      period: '2025 - Sekarang',
      status: 'Mahasiswa Aktif',
      note: 'Fokus pada Rekayasa Perangkat Lunak, Tata Kelola Sistem, dan Business Intelligence. Aktif sebagai Research Assistant dan Practicum Assistant di SAG Laboratory.',
    },
    {
      institution: 'Pondok Tahfidz Sulaimaniyah',
      degree: 'Pendidikan Menengah / Program Menghafal Al-Qur\'an',
      period: 'Lulus 2019',
      status: 'Hafidz 30 Juz',
      note: 'Membentuk kedisiplinan tinggi, ketahanan mental, dan integritas kerja. Menempuh kurikulum pendidikan berbasis bahasa Turki.',
    },
  ],
};
