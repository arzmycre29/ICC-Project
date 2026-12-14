# ITB Cyber Clinic — Page Flow, Relasi Antar Halaman, & Audit Missing Parts

> **Tanggal Audit:** 7 Desember 2026  
> **Sumber Data:**
> 1. Live Figma File: **ITB Cyber Clinic** (`fileKey: xpwqs9FH2GgmG9ll0XMTS9`, halaman `Concept Page` & `Detailed Page Component etc`)
> 2. Spesifikasi Produk: [00-brief/project-brief.md](project-brief.md) (RD `v261122` + Update PIC 6 Role)
> 3. Implementasi Preview: `04-html-preview/` (`index.html`, `login.html`, `aktivasi.html`, `lupa-password.html`, `profil.html`, `notifikasi.html`, `artikel.html`, `artikel-detail.html`, `forum.html`, `forum-detail.html`)

---

## 1. Ringkasan Eksekutif

Saat ini fondasi visual, sistem 6 Role (RBAC), halaman publik utama, forum, dan profil UMKM + Super Admin sudah terbangun sangat rapi di Figma. Namun karena pengerjaan dilakukan per modul secara terpisah, ditemukan **5 kelompok celah utama (*missing parts*)**:

1. **Master Data Hardcoded (Tidak Ada Settingan di Admin):** Kategori Sub-Forum, Prefix Forum, Kategori Artikel, Kategori Topik Materi, dan Daftar Batch/Gelombang muncul di dropdown/filter pengguna, tetapi **belum memiliki menu pengelolaan** di panel Super Admin.
2. **2 Pilar Utama RD `v261122` Belum Punya Halaman di Figma:** Menu `MATERI` (Katalog + PDF/Video Viewer) dan `KELAS` (Ruang Kelas + Kuis/Assessment + Hasil Skor) sudah ada di Navbar & CTA, tetapi halamannya **belum di-generate** (dead-end).
3. **3 dari 5 Role Belum Punya Frame Profil & Sub-Page di Figma:** `Concept Page` baru memiliki frame untuk **UMKM** (2 sub-pages) dan **Super Admin** (4 sub-pages). Role **Mentor**, **Cyber Guardian**, dan **Content Creator** (6 sub-pages) belum di-generate di `Concept Page`.
4. **Sub-Flow Operasional Terputus:** Tombol aksi sudah ada (seperti `Kelola` kelas untuk enrollment UMKM, `+ Tulis Artikel Baru` / `Edit`, `Kelola Materi`, link reset password step-2), tetapi layar tujuannya belum didesain.
5. **Halaman Bantuan, Error States, & Inkonsistensi Minor:** Link footer (`Panduan Akses Akun`, `Kebijakan Privasi`, `Hubungi Admin`), halaman `403/404`, hasil Global Search, serta perbedaan kecil antara Figma dan HTML preview.

---

## 2. Inventaris Halaman di Figma Saat Ini

### A. Halaman `Concept Page` (7 Section Ter-generate)

| No | Section di Figma | Cakupan Layar | Viewport | Status |
|---|---|---|---|---|
| 01 | `01 — Landing Page` | Beranda publik (Hero + Search, 4 Pilar, Preview Materi, Preview Kelas, Preview Forum, Preview Artikel, Footer) | Desktop, Tablet, Mobile | ✅ Ada |
| 02 | `02 — Auth (Login, Aktivasi, Reset)` | Login (Single Portal 6 Role), Aktivasi Akun / Set Password Awal, Lupa Password (Request Email SMTP) | Desktop, Tablet, Mobile | ⚠️ Kurang Step 2 Reset PW & Token Expired |
| 03 | `03 — Profil Pengguna` | Profil Default **UMKM** (3 tab: Profil Dasar, Keamanan, Notifikasi) + 2 Sub-Page (`Kelas & Progres Saya`, `Pertanyaan Forum Saya`) | Desktop, Tablet, Mobile | ✅ Ada (khusus UMKM) |
| 04 | `04 — Notifikasi` | In-App Notification Popover (Navbar Bell) + Halaman Pusat Notifikasi (`/notifikasi`) | Desktop, Tablet, Mobile | ✅ Ada |
| 05 | `05 — Artikel & Berita (Public)` | Daftar Artikel (`/artikel`) + Search/Filter Kategori + Detail Artikel (`/artikel/:slug`) | Desktop, Tablet, Mobile | ✅ Ada |
| 06 | `06 — Forum Diskusi` | Daftar Thread (`/forum`), Detail Thread (`/forum/:id`) + Quote Reply, Modal `+ Buat Thread Baru`, Forum Component Kit | Desktop, Tablet, Mobile | ⚠️ Kategori/Prefix hardcoded |
| 07 | `07 — Super Admin (Profil & 4 Sub-Pages)` | Profil Default **Super Admin** + 4 Sub-Page (`Manajemen Akun` + Modal Tambah Akun, `Kelola Kelas`, `Moderasi Forum`, `Kelola Artikel`) | Desktop, Tablet, Mobile | ⚠️ Kurang Pengaturan Master Data & Detail Kelola Kelas |

