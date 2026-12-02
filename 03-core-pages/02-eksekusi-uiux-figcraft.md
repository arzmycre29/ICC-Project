# 02 — Eksekusi UI/UX Core Pages (FigCraft)

- **File FigCraft:** `03-core-pages/assets/itb-cyber-clinic-core-pages.figcraft`
- **Tool:** FigCraft (`D:\ArtCraft\FigCraft\figcraft.exe` & `figcraft-cli.exe`)
- **Design System Acuan:** Selaras 100% dengan `02-landing-page` (`#1F2458`, `#244092`, `#0E76BC`, `#23A8E0`, `#0FB5A4`, `Poppins` + `Inter`, logo `01-logo/assets/chosen/` & `logo-footer-white.png`)
- **Status:** `Completed (v3 — 5-Role Uniform Profile, 12 Sub-Pages, & Forum Diskusi) — Ready for Review`

## Struktur Page & Prototype Showcase Frame (Desktop 1440px, Tablet 768px, Mobile 390px)
- [x] **Page 1 — `01 Auth (Login, Aktivasi, Reset)`** (`Auth_Prototype_Frame`)
- [x] **Page 2 — `02 Profil Pengguna` (v3 — 5 Role Seragam: Profil Dasar, Keamanan, Notifikasi)** (`Profil_Prototype_Frame` → `preview-02-profil.png`)
- [x] **Page 2b — `02b Sub-Pages Profil (5 Role)` (12 Sub-Page Khusus Role × 3 Breakpoint)** (`ProfilSubPages_Prototype_Frame` → `preview-02b-profil-subpages.png`)
- [x] **Page 3 — `03 Notifikasi (Dropdown & Page)`** (`Notifikasi_Prototype_Frame`)
- [x] **Page 4 — `04 Artikel & Berita (Public)`** (`Artikel_Prototype_Frame`)
- [x] **Page 5 — `05 Forum Diskusi` (Daftar Thread, Detail + Quote Reply, Modal Buat Thread, & Component Kit)** (`Forum_Prototype_Frame` → `preview-05-forum.png`)
- [x] **Page 6 — `06 Modals, Overlays & Feedback Kit` (Modal Buat Kelas, Modal Tambah Materi/Kuis, Modal Edit Akun/Role, Dialog Konfirmasi Destruktif, Lightbox Lampiran Forum, Toast & Empty States)** (`ModalsKit_Prototype_Frame` → `preview-06-modals-kit.png`)

## Komponen Baru yang Ditambahkan
- [x] Navbar State **Logged-In** (Bell badge unread + Avatar + Role Badge + **User Menu Dropdown dengan Logout Desktop**) & Navbar **Guest** (`Masuk` only sesuai kebijakan akun Admin)
- [x] **Profil Multi-Role & Sidebar Modular:** 5 Variasi Header & Quick Action (`Super Admin`, `Mentor`, `Cyber Guardian`, `Content Creator`, `UMKM`), 3 Tab Default + Menu Khusus Role + tombol `Keluar dari Akun`, Tab **Manajemen Akun Admin** + **Modal Tambah Akun Baru** (terhubung ke SMTP `/aktivasi`)
- [x] Form Input, Password Input (+ toggle), Read-only Field (`Dikelola Admin`), Checkbox, & Switch Toggle
- [x] Notification Popover Card & Notification List Item (Unread vs Read)
- [x] Featured Article Card, Article Grid Card, Pagination, Article Detail Body + Callout Box
- [x] **Forum Diskusi Component Kit:** Prefix Chips (`[Tanya]`, `[Diskusi]`, `[Share]`, `[Info]`), Status Badges (`Menunggu Jawaban`, `Dijawab Mentor`, `Dijawab Cyber Guardian`, `Selesai`, `Disematkan`, `Terkunci`), Thread Card (Sticky/Default/Attachment/Last Reply), Verified Answer Highlight Card, Quote Reply Block, Reply Composer + Light Toolbar, Admin Moderation Popover, Locked/Privacy Banners, Modal Buat Thread Baru, & Opsional Guest Login Gate Card
