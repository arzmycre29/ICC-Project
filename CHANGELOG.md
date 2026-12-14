# Changelog — ITB Cyber Clinic (Live Figma & HTML Preview)

Seluruh perubahan besar pada desain Live Figma (`xpwqs9FH2GgmG9ll0XMTS9`), Design System (`DESIGN.md` & `00-design-system/tokens.json`), dan `04-html-preview/` dicatat per versi di sini serta disinkronkan dengan section **Patch Notes & Version History (Live)** di halaman `Concept Planning` Figma.

---

## [v1.4.0] — 2026-12-14
### ✨ Added
- **08c · Video Viewer (`Row_08c_VideoViewer`, 3 Viewport):** Player embed 16:9 `YouTube Unlisted • STEI ITB` (`HD 1080p`, scrubber Clinic Teal, `Ringkasan Poin Penting Video`, & kartu `Materi Terkait Lainnya`).
- **09c · Ruang Kelas Tab Diskusi Terkait (`Row_09c_RuangKelas_Diskusi`, 3 Viewport):** Daftar thread forum kelas + tombol `+ Tanya di Forum` + Sidebar `Assessment & Kuis Kelas` & `Butuh Bantuan Mentor?`.
- **09d · Ruang Kelas Mode Pengampu (`Row_09d_RuangKelas_Pengampu`, 3 Viewport):** User Chip Mentor (`Dr. Rina Wijaya`), banner `Mode Pengampu (Mentor)` + `+ Tambah Modul`, dan Tab 3 `Peserta & Log Progres (48)`.
- **Detailed 01 `Block_5`:** Overlay **Video Viewer Maximized / Fullscreen Mode** (Desktop `1080×608` 16:9 & Mobile Landscape `520×292` 16:9 dengan CC Bahasa Indonesia & kontrol `-10s / ❚❚ / +10s`).
- **Detailed 02 `Block_FilterForum_Sheet`:** Komponen **Bottom Sheet Filter Forum Diskusi (`358px`)** berisi Sub-Forum Master Data, Prefix, & Status.

### 🎨 Improved
- **Upgrade UX Filter Responsif (Tablet & Mobile):**
  - `08a` Katalog Materi, `09a` Daftar Kelas, & `01` Landing Page Preview Materi diubah menjadi **2 Dropdown sejajar** (`FORMAT`/`TOPIK`, `STATUS`/`BATCH`).
  - `07` Manajemen Akun Mobile diubah dari 3 baris pill menjadi **2 Dropdown** (`ROLE` & `STATUS`, hemat `41px`).
  - `06` Forum Diskusi Tablet & Mobile diubah menjadi bar ringkas **`Urutkan: Terbaru ▾` + `⚙ Filter Topik (1)`** (hemat `130px` Tablet / `167px` Mobile).
- **Thumbnail `08a` Katalog Materi:** Aspek rasio dikunci ke **`16:9`** dengan preview PDF & Video tepat di tengah (`ThumbCenterStage`).
- **Standarisasi `ProfileSummaryCard` (`11`, `12`, `13`):** Seluruh 27 kartu dikloning identik pixel-per-pixel dari model `07 — Super Admin` (`56/50/72px` avatar, tombol `r=10px, h=28px`, Tablet 2-baris dengan divider, Mobile full-width status & CTA).
- **Rich-Text Editor Toolbar (`13` Content Creator):** Dibangun toolbar asli (`H2`, `B`, `I`, `• List`, `1. Num`, `Callout Tips UMKM`, `Sisipkan Gambar`).

### 🔒 RBAC & Cleanup
- `Row_10b_QuizBuilder` dipindahkan dari `10 — Kuis` (`Col 03 UMKM`) ke `11 — Mentor` (`Col 05`).
- Tab `Peserta & Log Progres` dihapus dari layar UMKM (`09b`) & Guest diarahkan otomatis ke `login.html` saat mengakses `kelas.html` / `kelas-detail.html`.
- Penghapusan 18 node breadcrumb (`Beranda / ...`) di `08`–`10` serta pembersihan 100% orphan node, `HUG + SPACE_BETWEEN`, & sinkronisasi `Product Flow Tracker` + `Knowledge Graph`.

---

## [v1.3.0] — 2026-12-14
### ✨ Added & Fixed
- **Audit Masal Live Figma (Tahap 1–3 & Round 2):**
  - Perbaikan clipping teks deskripsi pada **90/90** klon footer & standarisasi **102/102 Footer** ke versi canonical `06` (bebas fill `#FFFFFF opacity:0`).
  - Penyelarasan warna **Role Badge** sesuai `DESIGN.md` (**Super Admin = Amber**, **UMKM = Sky**, **Cyber Guardian = Teal**, **Mentor = Blue**, **Content Creator = Purple**) di Figma & `components.css`.
  - Sinkronisasi penuh **Provisioning Akun Nomor HP & WhatsApp (`wa.me`)** — 0 sisa copy `SMTP` / `Email Akun` di Figma & `04-html-preview/`.
  - Penambahan token Lightbox (`--color-slate-800`, `--color-slate-700`, `--color-slate-400`) ke `tokens.json`, `DESIGN.md`, & `tokens.css`.
  - Penambahan kartu `Keamanan Akun & Password` + `Preferensi Notifikasi (In-App & WhatsApp)` pada Profil Default `11`, `12`, & `13`.

---

## [v1.2.0] — 2026-12-07
- Promosi file FigCraft v2 tersinkronisasi Design System (`DESIGN.md` & `tokens.json`) + `audit-tokens.ps1` (`0 violations`).

## [v1.1.0] — 2026-12-03
- Penambahan Page 06 Modals/Overlays Kit, Lightbox, Pagination, & sinkronisasi HTML Preview.

## [v1.0.0] — 2026-12-01
- Rilis awal Fondasi Publik (`01`–`06`), Panel Super Admin (`07`), dan Design System v1.0.