### B. Halaman `Detailed Page Component etc` (3 Section Overlay & Kit)

| No | Section di Figma | Komponen / Modal yang Sudah Ada |
|---|---|---|
| 01 | `01 — Global Feedback Kit & Shared Modals` | Toast Notifications (Success/Info/Error), Empty State Cards, Modal `+ Tambah Materi / Kuis` (Mentor & Cyber Guardian), Navbar User Dropdown, Ringkasan Arsitektur 5 Role |
| 02 | `02 — Forum Lightbox & Moderation Dialogs` | Lightbox Preview Lampiran Foto (Sensor Aktif + tombol `Laporkan ke Admin`), Dialog Hapus Thread/Komentar (dengan alasan moderasi), Dialog Nonaktifkan Akun |
| 03 | `03 — Super Admin Modals` | Modal `+ Buat Kelas Baru`, Modal `Edit Akun & Ubah Role` (termasuk Kirim Reset Password SMTP) |

---

## 3. Peta Flow & Hubungan Antar Halaman Saat Ini

### 3.1 Arsitektur Navigasi Global & Titik Buntu (*Dead Ends*)

```mermaid
flowchart TD
    %% Public Entry
    LP["01. Landing Page (/)"]
    LOGIN["02a. Login (/login)"]
    AKT["02b. Aktivasi Akun (/aktivasi)"]
    RESET1["02c. Lupa Password - Input Email (/lupa-password)"]
    RESET2["MISSING: Set Password Baru (/reset-password?token=...)"]

    %% Core Modules
    MATERI["MISSING: Katalog Materi (/materi) & PDF/Video Viewer"]
    KELAS["MISSING: Daftar & Ruang Kelas (/kelas, /kelas/:id)"]
    KUIS["MISSING: Kuis Interaktif & Hasil Skor (/kelas/:id/kuis/:qid)"]
    FORUM["06a. Daftar Forum (/forum)"]
    FORUM_D["06b. Detail Thread (/forum/:id)"]
    ARTIKEL["05a. Daftar Artikel (/artikel)"]
    ARTIKEL_D["05b. Detail Artikel (/artikel/:slug)"]
    SEARCH["MISSING: Hasil Pencarian Global (/search)"]

    %% Authenticated Shared
    NOTIF["04. Pusat Notifikasi (/notifikasi) + Popover Lonceng"]
    PROFIL["03/07. Profil & Workspace per Role (/profil)"]

    %% Landing connections
    LP -->|"Navbar: Masuk / CTA Login"| LOGIN
    LP -->|"Hero Search (saat ini cuma filter 3 card)"| SEARCH
    LP -->|"Navbar: MATERI / Lihat Semua Materi"| MATERI
    LP -->|"Navbar: KELAS / Jelajahi Kelas"| KELAS
    LP -->|"Navbar: FORUM / Card Forum"| FORUM
    LP -->|"Navbar: ARTIKEL / Semua Artikel"| ARTIKEL

    %% Auth flows
    LOGIN -->|"Lupa Password?"| RESET1
    RESET1 -.->|"Link Email SMTP"| RESET2
    RESET2 -.->|"Sukses"| LOGIN
    LOGIN -->|"Sukses Login (5 Role)"| PROFIL
    AKT -->|"Aktivasi Sukses"| PROFIL

    %% Content flows
    ARTIKEL --> ARTIKEL_D
    FORUM --> FORUM_D
    FORUM -->|"Modal + Buat Thread"| FORUM
    FORUM_D -->|"Klik Gambar"| LB["Lightbox Foto + Laporkan"]
    KELAS -.-> KUIS

    %% Profile & Notifications
    PROFIL <--> NOTIF
    NOTIF -->|"Klik Notif Forum"| FORUM_D
    NOTIF -->|"Klik Notif Kelas/Kuis"| KELAS
    NOTIF -->|"Klik Notif Pengumuman"| ARTIKEL_D

    %% Styling missing nodes
    style MATERI fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
    style KELAS fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
    style KUIS fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
    style RESET2 fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
    style SEARCH fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
```

