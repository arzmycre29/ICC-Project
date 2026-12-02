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
      ctaLabel: 'Lanjutkan Kelas',
      ctaVariant: 'btn--outline',
      primarySubTab: 'umkm-kelas',
      primarySubLabel: 'Kelas & Progres Saya',
      menuHeading: 'AKTIVITAS SAYA',
      subTabs: [
        { id: 'umkm-kelas', label: 'Kelas & Progres Saya' },
        { id: 'umkm-forum', label: 'Pertanyaan Forum Saya' }
      ],
      fieldLabels: { business: 'Nama Usaha UMKM', category: 'Kategori / Bidang Usaha' },
      notifPrefs: [
        { title: 'Notifikasi Balasan Forum Diskusi', desc: 'Pemberitahuan saat Mentor atau Cyber Guardian membalas pertanyaan Anda.', checked: true },
        { title: 'Pembaruan Materi & Kuis Kelas', desc: 'Info otomatis saat materi atau kuis baru ditambahkan ke kelas Anda.', checked: true },
        { title: 'Email Pengumuman & Artikel Baru (SMTP)', desc: 'Ringkasan berita dan tips keamanan siber terbaru dari STEI ITB.', checked: false }
      ],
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
      ctaLabel: 'Buka Kelas Ampuan',
      ctaVariant: 'btn--soft',
      primarySubTab: 'mentor-kelas',
      primarySubLabel: 'Kelas & Materi Ampuan',
      menuHeading: 'MENU KHUSUS MENTOR',
      subTabs: [
        { id: 'mentor-kelas', label: 'Kelas & Materi Ampuan' },
        { id: 'mentor-progres', label: 'Progres Peserta' }
      ],
      fieldLabels: { business: 'Afiliasi / Instansi', category: 'Bidang Keahlian & Bio Singkat' },
      notifPrefs: [
        { title: 'Pertanyaan Baru UMKM di Forum Diskusi', desc: 'Pemberitahuan saat ada thread UMKM yang belum dijawab pendamping.', checked: true },
        { title: 'Pengumpulan Kuis & Progres Peserta Kelas', desc: 'Ringkasan skor otomatis kuis peserta pada kelas ampuan Anda.', checked: true },
        { title: 'Pengumuman Jadwal Program (SMTP)', desc: 'Info jadwal mentoring dan pembaruan kurikulum dari Admin.', checked: true }
      ],
      user: {
        initials: 'DR',
        name: 'Dr. Rina Wijaya, S.T., M.T.',
        email: 'rina.mentor@stei.itb.ac.id',
        business: 'STEI Institut Teknologi Bandung',
        phone: '0811-2233-4455',
        category: 'Keamanan Jaringan, Anti-Phishing, & Audit UMKM'
      }
    },
    guardian: {
      id: 'guardian',
      label: 'Cyber Guardian',
      shortLabel: 'Cyber Guardian',
      badgeClass: 'role-badge--guardian',
      loggedIn: true,
      ctaLabel: 'Antrean Forum',
      ctaVariant: 'btn--soft',
      primarySubTab: 'guardian-forum',
      primarySubLabel: 'Antrean Forum UMKM',
      menuHeading: 'MENU CYBER GUARDIAN',
      subTabs: [
        { id: 'guardian-kelas', label: 'Kelas Dampingan' },
        { id: 'guardian-forum', label: 'Antrean Forum' }
      ],
      fieldLabels: { business: 'NIM / Program Studi', category: 'Batch Pendampingan' },
      notifPrefs: [
        { title: 'Antrean Pertanyaan UMKM Belum Dijawab', desc: 'Notifikasi cepat saat ada thread baru yang butuh verifikasi Cyber Guardian.', checked: true },
        { title: 'Penugasan Kelas & Pembaruan Materi', desc: 'Info saat Admin atau Mentor menugaskan Anda ke kelas baru.', checked: true },
        { title: 'Ringkasan Mingguan Pendampingan (SMTP)', desc: 'Rekap jumlah solusi forum dan progres peserta dampingan.', checked: false }
      ],
      user: {
        initials: 'RA',
        name: 'Raka Adi Pratama',
        email: 'raka.guardian@mahasiswa.itb.ac.id',
        business: '18222045 — STI STEI ITB',
        phone: '0813-9876-5432',
        category: 'Batch 1 — 2026 (Aktif)'
      }
    },
    creator: {
      id: 'creator',
      label: 'Content Creator',
      shortLabel: 'Content Creator',
      badgeClass: 'role-badge--creator',
      loggedIn: true,
      ctaLabel: '+ Tulis Artikel Baru',
      ctaVariant: 'btn--ocean',
      primarySubTab: 'creator-artikel',
      primarySubLabel: 'Kelola Artikel',
      menuHeading: 'MENU CONTENT CREATOR',
      subTabs: [
        { id: 'creator-artikel', label: 'Kelola Artikel' },
        { id: 'creator-draft', label: 'Draft & Publikasi' }
      ],
      fieldLabels: { business: 'Divisi / Peran Redaksi', category: 'Fokus Publikasi' },
      notifPrefs: [
        { title: 'Status Review & Publikasi Artikel', desc: 'Notifikasi saat artikel terjadwal berhasil terbit di Portal Publik.', checked: true },
        { title: 'Permintaan Pengumuman dari Admin', desc: 'Info saat Admin meminta publikasi berita program atau jadwal batch.', checked: true },
        { title: 'Statistik Pembaca Artikel Mingguan (SMTP)', desc: 'Ringkasan artikel paling banyak dibaca oleh UMKM dan publik.', checked: false }
      ],
      user: {
        initials: 'NS',
        name: 'Nadia Salsabila',
        email: 'nadia.redaksi@cyberclinic.itb.ac.id',
        business: 'Tim Redaksi & Publikasi STEI ITB',
        phone: '0815-4433-2211',
        category: 'Artikel Edukasi, Tips Bisnis, & Pengumuman'
      }
    },
    admin: {
      id: 'admin',
      label: 'Super Admin',
      shortLabel: 'Super Admin',
      badgeClass: 'role-badge--admin',
      loggedIn: true,
      ctaLabel: '+ Tambah Akun Baru',
      ctaVariant: 'btn--ocean',
      primarySubTab: 'admin-akun',
      primarySubLabel: 'Manajemen Akun (Admin)',
      menuHeading: 'MENU KHUSUS ADMIN',
      subTabs: [
        { id: 'admin-akun', label: 'Manajemen Akun' },
        { id: 'admin-kelas', label: 'Kelola Kelas' },
        { id: 'admin-moderasi', label: 'Moderasi Forum' },
        { id: 'admin-artikel', label: 'Kelola Artikel' }
      ],
      fieldLabels: { business: 'Unit / Jabatan', category: 'Tanggung Jawab Sistem' },
      notifPrefs: [
        { title: 'Laporan Moderasi Forum & Keamanan', desc: 'Notifikasi instan jika ada thread/komentar yang dilaporkan pengguna.', checked: true },
        { title: 'Status Aktivasi Akun Pengguna Baru', desc: 'Pemberitahuan saat akun undangan selesai aktivasi password awal.', checked: true },
        { title: 'Ringkasan Aktivitas Harian Platform (SMTP)', desc: 'Laporan jumlah login, kelas aktif, dan diskusi forum harian.', checked: false }
      ],
      user: {
        initials: 'AD',
        name: 'Admin STEI ITB',
        email: 'admin@cyberclinic.itb.ac.id',
        business: 'Pengelola Utama ITB Cyber Clinic — STEI ITB',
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
  ],

  accounts: [
    { id: 'u1', initials: 'BS', name: 'Budi Santoso', email: 'budi.umkm@contoh.id', unit: 'Toko Batik Nusantara', role: 'umkm', status: 'Aktif' },
    { id: 'u2', initials: 'DR', name: 'Dr. Rina Wijaya', email: 'rina.mentor@stei.itb.ac.id', unit: 'STEI ITB', role: 'mentor', status: 'Aktif' },
    { id: 'u3', initials: 'RA', name: 'Raka Adi Pratama', email: 'raka.guardian@mahasiswa.itb.ac.id', unit: 'Mahasiswa STEI ITB', role: 'guardian', status: 'Aktif' },
    { id: 'u4', initials: 'SR', name: 'Siti Rahmawati', email: 'siti.kopi@umkm.id', unit: 'Kedai Kopi Lestari', role: 'umkm', status: 'Menunggu Aktivasi' },
    { id: 'u5', initials: 'NS', name: 'Nadia Salsabila', email: 'nadia.redaksi@cyberclinic.itb.ac.id', unit: 'Tim Redaksi STEI ITB', role: 'creator', status: 'Aktif' }
  ],

  forumThreads: [
    {
      id: 'f0',
      prefix: 'Info',
      category: 'Pengumuman',
      status: 'solved',
      statusLabel: '● Selesai',
      sticky: true,
      hasAttachment: false,
      title: 'Panduan & Etika Konsultasi Aman di Forum ITB Cyber Clinic',
      excerpt: 'Baca aturan singkat cara bertanya, menyensor tangkapan layar sensitif, dan menandai solusi dari Mentor/Cyber Guardian.',
      body: 'Selamat datang di Forum Diskusi ITB Cyber Clinic! Agar sesi konsultasi aman dan nyaman bagi seluruh pelaku UMKM, pastikan Anda tidak pernah membagikan kode OTP, password, PIN, atau nomor rekening. Gunakan prefix [Tanya] agar Mentor dan Cyber Guardian cepat menanggapi.',
      authorInitials: 'AD',
      authorName: 'Admin STEI ITB',
      authorRole: 'admin',
      authorSub: 'Pengelola Utama STEI ITB',
      time: 'Disematkan',
      votes: 42,
      views: 412,
      lastReply: 'Admin STEI ITB • Disematkan',
      replies: []
    },
    {
      id: 'f1',
      prefix: 'Tanya',
      category: 'Keamanan WhatsApp',
      status: 'guardian',
      statusLabel: '✓ Dijawab Cyber Guardian',
      sticky: false,
      hasAttachment: true,
      attachmentName: 'screenshot-chat-resi-apk.png (Data Sensitif Disensor • 240 KB)',
      title: "Pelanggan kirim file 'Resi_Paket.apk' ke WA toko, apakah aman dibuka?",
      excerpt: 'Pagi ini ada nomor tak dikenal mengaku kurir mengirim file .apk di WhatsApp Business toko kami. Admin hampir klik...',
      body: "Halo Mentor dan teman-teman Cyber Guardian, pagi ini ada nomor tidak dikenal mengaku kurir ekspedisi mengirim file bernama 'Resi_Paket.apk' ke WhatsApp Business toko kami. Admin kasir sempat hampir klik karena sedang menunggu kiriman bahan kain. Apakah file ini berbahaya dan apa yang harus kami lakukan?",
      authorInitials: 'BS',
      authorName: 'Budi Santoso',
      authorRole: 'umkm',
      authorSub: 'Toko Batik Nusantara',
      time: '2 jam lalu',
      votes: 18,
      views: 245,
      lastReply: 'Raka Adi Pratama (Cyber Guardian) • 5 menit lalu',
      replies: [
        {
          id: 'r1',
          num: 2,
          verified: true,
          verifiedLabel: '✓ JAWABAN TERVERIFIKASI — CYBER GUARDIAN ITB',
          initials: 'RA',
          name: 'Raka Adi Pratama',
          role: 'guardian',
          sub: 'Mahasiswa STEI ITB — Tim Cyber Guardian',
          time: '1 jam lalu',
          votes: 24,
          quote: null,
          text: 'JANGAN PERNAH DIBUKA ATAU DI-INSTALL ya Pak Budi! File berakhiran .APK adalah aplikasi Android, bukan foto atau PDF resi pengiriman. Ini modus phishing pencurian SMS/OTP m-banking.\n\nLangkah aman yang disarankan:\n1. Langsung hapus pesan & blokir nomor pengirim di WhatsApp Business.\n2. Jika admin toko terlanjur klik tapi belum install, hapus file dari folder Downloads.\n3. Informasikan ke seluruh staf kasir agar hanya cek resi lewat situs/aplikasi resmi ekspedisi.'
        },
        {
          id: 'r2',
          num: 3,
          verified: false,
          isTS: true,
          initials: 'BS',
          name: 'Budi Santoso',
          role: 'umkm',
          sub: 'Toko Batik Nusantara',
          time: '35 menit lalu',
          votes: 6,
          quote: {
            author: 'Raka Adi Pratama (#2)',
            snippet: 'Jika admin toko terlanjur klik tapi belum install, hapus file dari folder Downloads dan blokir nomor pengirim...'
          },
          text: 'Terima kasih banyak Mas Raka! Untung admin saya baru lihat notifnya dan belum sempat klik. Nomor pengirim langsung kami blokir dan pesan ini saya teruskan ke grup staf toko.'
        }
      ]
    },
    {
      id: 'f2',
      prefix: 'Tanya',
      category: 'Media Sosial',
      status: 'mentor',
      statusLabel: '✓ Dijawab Mentor',
      sticky: false,
      hasAttachment: false,
      title: 'Akun Instagram jualan tiba-tiba minta kode OTP lewat DM, langkah pencegahannya?',
      excerpt: 'Ada akun mengaku tim verifikasi Instagram mengirim link dan minta kode 6 digit yang masuk ke SMS pemilik toko.',
      body: 'Selamat sore Mentor, akun Instagram bisnis kami menerima DM dari akun yang mengaku pusat bantuan verifikasi centang biru dan meminta kode 6 digit yang baru masuk ke SMS. Apakah itu resmi dari Instagram?',
      authorInitials: 'SR',
      authorName: 'Siti Rahmawati',
      authorRole: 'umkm',
      authorSub: 'Kedai Kopi Lestari',
      time: '5 jam lalu',
      votes: 14,
      views: 189,
      lastReply: 'Dr. Rina Wijaya (Mentor) • 2 jam lalu',
      replies: [
        {
          id: 'r3',
          num: 2,
          verified: true,
          verifiedLabel: '✓ JAWABAN TERVERIFIKASI — MENTOR STEI ITB',
          initials: 'DR',
          name: 'Dr. Rina Wijaya',
          role: 'mentor',
          sub: 'Dosen & Praktisi Keamanan Siber STEI ITB',
          time: '2 jam lalu',
          votes: 19,
          quote: null,
          text: 'Itu 100% penipuan pengambilalihan akun (Account Takeover). Instagram tidak pernah meminta kode OTP melalui DM. Segera abaikan, blokir akun tersebut, dan aktifkan Autentikasi 2 Faktor (2FA) menggunakan aplikasi Authenticator.'
        }
      ]
    },
    {
      id: 'f3',
      prefix: 'Tanya',
      category: 'Transaksi & QRIS',
      status: 'waiting',
      statusLabel: '● Menunggu Jawaban',
      sticky: false,
      hasAttachment: false,
      title: 'Pembeli kirim bukti transfer QRIS tapi saldo belum masuk, cara cek keasliannya?',
      excerpt: 'Apakah ada ciri-ciri bukti bayar QRIS editan dan bagaimana prosedur verifikasi cepat untuk kasir saat toko ramai?',
      body: 'Halo teman-teman, beberapa kali di jam ramai pembeli menunjukkan screenshot pembayaran QRIS sukses, tapi saat dicek mutasi merchant ternyata tidak masuk. Bagaimana SOP cepat untuk kasir?',
      authorInitials: 'AK',
      authorName: 'Andi Kurniawan',
      authorRole: 'umkm',
      authorSub: 'Bengkel Maju Jaya',
      time: '1 jam lalu',
      votes: 5,
      views: 64,
      lastReply: null,
      replies: []
    },
    {
      id: 'f4',
      prefix: 'Share',
      category: 'Perangkat Kasir',
      status: 'solved',
      statusLabel: '● Selesai',
      sticky: false,
      hasAttachment: false,
      title: 'Pengalaman backup harian data transaksi toko ke Google Drive & hasil audit Cyber Guardian',
      excerpt: 'Berbagi template jadwal backup otomatis yang kemarin diajarkan di Kelas Fundamental Batch 1 untuk toko retail kecil.',
      body: 'Setelah ikut sesi pendampingan kemarin, kami mulai menerapkan backup harian 3-2-1 untuk file kasir dan data pelanggan. Sangat membantu waktu laptop kasir sempat hang minggu lalu!',
      authorInitials: 'BS',
      authorName: 'Budi Santoso',
      authorRole: 'umkm',
      authorSub: 'Toko Batik Nusantara',
      time: '3 hari lalu',
      votes: 22,
      views: 176,
      lastReply: 'Dr. Rina Wijaya (Mentor) • 2 hari lalu',
      replies: []
    }
  ]
};
