# ITB Cyber Clinic — Design System & Style Guide (`v1.0`)

> **Single Source of Truth** untuk seluruh desain **FigCraft** dan implementasi **HTML/CSS/Frontend** pada proyek **ITB Cyber Clinic** (STEI ITB × The Asia Foundation).
> Machine-readable tokens: [00-design-system/tokens.json](00-design-system/tokens.json) · CSS tokens: [04-html-preview/css/tokens.css](04-html-preview/css/tokens.css).

---

## 1. Brand Identity & Logo Rules

- **Header (Light Surface `#FFFFFF`):** Wajib memakai `04-html-preview/assets/BrandLogo.png` (atau `01-logo/assets/chosen/logo - d - side title A.png`), tinggi navbar `76px`, tinggi logo `36px–40px`.
- **Footer (Dark Surface `#1F2458`):** Wajib memakai `04-html-preview/assets/logo-footer-white.png` (monokrom putih murni langsung di atas background navy, **tanpa** kotak pill putih).
- **Favicon / Emblem Mark:** Gunakan `04-html-preview/assets/logo-plain.png`.
- **Clear Space:** Minimal `12px` di sekeliling logo. Dilarang mengubah proporsi, memiringkan, atau mengganti warna logo.

---

## 2. Color System

> **Aturan Keras:** Dilarang keras menuliskan kode warna `#HEX` baru di luar palet di bawah ini. Di CSS, seluruh warna **wajib** menggunakan `var(--color-*)` dari `tokens.css`.

### 2.1 Brand Colors
| Token CSS | JSON Key | Hex | Penggunaan |
| :--- | :--- | :--- | :--- |
| `--color-navy` | `brand.navy` | `#1F2458` | Primary dark, heading utama, footer background, active chip/tab |
| `--color-navy-hover` | `brand.navyHover` | `#171B44` | Hover state tombol/surface navy |
| `--color-cobalt` | `brand.cobalt` | `#244092` | Secondary brand gradient / accent |
| `--color-ocean` | `brand.ocean` | `#0E76BC` | Primary CTA, link default, focus ring, ikon aktif |
| `--color-ocean-hover` | `brand.oceanHover` | `#0B619B` | Hover state Primary CTA |
| `--color-cyan` | `brand.cyan` | `#23A8E0` | Highlight gradient, badge aksen, elemen ilustrasi |
| `--color-teal` | `brand.teal` | `#0FB5A4` | Status aman, progres selesai, jawaban terverifikasi |

### 2.2 Neutrals
| Token CSS | JSON Key | Hex | Penggunaan |
| :--- | :--- | :--- | :--- |
| `--color-white` | `neutral.white` | `#FFFFFF` | Card surface, navbar, modal, input background |
| `--color-bg` | `neutral.bg` | `#F8FAFC` | Page background utama (Slate 50) |
| `--color-surface-muted` | `neutral.surfaceMuted` | `#F1F5F9` | Subtle surface, disabled input, muted pill |
| `--color-border` | `neutral.border` | `#E2E8F0` | Default hairline border (card, input, divider) |
| `--color-border-strong` | `neutral.borderStrong` | `#CBD5E1` | Hover border, divider tegas |
| `--color-text-primary` | `neutral.textPrimary` | `#1F2458` | Heading (`h1`–`h4`), judul card |
| `--color-text-dark` | `neutral.textDark` | `#0F172A` | Body text utama |
| `--color-text-secondary` | `neutral.textSecondary` | `#475569` | Subtitle, deskripsi, body sekunder |
| `--color-text-muted` | `neutral.textMuted` | `#64748B` | Timestamp, metadata, placeholder |
| `--color-slate-800` | `neutral.slate800` | `#1E293B` | Surface gelap Lightbox media & viewer overlay |
| `--color-slate-700` | `neutral.slate700` | `#334155` | Border & kontrol sekunder pada Lightbox gelap |
| `--color-slate-400` | `neutral.slate400` | `#94A3B8` | Teks caption / metadata sekunder pada Lightbox gelap |