### 3.2 Relasi Role Workspace (`/profil`) ke Fitur Utama

```mermaid
flowchart LR
    PROF["/profil (3 Tab Default Seragam:<br/>Profil Dasar · Keamanan · Notifikasi)"]

    subgraph UMKM ["UMKM (Ada di Figma)"]
        U1["Kelas & Progres Saya"] -->|"'Lanjutkan Materi' (BUNTU)"| M_KLS["MISSING: Ruang Kelas"]
        U2["Pertanyaan Forum Saya"] -->|"+ Buat / Klik Thread"| F_D["Forum & Detail Thread"]
    end

    subgraph ADMIN ["Super Admin (Ada di Figma)"]
        A1["Manajemen Akun"] -->|"Modal Tambah & Edit"| A1M["Kirim Email Aktivasi -> /aktivasi"]
        A2["Kelola Kelas"] -->|"+ Buat Kelas (Ada)<br/>Tombol 'Kelola' (BUNTU)"| M_ENROLL["MISSING: Detail Kelas &<br/>Enrollment Peserta UMKM"]
        A3["Moderasi Forum"] -->|"Sematkan / Kunci / Hapus"| F_D
        A4["Kelola Artikel"] -->|"+ Tulis / Edit (BUNTU di Figma)"| M_ED["MISSING: Editor Artikel"]
        A5["MISSING: Pengaturan & Master Data"] -.->|"Harusnya mengatur"| M_CAT["Kategori Forum, Prefix,<br/>Kategori Artikel, Topik Materi, Batch"]
    end

    subgraph MENTOR ["Mentor (BELUM ADA di Figma Concept Page)"]
        MN1["Kelas & Materi Ampuan"] -->|"+ Tambah Materi/Kuis"| M_QB["Modal Ada, tapi Quiz Builder &<br/>List Materi Kelas MISSING"]
        MN2["Progres Peserta"] -->|"Klik Peserta (BUNTU)"| M_LOG["MISSING: Detail Log Aktivitas & Skor"]
    end

    subgraph GUARDIAN ["Cyber Guardian (BELUM ADA di Figma Concept Page)"]
        CG1["Kelas Dampingan"] --> M_QB
        CG2["Antrean Forum"] -->|"Jawab Sekarang"| F_D
    end

    subgraph CREATOR ["Content Creator (BELUM ADA di Figma Concept Page)"]
        CC1["Kelola Artikel"] --> M_ED
        CC2["Draft & Publikasi"] --> M_ED
    end

    PROF --> UMKM
    PROF --> ADMIN
    PROF --> MENTOR
    PROF --> GUARDIAN
    PROF --> CREATOR

    style A5 fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
    style M_KLS fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
    style M_ENROLL fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
    style M_ED fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
    style M_CAT fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
    style M_LOG fill:#FEF2F2,stroke:#EF4444,stroke-dasharray: 5 5
```

### 3.3 Matriks Akses 6 Role vs Halaman

