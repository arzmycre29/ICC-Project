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
        { title: 'Notifikasi Pengumuman & Artikel Baru (WhatsApp)', desc: 'Ringkasan berita dan tips keamanan siber terbaru dari STEI ITB.', checked: false }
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
        { title: 'Pengumuman Jadwal Program (WhatsApp)', desc: 'Info jadwal mentoring dan pembaruan kurikulum dari Admin.', checked: true }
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
        { title: 'Ringkasan Mingguan Pendampingan (WhatsApp)', desc: 'Rekap jumlah solusi forum dan progres peserta dampingan.', checked: false }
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
        { title: 'Statistik Pembaca Artikel Mingguan (WhatsApp)', desc: 'Ringkasan artikel paling banyak dibaca oleh UMKM dan publik.', checked: false }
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
        { id: 'admin-artikel', label: 'Kelola Artikel' },
        { id: 'admin-master', label: 'Master Data & Pengaturan' }
      ],
      fieldLabels: { business: 'Unit / Jabatan', category: 'Tanggung Jawab Sistem' },
      notifPrefs: [
        { title: 'Laporan Moderasi Forum & Keamanan', desc: 'Notifikasi instan jika ada thread/komentar yang dilaporkan pengguna.', checked: true },
        { title: 'Status Aktivasi Akun Pengguna Baru', desc: 'Pemberitahuan saat akun undangan selesai aktivasi password awal.', checked: true },
        { title: 'Ringkasan Aktivitas Harian Platform (WhatsApp)', desc: 'Laporan jumlah login, kelas aktif, dan diskusi forum harian.', checked: false }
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
      classId: 'cls-1',
      title: 'Checklist Mengamankan WhatsApp Business & Akun Toko Online',
      meta: '12 Halaman PDF • Cloud Storage',
      pages: '12 Halaman',
      embedLabel: 'Cloud Storage PDF • 1.4 MB',
      duration: null,
      summary: 'Daftar periksa praktis langkah demi langkah untuk mengaktifkan verifikasi dua langkah (2FA), memisahkan nomor admin dari nomor pribadi, dan mengamankan perangkat WhatsApp Web kasir.',
      keyPoints: [
        'Aktifkan PIN Verifikasi Dua Langkah (6 digit) di WhatsApp Business dan catat email pemulihan resmi.',
        'Pisahkan nomor WhatsApp admin toko dari nomor pribadi pemilik yang terhubung ke m-banking.',
        'Periksa menu Perangkat Tertaut secara rutin setiap akhir pekan dan keluar dari browser yang tidak dikenal.',
        'Matikan unduhan otomatis file mencurigakan pada grup atau chat pelanggan baru.'
      ]
    },
    {
      id: 'm2',
      format: 'Video',
      category: 'Anti-Phishing',
      classId: 'cls-1',
      title: 'Cara Mengenali Link Palsu & Modus File .APK Kurir Paket',
      meta: '08:45 Menit • Video Tutorial',
      pages: null,
      embedLabel: 'YouTube Unlisted • STEI ITB',
      duration: '08:45',
      summary: 'Simulasi visual modus penipuan berkedok resi paket (.APK), undangan pernikahan digital, serta cara cepat memeriksa keaslian domain marketplace dan ekspedisi sebelum diklik.',
      keyPoints: [
        'Resi resmi ekspedisi tidak pernah dikirim dalam format file .APK atau aplikasi Android.',
        'Periksa ejaan alamat situs (typosquatting) sebelum memasukkan password atau kode OTP.',
        'Jika terlanjur mengunduh file .APK, jangan klik Install—segera hapus file dan aktifkan Google Play Protect.'
      ]
    },
    {
      id: 'm3',
      format: 'PDF',
      category: 'Transaksi & POS',
      classId: 'cls-2',
      title: 'Panduan Aman Pembayaran QRIS & Perlindungan Data Pelanggan',
      meta: '15 Halaman PDF • Panduan Praktis',
      pages: '15 Halaman',
      embedLabel: 'Cloud Storage PDF • 1.8 MB',
      duration: null,
      summary: 'SOP kasir harian untuk memverifikasi mutasi QRIS secara real-time, mencegah penempelan stiker QRIS palsu di meja kasir, dan menjaga kerahasiaan data kontak pelanggan.',
      keyPoints: [
        'Selalu cek notifikasi suara/mutasi aplikasi merchant resmi, jangan hanya percaya screenshot bukti bayar.',
        'Periksa stiker QRIS fisik setiap pagi sebelum toko buka dan pastikan nama merchant sesuai.',
        'Batasi akses ekspor daftar nomor pelanggan hanya untuk pemilik usaha.'
      ]
    },
    {
      id: 'm4',
      format: 'Video',
      category: 'Keamanan Akun',
      classId: 'cls-1',
      title: 'Langkah Cepat Aktivasi 2FA di Marketplace & Email Usaha',
      meta: '06:20 Menit • Video Tutorial',
      pages: null,
      embedLabel: 'YouTube Unlisted • STEI ITB',
      duration: '06:20',
      summary: 'Panduan praktik langsung memasang Authenticator App dan kode cadangan (backup codes) pada akun Gmail usaha, Tokopedia/Shopee Seller, serta Instagram toko.',
      keyPoints: [
        'Gunakan aplikasi Authenticator (Google/Microsoft Authenticator) agar lebih tahan terhadap pembajakan SIM.',
        'Simpan kode pemulihan cadangan secara offline di tempat aman milik pemilik.',
        'Jangan pernah meneruskan kode 6 digit kepada siapa pun termasuk yang mengaku CS platform.'
      ]
    },
    {
      id: 'm5',
      format: 'PDF',
      category: 'Anti-Phishing',
      classId: 'cls-2',
      title: 'Template SOP Respon Cepat Saat Admin Toko Terlanjur Klik Phishing',
      meta: '8 Halaman PDF • Siap Cetak',
      pages: '8 Halaman',
      embedLabel: 'Cloud Storage PDF • 920 KB',
      duration: null,
      summary: 'Lembar aksi darurat 15 menit pertama ketika staf toko terlanjur membuka tautan phishing atau mengizinkan akses perangkat asing.',
      keyPoints: [
        'Putuskan koneksi internet (Mode Pesawat) sementara jika file .APK terlanjur terpasang.',
        'Segera ganti password email utama dan akun marketplace dari perangkat lain yang bersih.',
        'Hubungi bank terkait jika nomor ponsel terhubung ke layanan keuangan.'
      ]
    },
    {
      id: 'm6',
      format: 'Video',
      category: 'Transaksi & POS',
      classId: 'cls-2',
      title: 'Cara Backup Harian Data Kasir & Daftar Pelanggan ke Cloud',
      meta: '10:15 Menit • Video Tutorial',
      pages: null,
      embedLabel: 'YouTube Unlisted • STEI ITB',
      duration: '10:15',
      summary: 'Tutorial mengatur pencadangan otomatis 3-2-1 untuk laporan transaksi harian dan database stok toko agar bisnis tetap berjalan meski laptop kasir rusak.',
      keyPoints: [
        'Terapkan aturan 3-2-1: 3 salinan data, 2 media berbeda, 1 tersimpan di Cloud (Google Drive).',
        'Jadwalkan backup otomatis setiap tutup toko pukul 21.00 WIB.',
        'Uji coba pemulihan file backup sebulan sekali untuk memastikan file tidak rusak.'
      ]
    }
  ],

  classes: [
    {
      id: 'cls-1',
      title: 'Fundamental Keamanan Digital UMKM — Batch 1',
      batch: 'Batch 1 — 2026',
      status: 'Aktif',
      mentor: 'Dr. Rina Wijaya, S.T., M.T.',
      guardians: ['Raka Adi Pratama', 'Dinda Putri'],
      enrolledIds: ['u1', 'u4'],
      extraEnrolledCount: 46,
      description: 'Kelas dasar bagi pelaku UMKM untuk mengamankan WhatsApp Business, akun marketplace, email toko, serta mengenali modus phishing dan file .APK berbahaya.',
      chapters: [
        {
          id: 'ch-1',
          title: 'Bab 1: Keamanan Akun Operasional & WhatsApp Business',
          modules: [
            { id: 'm1', type: 'PDF', title: 'Checklist Mengamankan WhatsApp Business & Akun Toko Online', meta: '12 Halaman PDF • Wajib Dibaca' },
            { id: 'm4', type: 'Video', title: 'Langkah Cepat Aktivasi 2FA di Marketplace & Email Usaha', meta: '06:20 Menit • Video Tutorial' },
            { id: 'q1', type: 'Kuis', quizId: 'q1', title: 'Kuis Modul 1: Keamanan Akun & 2FA', meta: '4 Soal Pilihan Ganda • KKM 75' }
          ]
        },
        {
          id: 'ch-2',
          title: 'Bab 2: Deteksi Phishing & Penipuan Berkedok Kurir (.APK)',
          modules: [
            { id: 'm2', type: 'Video', title: 'Cara Mengenali Link Palsu & Modus File .APK Kurir Paket', meta: '08:45 Menit • Video Tutorial' },
            { id: 'q2', type: 'Kuis', quizId: 'q2', title: 'Kuis Modul 2: Deteksi Phishing', meta: '5 Soal Pilihan Ganda • KKM 75' }
          ]
        }
      ]
    },
    {
      id: 'cls-2',
      title: 'Anti-Phishing & Keamanan Transaksi QRIS',
      batch: 'Batch 1 — 2026',
      status: 'Aktif',
      mentor: 'Dr. Rina Wijaya, S.T., M.T.',
      guardians: ['Raka Adi Pratama'],
      enrolledIds: ['u1'],
      extraEnrolledCount: 34,
      description: 'Pendampingan praktik kasir aman: verifikasi mutasi pembayaran QRIS, pencegahan rekayasa sosial saat toko ramai, serta SOP respon cepat insiden dan backup harian.',
      chapters: [
        {
          id: 'ch-3',
          title: 'Bab 1: SOP Kasir QRIS & Respon Cepat Insiden Phishing',
          modules: [
            { id: 'm3', type: 'PDF', title: 'Panduan Aman Pembayaran QRIS & Perlindungan Data Pelanggan', meta: '15 Halaman PDF • Panduan Praktis' },
            { id: 'm5', type: 'PDF', title: 'Template SOP Respon Cepat Saat Admin Toko Terlanjur Klik Phishing', meta: '8 Halaman PDF • Siap Cetak' },
            { id: 'm6', type: 'Video', title: 'Cara Backup Harian Data Kasir & Daftar Pelanggan ke Cloud', meta: '10:15 Menit • Video Tutorial' },
            { id: 'q3', type: 'Kuis', quizId: 'q3', title: 'Assessment Akhir: Transaksi QRIS & Backup Data', meta: '4 Soal Pilihan Ganda • KKM 75' }
          ]
        }
      ]
    },
    {
      id: 'cls-3',
      title: 'Keamanan Media Sosial & Audit Perangkat Toko — Batch 2',
      batch: 'Batch 2 — 2026',
      status: 'Draft',
      mentor: 'Dr. Rina Wijaya, S.T., M.T.',
      guardians: ['Dinda Putri'],
      enrolledIds: [],
      extraEnrolledCount: 0,
      description: 'Program persiapan gelombang kedua yang berfokus pada proteksi Instagram/TikTok Shop dari Account Takeover serta manajemen hak akses admin media sosial.',
      chapters: [
        {
          id: 'ch-4',
          title: 'Bab 1: Pengamanan Akun Media Sosial Bisnis (Segera Dibuka)',
          modules: [
            { id: 'm4', type: 'Video', title: 'Langkah Cepat Aktivasi 2FA di Marketplace & Email Usaha', meta: '06:20 Menit • Video Tutorial' },
            { id: 'm1', type: 'PDF', title: 'Checklist Mengamankan WhatsApp Business & Akun Toko Online', meta: '12 Halaman PDF • Referensi Awal' }
          ]
        }
      ]
    }
  ],

  quizzes: {
    q1: {
      id: 'q1',
      classId: 'cls-1',
      title: 'Kuis Modul 1: Keamanan Akun & 2FA',
      passingScore: 75,
      questions: [
        {
          id: 'q1-1',
          prompt: 'Mengapa WhatsApp Business toko sebaiknya memakai nomor berbeda dari nomor pribadi pemilik?',
          options: [
            'Agar kuota internet toko lebih hemat setiap bulan',
            'Memisahkan risiko operasional kasir dari nomor yang terhubung ke m-banking pemilik',
            'Supaya aplikasi WhatsApp bisa mengirim pesan promosi massal tanpa batas',
            'Karena WhatsApp Business mewajibkan dua kartu SIM di satu ponsel'
          ],
          answerIndex: 1,
          explanation: 'Pemisahan nomor operasional toko dan nomor pribadi mencegah pembajakan WhatsApp kasir berdampak langsung ke akses perbankan pemilik.'
        },
        {
          id: 'q1-2',
          prompt: 'Metode Autentikasi Dua Faktor (2FA) mana yang paling disarankan untuk email & marketplace toko?',
          options: [
            'Menggunakan tanggal lahir pemilik sebagai PIN cadangan',
            'Menggunakan aplikasi Authenticator (Google/Microsoft Authenticator)',
            'Menyimpan password di catatan WhatsApp grup staf',
            'Memakai password yang sama di semua akun agar mudah diingat'
          ],
          answerIndex: 1,
          explanation: 'Aplikasi Authenticator menghasilkan kode lokal di perangkat sehingga jauh lebih aman dibanding SMS OTP yang rawan penyadapan atau SIM swap.'
        },
        {
          id: 'q1-3',
          prompt: 'Apa yang harus dilakukan jika melihat perangkat tidak dikenal di menu "Perangkat Tertaut" WhatsApp Web?',
          options: [
            'Biarkan saja selama tidak ada chat yang hilang',
            'Segera klik Keluar (Log Out) pada perangkat tersebut dan periksa PIN 2FA',
            'Hapus aplikasi WhatsApp dari ponsel utama',
            'Matikan Wi-Fi toko selama 10 menit'
          ],
          answerIndex: 1,
          explanation: 'Memutus sesi tertaut yang tidak dikenal langsung menghentikan akses pihak asing terhadap pesan toko.'
        },
        {
          id: 'q1-4',
          prompt: 'Siapa saja pihak yang boleh mengetahui kode OTP 6 digit akun toko?',
          options: [
            'Customer Service resmi platform yang menghubungi lewat DM',
            'Kurir ekspedisi untuk konfirmasi paket COD',
            'Tidak seorang pun—kode OTP bersifat rahasia mutlak',
            'Semua admin shift pagi dan malam melalui grup chat'
          ],
          answerIndex: 2,
          explanation: 'Pihak resmi platform maupun ekspedisi tidak pernah meminta kode OTP. OTP hanya untuk login pemilik akun.'
        }
      ]
    },
    q2: {
      id: 'q2',
      classId: 'cls-1',
      title: 'Kuis Modul 2: Deteksi Phishing',
      passingScore: 75,
      questions: [
        {
          id: 'q2-1',
          prompt: 'Nomor tak dikenal mengirim file bernama "Resi_Paket.apk" lewat WhatsApp toko. Tindakan paling aman adalah:',
          options: [
            'Install file tersebut sebentar untuk melihat foto resinya',
            'Jangan klik atau install; langsung hapus pesan dan blokir nomor pengirim',
            'Teruskan file ke grup WhatsApp karyawan untuk dicek bersama',
            'Ubah nama file dari .apk menjadi .pdf lalu buka'
          ],
          answerIndex: 1,
          explanation: 'File .APK adalah aplikasi Android berbahaya yang sering mencuri SMS/OTP m-banking. Resi resmi selalu berbentuk teks nomor resi atau halaman web resmi.'
        },
        {
          id: 'q2-2',
          prompt: 'Manakah ciri khas alamat tautan (URL) phishing yang sering menyamar sebagai situs marketplace?',
          options: [
            'Menggunakan HTTPS dengan domain resmi ejaan tepat',
            'Menggunakan ejaan domain mirip tetapi ada huruf/angka tambahan (misal sh0pee-verifikasi.xyz)',
            'Dibuka langsung dari aplikasi resmi marketplace di ponsel',
            'Memiliki panduan bantuan pelanggan di halaman utama'
          ],
          answerIndex: 1,
          explanation: 'Penyerang sering memakai teknik typosquatting (mengganti huruf o dengan 0 atau menambah kata seperti -verifikasi.xyz).'
        },
        {
          id: 'q2-3',
          prompt: 'Akun Instagram mengaku tim verifikasi centang biru mengirim DM berisi link login dan meminta kode SMS. Ini merupakan:',
          options: [
            'Prosedur resmi audit akun bisnis tahunan',
            'Modus penipuan pengambilalihan akun (Account Takeover / Phishing)',
            'Pembaruan sistem keamanan otomatis dari Meta',
            'Promo iklan gratis untuk UMKM'
          ],
          answerIndex: 1,
          explanation: 'Platform media sosial tidak pernah meminta kredensial atau kode verifikasi melalui pesan DM.'
        },
        {
          id: 'q2-4',
          prompt: 'Jika staf kasir terlanjur mengunduh file .APK mencurigakan tetapi BELUM menekan tombol Install, langkah yang tepat adalah:',
          options: [
            'Reset pabrik ponsel kasir saat itu juga',
            'Hapus file .APK dari folder Downloads/File Manager dan edukasi staf',
            'Buka file tersebut untuk memastikan isinya kosong',
            'Biarkan di folder Downloads selama tidak dibuka ulang'
          ],
          answerIndex: 1,
          explanation: 'Selama belum di-install, aplikasi belum berjalan. Hapus segera file dari folder Downloads agar tidak terklik tidak sengaja.'
        },
        {
          id: 'q2-5',
          prompt: 'Kebiasaan mana yang paling efektif mencegah staf toko tertipu phishing saat jam ramai?',
          options: [
            'Memasang poster SOP "Cek Domain & Tolak File .APK" di dekat meja kasir',
            'Menggunakan satu password yang sama agar staf cepat login',
            'Menonaktifkan semua notifikasi keamanan email',
            'Membagikan screenshot kode OTP ke grup kasir'
          ],
          answerIndex: 0,
          explanation: 'SOP visual yang jelas di area kasir membantu staf mengambil keputusan cepat dan konsisten saat melayani banyak pelanggan.'
        }
      ]
    },
    q3: {
      id: 'q3',
      classId: 'cls-2',
      title: 'Assessment Akhir: Transaksi QRIS & Backup Data',
      passingScore: 75,
      questions: [
        {
          id: 'q3-1',
          prompt: 'Pembeli menunjukkan screenshot pembayaran QRIS "Berhasil", tetapi notifikasi merchant belum berbunyi. Apa SOP kasir yang benar?',
          options: [
            'Langsung serahkan barang karena pembeli terlihat terburu-buru',
            'Cek riwayat mutasi real-time di aplikasi/dashboard merchant resmi sebelum menyerahkan barang',
            'Minta pembeli mengirim ulang screenshot yang sama',
            'Foto KTP pembeli sebagai pengganti mutasi masuk'
          ],
          answerIndex: 1,
          explanation: 'Screenshot sangat mudah direkayasa. Verifikasi wajib dilakukan lewat mutasi masuk pada aplikasi merchant resmi.'
        },
        {
          id: 'q3-2',
          prompt: 'Mengapa kasir perlu memeriksa stiker QRIS fisik di meja pembayaran setiap pagi?',
          options: [
            'Mencegah penipuan penimpaan stiker QRIS palsu milik penipu',
            'Memastikan warna stiker tidak pudar terkena sinar matahari',
            'Agar kamera pembeli lebih cepat memindai barcode',
            'Mengikuti syarat promosi diskon mingguan'
          ],
          answerIndex: 0,
          explanation: 'Modus penipuan QRIS fisik dilakukan dengan menempelkan stiker QR rekening pelaku di atas QRIS asli milik toko.'
        },
        {
          id: 'q3-3',
          prompt: 'Apa arti prinsip pencadangan data 3-2-1 untuk toko UMKM?',
          options: [
            'Backup 3 kali sehari selama 2 menit di 1 flashdisk',
            '3 salinan data, pada 2 jenis media berbeda, dengan 1 salinan tersimpan di luar lokasi/Cloud',
            '3 folder di laptop yang sama untuk 2 kasir dan 1 pemilik',
            'Menghapus data lama setiap 3 bulan sekali'
          ],
          answerIndex: 1,
          explanation: 'Aturan 3-2-1 memastikan data transaksi tetap aman meski perangkat kasir rusak, hilang, atau terkena ransomware.'
        },
        {
          id: 'q3-4',
          prompt: 'Apa tindakan pertama jika file .APK berbahaya terlanjur ter-install dan menjalankan aktivitas mencurigakan di HP toko?',
          options: [
            'Aktifkan Mode Pesawat / putuskan internet sementara lalu amankan akun dari perangkat lain yang bersih',
            'Restart ponsel berulang kali sampai normal',
            'Kirim pesan broadcast ke seluruh pelanggan',
            'Tunggu sampai baterai ponsel habis sendiri'
          ],
          answerIndex: 0,
          explanation: 'Memutus koneksi internet menghentikan komunikasi malware dengan server pelaku sambil pemilik mengganti password dari perangkat aman.'
        }
      ]
    }
  },

  studentLogs: {
    u1: [
      { time: 'Hari ini, 10:15', type: 'Video', title: 'Cara Mengenali Link Palsu & Modus File .APK Kurir Paket', status: 'Selesai Ditonton' },
      { time: 'Kemarin, 15:40', type: 'Kuis', title: 'Kuis Modul 1: Keamanan Akun & 2FA', status: 'Lulus • Skor 90/100' },
      { time: '2 hari lalu, 11:05', type: 'PDF', title: 'Checklist Mengamankan WhatsApp Business & Akun Toko Online', status: 'Diunduh & Selesai' }
    ],
    u4: [
      { time: 'Hari ini, 09:20', type: 'Kuis', title: 'Kuis Modul 2: Deteksi Phishing', status: 'Lulus • Skor 95/100' },
      { time: 'Kemarin, 14:10', type: 'Kuis', title: 'Kuis Modul 1: Keamanan Akun & 2FA', status: 'Lulus • Skor 95/100' },
      { time: '3 hari lalu, 16:00', type: 'PDF', title: 'Panduan Aman Pembayaran QRIS & Perlindungan Data Pelanggan', status: 'Diunduh & Selesai' }
    ],
    u6: [
      { time: '3 hari lalu, 13:45', type: 'Kuis', title: 'Kuis Modul 1: Keamanan Akun & 2FA', status: 'Perlu Pendampingan • Skor 70/100' },
      { time: '4 hari lalu, 10:00', type: 'PDF', title: 'Checklist Mengamankan WhatsApp Business & Akun Toko Online', status: 'Dibuka' }
    ]
  },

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
      actionHref: 'forum-detail.html?id=f1',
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
      actionHref: 'kuis.html?classId=cls-1&quizId=q2',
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
      actionLabel: 'Masuk ke Ruang Kelas →',
      actionHref: 'kelas-detail.html?id=cls-1',
      unread: false
    }
  ],

  accounts: [
    { id: 'u1', initials: 'BS', name: 'Budi Santoso', phone: '0812-3456-7890', email: 'budi.umkm@contoh.id', unit: 'Toko Batik Nusantara', role: 'umkm', status: 'Aktif' },
    { id: 'u2', initials: 'DR', name: 'Dr. Rina Wijaya', phone: '0811-2233-4455', email: 'rina.mentor@stei.itb.ac.id', unit: 'STEI ITB', role: 'mentor', status: 'Aktif' },
    { id: 'u3', initials: 'RA', name: 'Raka Adi Pratama', phone: '0813-9876-5432', email: 'raka.guardian@mahasiswa.itb.ac.id', unit: 'Mahasiswa STEI ITB', role: 'guardian', status: 'Aktif' },
    { id: 'u4', initials: 'SR', name: 'Siti Rahmawati', phone: '0815-7788-9900', email: 'siti.kopi@umkm.id', unit: 'Kedai Kopi Lestari', role: 'umkm', status: 'Menunggu Aktivasi' },
    { id: 'u5', initials: 'NS', name: 'Nadia Salsabila', phone: '0815-4433-2211', email: 'nadia.redaksi@cyberclinic.itb.ac.id', unit: 'Tim Redaksi STEI ITB', role: 'creator', status: 'Aktif' },
    { id: 'u6', initials: 'AK', name: 'Andi Kurniawan', phone: '0819-3344-5566', email: 'andi.bengkel@umkm.id', unit: 'Bengkel Maju Jaya', role: 'umkm', status: 'Aktif' }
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
  ],

  defaultMasterData: {
    forumCategories: [
      { id: 'fc1', name: 'Keamanan WhatsApp', active: true, adminOnly: false },
      { id: 'fc2', name: 'Media Sosial', active: true, adminOnly: false },
      { id: 'fc3', name: 'Transaksi & QRIS', active: true, adminOnly: false },
      { id: 'fc4', name: 'Perangkat Kasir', active: true, adminOnly: false },
      { id: 'fc5', name: 'Phishing & Penipuan', active: true, adminOnly: false },
      { id: 'fc6', name: 'Pengumuman', active: true, adminOnly: true }
    ],
    forumPrefixes: [
      { id: 'fp1', name: 'Tanya', active: true, adminOnly: false },
      { id: 'fp2', name: 'Diskusi', active: true, adminOnly: false },
      { id: 'fp3', name: 'Share', active: true, adminOnly: false },
      { id: 'fp4', name: 'Info', active: true, adminOnly: true }
    ],
    articleCategories: [
      { id: 'ac1', name: 'Tips Keamanan', active: true },
      { id: 'ac2', name: 'Berita Program', active: true },
      { id: 'ac3', name: 'Pengumuman', active: true }
    ],
    materiTopics: [
      { id: 'mt1', name: 'Keamanan Akun', active: true },
      { id: 'mt2', name: 'Anti-Phishing', active: true },
      { id: 'mt3', name: 'Transaksi & POS', active: true }
    ],
    batches: [
      { id: 'b1', name: 'Batch 1 — 2026', period: 'Nov 2026 – Jan 2027', status: 'Aktif' },
      { id: 'b2', name: 'Batch 2 — 2026', period: 'Feb 2027 – Apr 2027', status: 'Draft' }
    ],
    heroSlides: [
      {
        id: 'hs1',
        image: 'assets/hero-slide-1.jpg',
        caption: 'Workshop Fundamental Keamanan Siber UMKM Batch 1 — STEI ITB Bandung',
        date: 'Nov 2026',
        active: true
      },
      {
        id: 'hs2',
        image: 'assets/hero-slide-2.jpg',
        caption: 'Sesi Klinik & Pendampingan Langsung Bersama Cyber Guardian Mahasiswa ITB',
        date: 'Nov 2026',
        active: true
      },
      {
        id: 'hs3',
        image: 'assets/hero-slide-3.jpg',
        caption: 'Kolaborasi STEI Institut Teknologi Bandung × The Asia Foundation untuk UMKM Indonesia',
        date: '2026',
        active: true
      }
    ],
    systemSettings: {
      privacyBanner: 'Demi keamanan usaha Anda, jangan cantumkan kode OTP, password, atau nomor rekening di forum publik.',
      coordinatorContact: 'admin@cyberclinic.itb.ac.id • Koordinator Program: 022-2500935',
      smtpSender: 'ITB Cyber Clinic Official (+62 811-2000-001)',
      guestForumPreview: true
    }
  }
};
