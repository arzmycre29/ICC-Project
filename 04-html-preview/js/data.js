/* ==========================================================================
   ITB Cyber Clinic — Mock Data (Synced with RD v261122 & 6 Roles)
   ========================================================================== */

window.ICC_DATA = {
  roles: {
    guest: {
      id: 'guest',
      label: 'Guest (Umum)',
      shortLabel: 'Guest',
      badgeClass: '',
      loggedIn: false,
      user: null
    },
    umkm: {
      id: 'umkm',
      label: 'UMKM / Registered User',
      shortLabel: 'UMKM',
      badgeClass: 'role-badge--umkm',
      loggedIn: true,
      user: {
        initials: 'BS',
        name: 'Budi Santoso',
        email: 'budi.umkm@contoh.id',
        business: 'Toko Batik Nusantara',
        phone: '0812-3456-7890',
        category: 'Fashion & Kerajinan — Toko Online & Offline'
      }
    },
    mentor: {
      id: 'mentor',
      label: 'Mentor',
      shortLabel: 'Mentor',
      badgeClass: 'role-badge--mentor',
      loggedIn: true,
      user: {
        initials: 'DR',
        name: 'Dr. Rina Wijaya',
        email: 'rina.mentor@stei.itb.ac.id',
        business: 'Dosen & Praktisi Keamanan Siber STEI ITB',
        phone: '0811-2233-4455',
        category: 'Pendampingan & Evaluasi Kelas UMKM'
      }
    },
    guardian: {
      id: 'guardian',
      label: 'Cyber Guardian',
      shortLabel: 'Cyber Guardian',
      badgeClass: 'role-badge--guardian',
      loggedIn: true,
      user: {
        initials: 'RA',
        name: 'Raka Adi Pratama',
        email: 'raka.guardian@mahasiswa.itb.ac.id',
        business: 'Mahasiswa STEI ITB — Tim Cyber Guardian',
        phone: '0813-9876-5432',
        category: 'Pendampingan Forum & Assessment UMKM'
      }
    },
    creator: {
      id: 'creator',
      label: 'Content Creator',
      shortLabel: 'Content Creator',
      badgeClass: 'role-badge--creator',
      loggedIn: true,
      user: {
        initials: 'NS',
        name: 'Nadia Salsabila',
        email: 'nadia.redaksi@cyberclinic.itb.ac.id',
        business: 'Tim Redaksi & Publikasi STEI ITB',
        phone: '0815-4433-2211',
        category: 'Pengelolaan Artikel, Tips Bisnis, & Pengumuman'
      }
    },
    admin: {
      id: 'admin',
      label: 'Super Admin',
      shortLabel: 'Super Admin',
      badgeClass: 'role-badge--admin',
      loggedIn: true,
      user: {
        initials: 'AD',
        name: 'Admin STEI ITB',
        email: 'admin@cyberclinic.itb.ac.id',
        business: 'Pengelola Utama ITB Cyber Clinic',
        phone: '022-2500935',
        category: 'Manajemen Akun, 6 Role RBAC, & Kelas'
      }
    }
  },

  materi: [
    {
      id: 'm1',
      format: 'PDF',
      category: 'Keamanan Akun',
      title: 'Checklist Mengamankan WhatsApp Business & Akun Toko Online',
      meta: '12 Halaman PDF • Cloud Storage',
      duration: null
    },
    {
      id: 'm2',
      format: 'Video',
      category: 'Anti-Phishing',
      title: 'Cara Mengenali Link Palsu & Modus File .APK Kurir Paket',
      meta: '08:45 Menit • Video Tutorial',
      duration: '08:45'
    },
    {
      id: 'm3',
      format: 'PDF',
      category: 'Transaksi & POS',
      title: 'Panduan Aman Pembayaran QRIS & Perlindungan Data Pelanggan',
      meta: '15 Halaman PDF • Panduan Praktis',
      duration: null
    },
    {
      id: 'm4',
      format: 'Video',
      category: 'Keamanan Akun',
      title: 'Langkah Cepat Aktivasi 2FA di Marketplace & Email Usaha',
      meta: '06:20 Menit • Video Tutorial',
      duration: '06:20'
    },
    {
      id: 'm5',
      format: 'PDF',
      category: 'Anti-Phishing',
      title: 'Template SOP Respon Cepat Saat Admin Toko Terlanjur Klik Phishing',
      meta: '8 Halaman PDF • Siap Cetak',
      duration: null
    },
    {
      id: 'm6',
      format: 'Video',
      category: 'Transaksi & POS',
      title: 'Cara Backup Harian Data Kasir & Daftar Pelanggan ke Cloud',
      meta: '10:15 Menit • Video Tutorial',
      duration: '10:15'
    }
  ],

  forum: [
    {
      id: 'f1',
      topic: 'Keamanan WhatsApp',
      badge: 'Dijawab Mentor',
      title: "Pelanggan kirim file 'Resi_Paket.apk' ke WA toko, apakah aman dibuka?",
      replies: 12,
      helper: 'Cyber Guardian ITB'
    },
    {
      id: 'f2',
      topic: 'Media Sosial',
      badge: 'Dijawab Mentor',
      title: 'Akun Instagram jualan tiba-tiba minta kode OTP lewat DM, langkah pencegahannya?',
      replies: 8,
      helper: 'Cyber Guardian ITB'
    },
    {
      id: 'f3',
      topic: 'Perangkat Kasir',
      badge: 'Dijawab Mentor',
      title: 'Tips backup harian data transaksi toko agar aman jika laptop kasir bermasalah',
      replies: 5,
      helper: 'Cyber Guardian ITB'
    }
  ],

  artikel: [
    {
      id: 'a1',
      slug: 'stei-itb-asia-foundation-luncurkan-program',
      category: 'Berita Program',
      date: '20 Nov 2026',
      readTime: '5 mnt baca',
      featured: true,
      author: 'Tim Content Creator — STEI ITB',
      title: 'STEI ITB & The Asia Foundation Luncurkan Program Pendampingan Keamanan Siber UMKM',
      excerpt: 'Kolaborasi strategis ini menghadirkan pelatihan praktis, kelas terstruktur bersama Mentor & Cyber Guardian mahasiswa ITB, serta forum konsultasi bagi pelaku UMKM di seluruh Indonesia.'
    },
    {
      id: 'a2',
      slug: '5-kebiasaan-sederhana-akun-marketplace',
      category: 'Tips Keamanan',
      date: '18 Nov 2026',
      readTime: '4 mnt baca',
      featured: false,
      author: 'Tim Content Creator — STEI ITB',
      title: '5 Kebiasaan Sederhana Agar Akun Marketplace Toko Tidak Mudah Diretas',
      excerpt: 'Mulai dari aktivasi 2FA hingga pemisahan nomor WhatsApp admin dari nomor pribadi pemilik untuk menekan risiko pengambilalihan akun.'
    },
    {
      id: 'a3',
      slug: 'jadwal-pendampingan-kelas-batch-1',
      category: 'Pengumuman',
      date: '15 Nov 2026',
      readTime: '2 mnt baca',
      featured: false,
      author: 'Admin ITB Cyber Clinic',
      title: 'Jadwal Pendampingan Kelas Klinik Siber UMKM Gelombang Pertama',
      excerpt: 'Informasi pelaksanaan kelas perdana bersama Mentor dan Cyber Guardian ITB. Akun peserta terdaftar akan menerima email aktivasi dari Admin.'
    },
    {
      id: 'a4',
      slug: 'waspada-modus-file-resi-apk',
      category: 'Tips Keamanan',
      date: '12 Nov 2026',
      readTime: '5 mnt baca',
      featured: false,
      author: 'Tim Content Creator — STEI ITB',
      title: 'Waspada Modus File Resi .APK & Undangan Palsu di WhatsApp Bisnis',
      excerpt: 'Kenali ciri-ciri file berbahaya yang menyamar sebagai resi pengiriman dan langkah cepat jika admin toko terlanjur mengunduh.'
    },
    {
      id: 'a5',
      slug: 'mengenal-peran-cyber-guardian-itb',
      category: 'Berita Program',
      date: '08 Nov 2026',
      readTime: '3 mnt baca',
      featured: false,
      author: 'Tim Content Creator — STEI ITB',
      title: 'Mengenal Peran Cyber Guardian Mahasiswa STEI ITB di Lapangan',
      excerpt: 'Bagaimana mahasiswa ITB mendampingi UMKM melakukan assessment risiko digital, membaca skor kuis, dan memperbaiki celah keamanan dasar.'
    },
    {
      id: 'a6',
      slug: 'checklist-backup-harian-data-transaksi',
      category: 'Tips Keamanan',
      date: '04 Nov 2026',
      readTime: '4 mnt baca',
      featured: false,
      author: 'Tim Content Creator — STEI ITB',
      title: 'Checklist Backup Harian Data Transaksi & Daftar Pelanggan Toko',
      excerpt: 'Strategi pencadangan 3-2-1 yang mudah diterapkan di perangkat kasir maupun ponsel operasional UMKM.'
    },
    {
      id: 'a7',
      slug: 'panduan-penggunaan-forum-diskusi',
      category: 'Pengumuman',
      date: '01 Nov 2026',
      readTime: '2 mnt baca',
      featured: false,
      author: 'Admin ITB Cyber Clinic',
      title: 'Panduan Penggunaan Forum Diskusi & Etika Konsultasi Klinik Siber',
      excerpt: 'Cara mengajukan pertanyaan agar cepat ditanggapi Mentor & Cyber Guardian tanpa mengekspos data sensitif usaha.'
    }
  ],

  defaultNotifications: [
    {
      id: 'n1',
      group: 'HARI INI',
      category: 'Forum Diskusi',
      tag: 'Forum • Cyber Guardian',
      time: '5 menit lalu',
      text: 'Raka (Cyber Guardian ITB) membalas thread: "Pelanggan kirim file Resi_Paket.apk ke WA toko, apakah aman dibuka?"',
      actionLabel: 'Lihat Balasan di Forum →',
      actionHref: 'index.html#forum',
      unread: true
    },
    {
      id: 'n2',
      group: 'HARI INI',
      category: 'Kelas & Materi',
      tag: 'Kelas & Kuis • Mentor',
      time: '1 jam lalu',
      text: 'Mentor menambahkan Kuis Modul 2: Deteksi Phishing pada Kelas Fundamental Keamanan Digital UMKM.',
      actionLabel: 'Kerjakan Kuis Sekarang →',
      actionHref: 'index.html#kelas',
      unread: true
    },
    {
      id: 'n3',
      group: 'HARI INI',
      category: 'Pengumuman',
      tag: 'Pengumuman • Admin',
      time: '3 jam lalu',
      text: 'Jadwal sesi konsultasi langsung UMKM Batch 1 telah diperbarui oleh Admin STEI ITB.',
      actionLabel: 'Lihat Jadwal →',
      actionHref: 'artikel-detail.html',
      unread: true
    },
    {
      id: 'n4',
      group: 'KEMARIN',
      category: 'Pengumuman',
      tag: 'Pengumuman • Content Creator',
      time: 'Kemarin, 16:20',
      text: 'Artikel baru diterbitkan: "5 Kebiasaan Sederhana Agar Akun Marketplace Toko Tidak Mudah Diretas".',
      actionLabel: 'Baca Artikel →',
      actionHref: 'artikel-detail.html',
      unread: false
    },
    {
      id: 'n5',
      group: 'KEMARIN',
      category: 'Kelas & Materi',
      tag: 'Sistem • Admin',
      time: 'Kemarin, 09:10',
      text: 'Akun Anda telah diaktifkan dan didaftarkan ke Kelas Fundamental Keamanan Digital UMKM Batch 1.',
      actionLabel: 'Buka Profil Saya →',
      actionHref: 'profil.html',
      unread: false
    }
  ]
};