| Halaman / Modul | Guest | UMKM | Mentor | Cyber Guardian | Content Creator | Super Admin | Status Figma |
|---|---|---|---|---|---|---|---|
| Landing Page (`/`) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ Ada |
| Auth (`/login`, `/aktivasi`, `/lupa-password`) | ✅ | — | — | — | — | — | ⚠️ Kurang Reset Step 2 |
| Pusat Artikel (`/artikel`, `/artikel/:slug`) | ✅ Baca | ✅ Baca | ✅ Baca | ✅ Baca | ✅ Baca + Kelola | ✅ Baca + Kelola | ✅ Ada (Public) |
| Forum Diskusi (`/forum`, `/forum/:id`) | 👁️ Preview | ✅ Buat/Balas | ✅ Balas (Verified) | ✅ Balas (Verified) | ✅ Baca/Balas | ✅ Moderasi Full | ✅ Ada |
| Notifikasi (`/notifikasi` & Bell) | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ Ada |
| Katalog Materi (`/materi`) & Viewer | 👁️ List | ✅ Unduh/Tonton | ✅ Kelola | ✅ Kelola | 👁️ | ✅ Full | ❌ **Belum Ada** |
| Kelas & Ruang Belajar (`/kelas/:id`) | ❌ | ✅ Ikut | ✅ Ampu | ✅ Dampingi | ❌ | ✅ Kelola | ❌ **Belum Ada** |
| Kuis & Skor Otomatis | ❌ | ✅ Kerjakan | ✅ Buat/Lihat Skor | ✅ Buat/Lihat Skor | ❌ | ✅ Full | ❌ **Belum Ada** |
| Profil & Sub-Pages Role (`/profil`) | ❌ | ✅ (2 sub) | ❌ (Belum di Figma) | ❌ (Belum di Figma) | ❌ (Belum di Figma) | ✅ (4 sub) | ⚠️ Baru 2/5 Role |
| Pengaturan Master Data & Sistem | ❌ | ❌ | ❌ | ❌ | ❌ (Kat. Artikel?) | ❌ **Belum Ada** | ❌ **Belum Ada** |

---

## 4. Audit Detail: Missing Parts & Celah Arsitektur

### Kategori 1 — Master Data Hardcoded Tanpa Halaman Pengaturan (Prioritas P0 — Kritis)

Ini adalah akar masalah dari komplain *"ada dropdown/kategori di halaman depan, tapi tidak bisa disetting dari halaman Admin"*.

| # | Data yang Muncul di UI | Lokasi Muncul | Masalah Saat Ini | Solusi yang Dibutuhkan |
|---|---|---|---|---|
| **1.1** | **Kategori Sub-Forum** | Filter Forum (`forum.html`, Figma `06`) & Modal `+ Buat Thread Baru` | Hardcoded (`Keamanan WhatsApp`, `Media Sosial`, `Transaksi & QRIS`, `Perangkat Kasir`, dll.). Tidak ada CRUD di Admin. | Tambah manajemen **Kategori Sub-Forum** (Tambah, Edit nama/slug/deskripsi, Urutan, Aktif/Nonaktif, & opsi *"Hanya Admin"* untuk kategori `Pengumuman`) di Super Admin. |
| **1.2** | **Prefix Topik Forum** | Modal `+ Buat Thread Baru` (`[Tanya]`, `[Diskusi]`, `[Share]`) & Thread `[Info]` | Hardcoded & tidak ada pembeda izin (siapa yang boleh pakai `[Info]`?). | Jadikan konfigurasi di **Pengaturan Forum** (nama prefix, warna badge, dan izin role pemakai — misal `[Info]` khusus Admin/Mentor). |
| **1.3** | **Kategori Artikel & Berita** | Landing Page, `/artikel`, & Form Editor Artikel (`Tips Keamanan`, `Berita Program`, `Pengumuman`) | Hardcoded. Padahal di RD `v261122`, Content Creator bertugas *"mengelola kategori artikel"*. | Tambah tab/modal **Kelola Kategori Artikel** di sub-page `Kelola Artikel` (bisa diakses Super Admin & Content Creator). |
| **1.4** | **Kategori Topik Materi** | Filter Materi Landing Page (`Keamanan Akun`, `Anti-Phishing`, `Transaksi & POS`) & Modal `+ Tambah Materi / Kuis` | Hardcoded di 2 tempat berbeda tanpa sumber master data. | Tambah **Kategori Topik Materi** di Pengaturan Master Data Super Admin (atau di manajemen kurikulum). |
| **1.5** | **Master Batch / Gelombang** | Modal `+ Buat Kelas Baru` (`Batch 1 — 2026`, `Batch 2 — 2026`) & Profil Cyber Guardian | Dropdown batch hardcoded; tidak ada cara membuka Batch 3 atau menutup Batch 1. | Tambah manajemen **Batch / Gelombang Program** (Nama batch, periode mulai–selesai, status Aktif/Arsip) di Super Admin. |
| **1.6** | **Pengaturan Sistem & Info Klinik** | Box `Etika Konsultasi Aman`, Banner Privasi Forum, Info "Hubungi Koordinator" di Login/Footer | Teks statis di banyak tempat; RD `v261122` menyebut Super Admin memiliki **konfigurasi sistem**. | Tambah tab **`Pengaturan Sistem`** di Super Admin (kontak koordinator/WhatsApp, teks etika forum, konfigurasi SMTP/sender name, toggle akses Guest di Forum). |