### 2.3 Semantic & Soft Tints
| Token CSS | Hex | Pasangan Text / Border | Penggunaan |
| :--- | :--- | :--- | :--- |
| `--color-blue-tint` | `#F4F9FF` | Border `--color-blue-border` | Subtle tinted box, callout ringan, hover surface biru |
| `--color-blue-soft` | `#EBF5FF` | Text `--color-ocean`, Border `--color-blue-border` (`#BFDBFE`) | Info badge, active sidebar item, eyebrow |
| `--color-sky-soft` | `#E0F2FE` | Text `--color-sky-text` (`#0369A1`) | Badge UMKM, highlight kategori biru muda |
| `--color-teal-soft` | `#E6F8F5` | Text `--color-teal-text` (`#0D8A7C`), Border `--color-teal-border` (`#A7F3D0`) | Status selesai, jawaban terverifikasi, Cyber Guardian |
| `--color-amber-soft` | `#FEF3C7` | Text `--color-amber-text` (`#B45309`), Border `--color-amber-border` (`#FDE68A`) | Warning, menunggu jawaban, Super Admin |
| `--color-purple-soft` | `#F3E8FF` | Text `--color-purple-text` (`#7E22CE`), Border `--color-purple-border` (`#E9D5FF`) | Content Creator, kategori pengumuman/artikel khusus |
| `--color-red-soft` | `#FEF2F2` | Text `--color-red-text` (`#B91C1C`), Border `--color-red-border` (`#FECACA`), Solid `--color-red` (`#EF4444`) | Error, tombol destruktif, badge unread notif |

### 2.4 Role Badge Colors (6 Role System)
1. **Guest:** Tidak menampilkan role badge; navbar hanya menampilkan tombol `Masuk` (kebijakan akun dikelola Admin).
2. **Super Admin:** `--color-amber-soft` / `--color-amber-text` / `--color-amber-border`
3. **Mentor:** `--color-blue-soft` / `--color-ocean` / `--color-blue-border`
4. **Cyber Guardian:** `--color-teal-soft` / `--color-teal-text` / `--color-teal-border`
5. **Content Creator:** `--color-purple-soft` / `--color-purple-text` / `--color-purple-border`
6. **UMKM:** `--color-sky-soft` / `--color-sky-text` / `--color-blue-border`

---

## 3. Typography System (Terkunci)

> **Aturan Keras:**
> - **Hanya 2 font family** di seluruh proyek: **`Poppins`** (Heading/Display) dan **`Inter`** (Body/UI). Dilarang menggunakan `Montserrat` atau font lain.
> - **Google Fonts Import Wajib (identik di semua HTML):**
>   `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap`
> - **Dilarang memakai ukuran font di luar 9 skala baku di bawah ini** (baik di FigCraft maupun CSS).

### 3.1 Type Scale (9 Skala Baku)
| Token CSS | FigCraft (`px`) | CSS (`rem` / `clamp`) | Font Family | Weight Baku | Line Height | Penggunaan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-2xs` | `11px` | `0.6875rem` | `Inter` | `600` / `700` | `1.25` | Counter lonceng, micro-badge, timestamp padat |
| `--text-xs` | `12px` | `0.75rem` | `Inter` | `600` / `700` | `1.3` | Eyebrow (`uppercase`, `tracking 0.05em`), pill badge, role badge, caption |
| `--text-sm` | `13px` | `0.8125rem` | `Inter` | `500` / `600` | `1.4` | Chip filter, secondary metadata, compact button, tabel |
| `--text-md` | `14px` | `0.875rem` | `Inter` | `400` / `500` / `600` | `1.5` | Nav link, form label & input, button default, excerpt card |
| `--text-base` | `15px` | `0.9375rem` | `Inter` | `400` / `500` / `600` | `1.6` | Body prose default (`body`), isi artikel & balasan forum |
| `--text-lg` | `17px` | `1.0625rem` | `Poppins` / `Inter` | `600` / `700` | `1.35` | Card title (`h3`), modal title, lead subtitle |
| `--text-xl` | `20px` | `1.25rem` | `Poppins` | `700` | `1.3` | Sub-section heading, auth card title, detail subheading |
| `--text-2xl` | `28px` (D) / `23px` (M) | `clamp(1.45rem, 2.4vw, 1.85rem)` | `Poppins` | `700` | `1.25` | Page title & section heading (`h2`), `tracking -0.02em` |
| `--text-display` | `48px` (D) / `38px` (T) / `32px` (M) | `clamp(2.1rem, 4vw, 3rem)` | `Poppins` | `800` | `1.15` | Hero `h1` Landing Page, `tracking -0.02em` |

### 3.2 Font Weight Tokens
- `--weight-regular: 400` — Body prose, input value, deskripsi panjang (`Inter` only)
- `--weight-medium: 500` — Nav link default, secondary label, metadata (`Inter` only)
- `--weight-semibold: 600` — Button, chip, pill badge, form label, card subtitle (`Inter` / `Poppins`)
- `--weight-bold: 700` — Heading (`h2`–`h4`), card title, eyebrow, active link (`Poppins` / `Inter`)
- `--weight-extrabold: 800` — Hero Display `h1` & angka statistik hero (`Poppins` only)

---

## 4. Spacing, Radii, Shadows & Layout Grid

### 4.1 Spacing Scale (Kelipatan `4px`)
`--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`20px`), `--space-6` (`24px`), `--space-7` (`28px`), `--space-8` (`32px`), `--space-10` (`40px`), `--space-12` (`48px`), `--space-16` (`64px`).

