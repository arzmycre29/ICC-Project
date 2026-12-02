# 02 — Eksekusi UI/UX Landing Page (FigCraft)

- **File FigCraft:** `02-landing-page/assets/itb-cyber-clinic-landing.figcraft`
- **Tool:** FigCraft (`D:\ArtCraft\FigCraft\figcraft.exe` & `figcraft-cli.exe`)
- **Referensi PIC:** `02-landing-page/assets/ref-pic-landing-page.jpg`
- **Logo Final:** `01-logo/assets/chosen/logo - d - side title A.png` *(dan varian lainnya di folder `chosen/`)*
- **Status:** `Completed (v1) — Ready for Review PIC/Klien`

---

## 1. Mini Design System (Disinkronkan dengan Logo Final)

- **Color Tokens:**
  - Background Utama: `#FFFFFF` / `#F8FAFC` (Slate 50)
  - Surface / Card: `#FFFFFF` dengan border `#E2E8F0` dan shadow halus
  - Deep Indigo / Navy (Primary Dark & Footer): `#1F2458`
  - Royal Cobalt (Secondary Brand): `#244092`
  - STEI Ocean Blue (Primary CTA & Accent): `#0E76BC`
  - Bright Cyber Cyan (Badge & Highlight): `#23A8E0`
  - Clinic Teal (Status Aman / Selesai / Progres): `#0FB5A4`
  - Text Primary: `#0F172A` / `#1F2458`
  - Text Secondary: `#475569`
- **Typography (Font Bawaan FigCraft):**
  - Heading: `Poppins` atau `Montserrat` (Bold / ExtraBold)
  - Body & UI: `Inter` (Regular / Medium / SemiBold)
- **Layout Grid (3 Viewport Wajib):**
  - **Desktop (`1440px`):** Container `1200px`, 12 columns, gutter `24px`
  - **Tablet (`768px`):** Container `704px` (padding `32px`), 8 columns, gutter `20px`
  - **Mobile (`390px`):** Container `350px` (padding `20px`), 4 columns, gutter `16px`

---

## 2. Struktur Page & Frame di FigCraft

- **Page 1 — Design System & Assets:**
  - Color styles, Text styles, Logo Lockup (`chosen/`), dan **Redraw Ilustrasi Hero Flat Vector** (2 karakter Cyber Guardian/UMKM + laptop dashboard keamanan + perisai & gembok, konsisten dengan palet `#1F2458` / `#0E76BC` / `#23A8E0`).
- **Page 2 — Opsi A (Minimal Polish — Setia PIC):**
  - Frame `Opsi A - Desktop (1440px)`
  - Frame `Opsi A - Tablet (768px)`
  - Frame `Opsi A - Mobile (390px)`
- **Page 3 — Opsi B (Enhanced Proper — Full RD `v261122`):**
  - Frame `Opsi B - Desktop (1440px)`
  - Frame `Opsi B - Tablet (768px)`
  - Frame `Opsi B - Mobile (390px)`

---

## 3. Komponen Inti yang Disiapkan di FigCraft

- [x] **Navbar** (Desktop, Tablet compact/hamburger, Mobile hamburger; state Guest `Masuk / Daftar` + preview ikon Lonceng Notifikasi)
- [x] **Badge Afiliasi** (`STEI ITB × The Asia Foundation`)
- [x] **Hero Search Bar** + **Quick-Search Topic Chips** (untuk Opsi B)
- [x] **Hero Flat Vector Illustration** (redraw rapi di FigCraft agar tajam di semua resolusi)
- [x] **4 Pillar Quick-Access Cards** (`Materi PDF & Video`, `Kelas & Kuis`, `Forum Diskusi`, `Artikel & Berita`)
- [x] **Filter Kategori & Format Bar** (`Semua`, `PDF`, `Video`, + kategori topik untuk Materi & Artikel)
- [x] **Materi Card** (Thumbnail/Emblem + Badge PDF/Video + Kategori + Judul + CTA)
- [x] **Highlight Kelas & Cyber Guardian Block** (alur kelas, kuis skor otomatis, peran mentor ITB)
- [x] **Forum Thread Preview Card** (judul topik, cuplikan, jumlah balasan, badge `Dijawab Mentor`)
- [x] **Artikel / Berita Card** (kategori, tanggal, judul, ringkasan)
- [x] **CTA Banner & Footer** (versi ringkas Opsi A & versi proper Opsi B)

---

## 4. Checklist Eksekusi

- [x] Siapkan Design Tokens, komponen dasar, dan redraw ilustrasi Hero di FigCraft
- [x] Susun **Opsi A (Minimal Polish)** untuk Desktop (`1440px`), Tablet (`768px`), & Mobile (`390px`)
- [x] Susun **Opsi B (Enhanced Proper)** untuk Desktop (`1440px`), Tablet (`768px`), & Mobile (`390px`)
- [x] Cek konsistensi kontras warna, responsivitas layout, dan ketajaman vektor
- [x] Render preview PNG semua page & frame ke `02-landing-page/assets/` untuk review klien/PIC