---

### Kategori 2 — Halaman Utama (Core Pages) Belum Di-generate di Figma (Prioritas P0 — Kritis)

| # | Halaman yang Hilang | Referensi Link / Pemicu yang Sudah Ada | Elemen Wajib di Halaman |
|---|---|---|---|
| **2.1** | **Pusat Materi (`/materi`) & Detail Viewer** | Navbar `MATERI`, tombol `Lihat Semua Materi →`, tombol `Unduh PDF` / `Tonton Video` | Search, Filter Format (PDF/Video) + Filter Topik (dinamis dari Master Data), Card list lengkap, Pagination, serta **Detail/Viewer** (PDF preview + tombol download, Video embed YouTube Unlisted/Vimeo + ringkasan + link ke kelas terkait). |
| **2.2** | **Daftar Kelas (`/kelas`) & Ruang Kelas (`/kelas/:id`)** | Navbar `KELAS`, `Jelajahi Program Kelas`, tombol `Lanjutkan Kelas` / `Lanjutkan Materi →` di Profil UMKM | Daftar kelas diikuti/tersedia, **Ruang Kelas** (header kelas + info Mentor & Cyber Guardian + progress bar + daftar modul terurut PDF/Video/Kuis dengan status checklist selesai + tombol diskusi kelas). |
| **2.3** | **Kuis / Assessment & Hasil Skor Otomatis** | Pilar #2 RD `v261122`, Preview Kuis di Landing Page, tab `Kuis Otomatis` di Modal Tambah Materi | 3 layar wajib: **(a) Quiz Builder** (Mentor/Guardian tambah soal pilihan ganda, opsi A–D, kunci jawaban, skor lulus), **(b) Quiz Runner** (UMKM mengerjakan soal + indikator nomor soal + submit), **(c) Hasil Skor Otomatis** (nilai, status lulus/ulang, pembahasan singkat, tercatat ke log aktivitas). |
| **2.4** | **Profil & 6 Sub-Pages: Mentor, Cyber Guardian, Content Creator** | Sudah tercantum di `MultiRoleComponentShowcase` Figma & `profil.html` (JS), tetapi **belum ada frame-nya** di `Concept Page` Figma | Generate frame 3 breakpoint untuk: **Mentor** (Profil + `Kelas & Materi Ampuan` + `Progres Peserta`), **Cyber Guardian** (Profil + `Kelas Dampingan` + `Antrean Forum`), **Content Creator** (Profil + `Kelola Artikel` + `Draft & Publikasi`). |

---

### Kategori 3 — Sub-Flow Operasional yang Putus di Tengah Jalan (Prioritas P1 — Tinggi)

