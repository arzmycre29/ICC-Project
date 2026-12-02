# Project Brief — ITB Cyber Clinic

> Status: **Synced with Requirement Document `v261122` + Update Meeting PIC (`25 Nov 2026`)** — Diselaraskan dengan dokumen resmi *ITB Cyber Clinic Website Requirement Document (v261122)* dan konfirmasi terbaru PIC terkait manajemen akun & pemecahan 6 role.

## 1. Tentang Project
- **Nama Brand / Project:** ITB Cyber Clinic
- **Kolaborasi / Penyelenggara:** **STEI ITB × The Asia Foundation**
- **Deskripsi Singkat:** Platform website pusat pembelajaran digital, konsultasi, dan *assessment* keamanan siber yang terstruktur, mudah diakses, dan interaktif untuk menghubungkan **Pelaku UMKM** dengan **Mentor** & **Cyber Guardian (mahasiswa ITB)**.
- **4 Pilar Fitur Utama (In-Scope RD `v261122`):**
  1. **Pusat Materi Pembelajaran:** Dokumen PDF siap baca/unduh (Cloud Storage) dan video pembelajaran melalui *embed* (YouTube Unlisted atau Vimeo).
  2. **Manajemen Kelas & Assessment:** Pembuatan kelas (oleh Admin), penugasan Mentor & Cyber Guardian, enrollment Peserta UMKM, alokasi materi ke kelas, **kuis sederhana dengan skor otomatis**, serta **log aktivitas & pemantauan progres**.
  3. **Forum Diskusi Terbuka:** Ruang tanya-jawab terstruktur berbasis *thread* (topik) & komentar, dilengkapi label/badge khusus **Mentor** / **Cyber Guardian** untuk kredibilitas jawaban.
  4. **Portal Artikel & Berita (Akses Publik):** Sistem CMS untuk publikasi artikel, tips bisnis, dan pengumuman terbaru yang dikelola oleh **Content Creator** & Admin, serta dapat dibaca bebas oleh publik (*Guest*).
- **Fitur Pendukung (In-Scope RD `v261122`):**
  - **Halaman Publik (Landing Page & Artikel):** Mobile-responsive, akses ke fitur utama, kotak pencarian (*search bar*), serta **filter kategori materi dan artikel**.
  - **Dashboard Khusus Internal (Admin, Mentor, Cyber Guardian, Content Creator):** Area kerja internal sesuai hak akses masing-masing role.
  - **Autentikasi, Profil, & Notifikasi:** Semua akun dibuat & dikelola oleh **Super Admin / Admin** *(tidak ada registrasi mandiri publik)*; pengguna melakukan login, aktivasi/set password awal, reset password (SMTP), pengaturan profil dasar, serta menerima notifikasi Email (SMTP) dan In-App Notification (ikon lonceng).
  - **Keamanan Standar Industri:** SSL (HTTPS), enkripsi data pengguna, proteksi login, dan **Role-Based Access Control (RBAC)** 6 peran.

## 2. Target Pengguna & Matriks 6 Role (RBAC — Konfirmasi PIC 25 Nov 2026)

> **Kebijakan Akun:** Seluruh akun terdaftar (**UMKM**, **Mentor**, **Cyber Guardian**, **Content Creator**, dan **Admin**) **dibuatkan dan diatur oleh Super Admin / Admin** (tidak ada form registrasi publik).

| Role | Deskripsi | Hak Akses & Kapabilitas Utama |
|---|---|---|
| **Super Admin / Admin** | Pengelola utama dari pihak STEI ITB | Akses penuh: **membuat & mengatur semua akun/role**, **membuat & mengelola kelas**, kelola materi & artikel, moderasi forum, serta konfigurasi sistem. |
| **Mentor** | Pengajar / praktisi terverifikasi | Membuat & mengelola **materi (PDF/Video)** dan **kuis/assessment**, mengalokasikan materi ke kelas ampuan, **mendampingi UMKM di forum diskusi** (badge `Mentor`), dan **memantau progres peserta**. |
| **Cyber Guardian** | Mahasiswa ITB pendamping program | Membuat & mengelola **materi (PDF/Video)** dan **kuis/assessment**, **mendampingi UMKM di forum diskusi** (badge `Cyber Guardian`), dan **memantau progres peserta** di kelas ampuan. *(Kelas dibuat oleh Admin)*. |
| **Content Creator** | Tim redaksi / pengelola konten publik | **Khusus mengelola Artikel & Berita** (membuat, mengedit, menjadwalkan/publikasi, dan mengelola kategori artikel, tips bisnis, & pengumuman). |
| **UMKM / Registered User** | Pelaku UMKM peserta pelatihan (umumnya non-IT) | Akun dibuatkan Admin; dapat login, mengakses/mengunduh PDF, menonton video, mengikuti kelas & mengerjakan kuis (skor otomatis), memantau progres pribadi, membuat/membalas thread forum, mengatur profil dasar, & menerima notifikasi. |
| **Guest (Umum)** | Pengunjung website tanpa login | Menjelajahi Landing Page, **membaca Artikel & Berita secara penuh**, mencari daftar materi, dan melihat gambaran topik forum publik. |

## 3. Karakter & Arah Visual (Brand Personality)
- **Logo Sementara / Acuan:** `01-logo/assets/chosen/` *(logo masih dikesampingkan sementara untuk memprioritaskan desain halaman-halaman inti).*
- **Kata Kunci / Vibe:**
  - **Kredibel & Akademik** (STEI ITB × The Asia Foundation)
  - **Protektif & Modern** (keamanan siber yang rapi dan tepercaya)
  - **Ramah & Aksesibel** (targetnya UMKM non-teknis — bersih, *light-mode*, tidak mengintimidasi)
- **Palet Warna Resmi:**
  - *Deep Indigo / Navy:* `#1F2458` (teks utama, header/footer band, tombol kontras tinggi)
  - *Royal Cobalt:* `#244092` (elemen struktur & aksen sekunder)
  - *STEI Ocean Blue:* `#0E76BC` (warna primer brand & CTA utama)
  - *Bright Cyber Cyan:* `#23A8E0` (highlight digital, badge afiliasi, aksen modern)
  - *Clinic Teal (Aksen Status):* `#0FB5A4` (status aman / dijawab mentor / selesai / progres)

## 4. Deliverables & Roadmap Fase UI/UX (FigCraft)
- **Fase 1 — Logo Design:** Dikesampingkan sementara (`01-logo/assets/chosen/` dipakai sebagai placeholder aktif).
- **Fase 2 — Landing Page:** Selesai v1 di `02-landing-page/assets/itb-cyber-clinic-landing.figcraft` *(Desktop `1440px`, Tablet `768px`, Mobile `390px` — Opsi A & Opsi B; catatan penyesuaian tombol `Daftar` → `Masuk` mengikuti kebijakan akun dari Admin)*.
- **Fase 3 — Core Pages (`03-core-pages/`):** Desain UI/UX di file terpisah `03-core-pages/assets/itb-cyber-clinic-core-pages.figcraft` mencakup:
  1. **Autentikasi** (Login, Aktivasi Akun / Set Password Awal, Lupa & Reset Password)
  2. **Profil Pengguna** (Info Dasar, Keamanan/Ubah Password, Preferensi Notifikasi + Navbar Logged-In & variasi 5 Role Badge)
  3. **Notifikasi** (In-App Notification Popover Lonceng + Halaman Pusat Notifikasi)
  4. **Artikel & Berita Publik** (Daftar Artikel + Search/Filter Kategori + Detail Artikel untuk Guest/Umum)
