# 01 — Planning & Konsep Core Pages (Autentikasi, Profil, Notifikasi, Artikel Publik)

> **Status:** **Locked — Synced with RD `v261122` & Konfirmasi PIC (`25 Nov 2026`)**

---

## 1. Kebijakan Akun & 6 Role (RBAC)

- **Provisioning Akun:** Seluruh akun (**Super Admin/Admin**, **Mentor**, **Cyber Guardian**, **Content Creator**, dan **UMKM / Registered User**) dibuat dan diatur oleh **Super Admin / Admin** — **tidak ada form registrasi publik**.
- **Pembagian Kapabilitas:**
  - **Super Admin / Admin:** Buat & atur semua akun/role, buat & kelola kelas, kelola materi/artikel, moderasi forum.
  - **Mentor & Cyber Guardian:** Buat & kelola materi (PDF/Video) serta kuis/assessment, mendampingi UMKM di forum diskusi (dengan badge peran), dan memantau progres peserta.
  - **Content Creator:** Khusus mengelola **Artikel & Berita** (tips bisnis, berita program, pengumuman).
  - **UMKM / Registered User:** Login, akses PDF/Video, ikut kelas & kuis (skor otomatis), lihat progres pribadi, diskusi di forum, atur profil dasar, terima notifikasi.
  - **Guest (Umum):** Tanpa login; akses Landing Page, baca **Artikel & Berita** penuh, cari daftar materi, lihat gambaran forum publik.

---

## 2. Information Architecture 4 Modul Halaman

### A. Autentikasi (`01 Auth`)
1. **Login (`/login`):** Portal masuk tunggal untuk seluruh role (Email, Password + toggle show/hide, Ingat Saya, Lupa Password, info akun dikelola Admin).
2. **Aktivasi Akun / Set Password Awal (`/aktivasi`):** Halaman saat user membuka tautan undangan dari Admin untuk menetapkan password pribadi pertama kali.
3. **Lupa & Reset Password (`/lupa-password`):** Permintaan tautan reset via Email SMTP + state konfirmasi terkirim.

### B. Profil Pengguna (`/profil`)
- **Navbar Logged-In:** Logo + 5 menu utama + Ikon Lonceng Notifikasi (badge unread) + Avatar & Role Badge.
- **Ringkasan Akun & Tab:** `Profil Dasar` · `Keamanan Akun` · `Preferensi Notifikasi`.
- **Pengaturan Profil Dasar:** Nama Lengkap, Email *(read-only, dikelola Admin)*, Nama Usaha UMKM, Nomor WhatsApp, Bidang Usaha.
- **Keamanan & Preferensi:** Form Ubah Password + Toggle Notifikasi In-App & Email (SMTP).

### C. Notifikasi (`/notifikasi` & Dropdown Lonceng)
- **In-App Popover (Navbar):** Header `"Notifikasi"` + `"Tandai semua dibaca"`, tab `Semua` / `Belum Dibaca`, preview notifikasi terbaru dengan dot `#23A8E0`, tautan `"Lihat Semua Notifikasi →"`.
- **Halaman Pusat Notifikasi:** Filter (`Semua`, `Forum Diskusi`, `Kelas & Materi`, `Pengumuman`), daftar riwayat terkelompok (`Hari Ini`, `Kemarin`), dan aksi cepat.

### D. Artikel & Berita Publik (`/artikel` & `/artikel/:slug`)
- **Daftar Artikel (Guest Access):** Navbar Guest (`ARTIKEL` aktif, tombol `Masuk`), Search Bar, Filter Kategori (`Semua Artikel`, `Tips Keamanan`, `Berita Program`, `Pengumuman`), 1 Featured Article, Grid Artikel, & Pagination.
- **Detail Artikel (Guest Access):** Breadcrumb, Kategori, Judul, Metadata Penulis (*Content Creator — STEI ITB*), Cover Visual, Body Artikel terstruktur + Callout Tips UMKM, Artikel Terkait (3 kartu), & CTA Login.