| # | Titik Awal (Sudah Ada) | Bagian yang Putus / Hilang | Dampak Jika Tidak Dibuat |
|---|---|---|---|
| **3.1** | `Super Admin → Kelola Kelas` → tombol **`Kelola`** | Belum ada halaman/modal **Detail Kelola Kelas** untuk: **(a) Enrollment / Unenroll peserta UMKM** (pilih peserta atau import batch), **(b) Edit detail kelas & ganti Mentor/Guardian**, **(c) Ubah status Draft/Aktif/Arsip**. | Admin bisa bikin kelas, tapi **tidak ada cara memasukkan UMKM ke dalam kelas**! |
| **3.2** | `Admin / Content Creator → Kelola Artikel` → **`+ Tulis Artikel Baru`** & **`Edit`** | Belum ada desain **Editor Artikel Lengkap** di Figma (field Judul, Slug, Kategori dinamis, Upload Cover Image, Excerpt, Rich-Text Editor + Callout Tips UMKM, Status Draft/Terbit/Terjadwal + Date-Time Picker, tombol Preview & Hapus). | Content Creator tidak punya tampilan kerja utama untuk publikasi & penjadwalan artikel. |
| **3.3** | `Mentor / Guardian → Kelas Ampuan` → tombol **`Kelola Materi`** | Belum ada layar **Daftar & Urutan Modul per Kelas** (edit/hapus/reorder materi & kuis yang sudah dialokasikan ke kelas). | Materi yang sudah di-upload lewat modal tidak bisa diedit, dihapus, atau diatur urutannya. |
| **3.4** | `Mentor → Progres Peserta` | Belum ada **Detail Log Aktivitas Peserta** saat nama UMKM diklik (materi mana yang sudah dibuka/unduh, timestamp aktivitas, detail skor per kuis). | RD `v261122` mensyaratkan *log aktivitas & pemantauan progres* — saat ini baru ringkasan persentase. |
| **3.5** | `Auth → Lupa Password` & `Aktivasi Akun` | Belum ada layar **Reset Password Step 2** (form masukkan password baru setelah klik link dari email SMTP) serta state **Token Expired / Invalid** (untuk aktivasi maupun reset). | Alur lupa password berhenti di pesan "email terkirim" tanpa halaman ganti password. |
| **3.6** | `Forum → Detail Thread` & `Admin → Moderasi Forum` | 1. Belum ada tombol **Laporkan Thread / Komentar** di post utama & balasan (saat ini `Laporkan ke Admin` hanya ada di dalam Lightbox foto).<br>2. Belum ada aksi **Edit / Hapus** untuk thread/balasan milik sendiri.<br>3. Belum ada kejelasan flow **Tandai Jawaban Terverifikasi** (otomatis untuk Mentor/Guardian atau bisa di-toggle) & state setelah **`Tandai Selesai`**.<br>4. Di `Admin → Moderasi Forum`, belum ada tombol **Lihat Thread** dan **Tolak Laporan / Tandai Aman** (hanya ada Sematkan/Kunci/Hapus).<br>5. Modal Buat Thread khusus **Admin** belum menampilkan opsi prefix `[Info]` & kategori `Pengumuman` + checkbox `Sematkan (Sticky)`. | Moderasi laporan tidak lengkap, user tidak bisa melaporkan komentar spam teks, dan Admin tidak punya flow buat pengumuman sticky. |
| **3.7** | `Super Admin → Manajemen Akun` | 1. Belum ada filter status (`Aktif` / `Menunggu Aktivasi` / `Nonaktif`) & tombol **Aktifkan Kembali** untuk akun yang sudah dinonaktifkan.<br>2. Belum ada opsi **Import Akun Massal (CSV/Excel)** untuk onboarding puluhan/ratusan UMKM per batch. | Jika satu batch berisi 50–100 UMKM, Admin harus input manual satu-per-satu. |

---

### Kategori 4 — Halaman Bantuan, Pencarian Global, & System Edge States (Prioritas P2 — Sedang)