### 4.2 Border Radius
- `--radius-xs: 6px` — Small tag, kbd, icon box kecil
- `--radius-sm: 8px` — Button, form input, select, dropdown item
- `--radius-md: 12px` — Inner panel, callout box, thumbnail, alert
- `--radius-lg: 16px` — Card utama, sidebar card, modal box
- `--radius-xl: 20px` — Hero banner, featured card besar
- `--radius-pill: 9999px` — Pill badge, filter chip, avatar, search bar

### 4.3 Responsive Breakpoints (3 Viewport Wajib)
| Viewport | Frame Width (FigCraft) | Container | Padding X | Grid | Section Padding Y |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop** | `1440px` | `1200px` | `24px` | 12 col, gutter `24px` | `64px` |
| **Tablet** | `768px` | `704px` | `32px` | 8 col, gutter `20px` | `52px` |
| **Mobile** | `390px` | `350px` | `20px` | 4 col, gutter `16px` | `40px` |

---

## 5. Core Component Specifications

- **Navbar:** Tinggi `76px`, background `#FFFFFF`, bottom border `1px solid #E2E8F0`. Item nav `Inter 14px (500/600)` rata tengah vertikal dengan indikator aktif bawah.
- **Buttons:**
  - `sm`: tinggi `34px`, padding `0 14px`, `--text-sm`, `--weight-semibold`, `--radius-sm`
  - `md` (default): tinggi `42px`, padding `0 18px`, `--text-md`, `--weight-semibold`, `--radius-sm`
  - `lg`: tinggi `48px`, padding `0 24px`, `--text-base`, `--weight-semibold`, `--radius-md`
- **Form Inputs:** Tinggi `44px`, padding `0 14px`, `--text-md`, border `1px solid #E2E8F0`, focus ring `2px solid #0E76BC`. Field `Dikelola Admin` memakai background `--color-surface-muted` + `readonly`.
- **Cards:** Background `#FFFFFF`, border `1px solid #E2E8F0`, `--radius-lg` (`16px`), shadow `--shadow-sm` (hover `--shadow-md`), padding `24px` Desktop / `18px` Mobile.
- **Badges & Chips:** Pill (`--radius-pill`), teks `--text-xs` (`12px`) untuk badge dan `--text-sm` (`13px`) untuk filter chip, `white-space: nowrap`.

---

## 6. FigCraft ↔ HTML Sync Contract

1. Setiap pembuatan halaman atau fitur baru di **FigCraft** wajib merujuk angka `px`, `fontFamily`, `fontWeight`, dan `#HEX` dari [00-design-system/tokens.json](00-design-system/tokens.json).
2. Setiap halaman baru di FigCraft wajib dibuat dalam **3 viewport** (`Desktop 1440px`, `Tablet 768px`, `Mobile 390px`).
3. Setiap perubahan di `04-html-preview/` wajib lulus audit otomatis:
   ```powershell
   powershell -ExecutionPolicy Bypass -File "00-design-system/audit-tokens.ps1"
   ```