| # | Item | Pemicu di Desain Saat Ini | Catatan |
|---|---|---|---|
| **4.1** | **Hasil Pencarian Global (`/search`)** | Hero Search Bar di Landing Page: *"Cari materi pelatihan, artikel, atau topik forum..."* | Saat ini di preview hanya memfilter 3 kartu materi di Landing Page. Perlu halaman hasil pencarian bertab (`Semua`, `Materi`, `Artikel`, `Forum`). |
| **4.2** | **Halaman Statis / Bantuan Footer** | Footer di semua halaman: `Panduan Akses Akun`, `Kebijakan Privasi & SSL`, `Hubungi Admin Klinik`, `Tentang Program` | Sangat penting khususnya **`Panduan Akses Akun` & `Hubungi Admin Klinik`**, karena tidak ada registrasi mandiri — UMKM baru butuh panduan jelas bagaimana cara didaftarkan ke program. |
| **4.3** | **Error & Access Control States** | Sistem 6 Role (RBAC) + fitur Nonaktifkan Akun | Perlu template desain: **`404 Halaman Tidak Ditemukan`**, **`403 Akses Ditolak`** (saat role membuka halaman yang bukan haknya), dan **Banner Error Login `Akun Dinonaktifkan`**. |

---

### Kategori 5 — Inkonsistensi Minor Antara Figma vs HTML Preview (`04-html-preview`)

1. **Kategori Forum Tidak Sinkron:**
   - Figma `ForumList_desktop`: `Semua Topik · Keamanan WhatsApp · Media Sosial · Transaksi & QRIS · Perangkat Kasir · Phishing & Penipuan`
   - HTML `forum.html`: `Semua Topik · Keamanan WhatsApp · Media Sosial · Transaksi & QRIS · Perangkat Kasir · Pengumuman`
   - Modal Buat Thread (Figma & HTML): hanya 4 kategori (tanpa `Phishing & Penipuan` dan tanpa `Pengumuman`).
2. **Tombol `Buka Forum Diskusi →` di Landing Page (`index.html`):** masih mengarah ke `login.html`, padahal `forum.html` sudah mendukung mode Guest Preview.
3. **Tombol `Edit` di `Admin → Manajemen Akun`:** sudah ada di Figma (terhubung ke Modal `Edit Akun & Ubah Role`), tetapi di `04-html-preview/js/pages.js` baru ada tombol `Reset PW` / `Kirim Ulang`.
4. **Sidebar `Navigasi Cepat` di Forum:** di Figma ada item `Thread Saya (2)`, sedangkan di `forum.html` hanya ada `Semua Diskusi Aktif` dan `Belum Dijawab Pendamping`.

---

## 5. Rekomendasi Urutan Perbaikan (Anti Miss-Direction)

Agar desain Figma, spesifikasi backend/database, dan frontend tetap 100% sinkron, berikut urutan eksekusi yang disarankan:

1. **Langkah 1 — Kunci Struktur Master Data & Tambah Tab `Pengaturan & Master Data` di Super Admin**
   - Tambahkan sub-menu ke-5 di `MENU KHUSUS ADMIN`: **`Master Data & Pengaturan`** (atau pecah jadi sub-tab di dalam modul masing-masing: *Kelola Kategori* di Moderasi Forum, *Kelola Kategori* di Kelola Artikel, *Kelola Batch* di Kelola Kelas, plus *Pengaturan Sistem*).
   - Tentukan daftar kategori awal yang **100% identik** di Landing Page, Forum, Artikel, dan Modal.
2. **Langkah 2 — Lengkapi 2 Pilar Produk yang Belum Ada di Figma**
   - Desain **Pusat Materi (`/materi`) & PDF/Video Viewer**.
   - Desain **Ruang Kelas (`/kelas`, `/kelas/:id`)** + **Kuis Interaktif (Quiz Builder, Quiz Runner, Hasil Skor)** + **Detail Kelola Kelas & Enrollment UMKM** di Super Admin.
3. **Langkah 3 — Lengkapi 3 Role Profil yang Belum Di-generate di Figma**
   - Generate frame 3 breakpoint untuk **Mentor**, **Cyber Guardian**, dan **Content Creator** (termasuk **Editor Artikel Lengkap** & **Detail Log Progres Peserta**).
4. **Langkah 4 — Tutup Celah Flow Kecil & Edge States**
   - Tambah **Reset Password Step 2** + state Token Expired.
   - Lengkapi aksi Forum (Laporkan komentar, Edit/Hapus milik sendiri, Modal Buat Thread khusus Admin, Tolak Laporan di Moderasi).
   - Tambah halaman **Panduan Akses Akun / Kontak**, **Global Search Results**, dan **403 / 404**.
