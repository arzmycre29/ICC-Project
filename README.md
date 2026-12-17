# ITB Cyber Clinic — Design Workspace

Workspace untuk pengerjaan **Logo Design** dan **UI/UX Landing Page** project **ITB Cyber Clinic** menggunakan **FigCraft**.

---

## 🎯 Goal Minggu Ini

### Fase 1: Logo Design *(Dikesampingkan sementara)*
- [x] Kumpulkan gambaran awal brief klien ([project-brief.md](00-brief/project-brief.md)) *(sudah disinkronkan dengan RD `v261122` + Update Meeting PIC 25 Nov 2026: 6 Role & Akun dikelola Admin)*
- [x] Brainstorming & eksplorasi konsep logo dari DNA STEI ITB + CIA Triad ([01-brainstorming-konsep.md](01-logo/01-brainstorming-konsep.md))
- [x] Refinement kandidat final logomark (C·I·C Hex Shell + 3D CIA Triad Cube) ([02-eksekusi-figcraft.md](01-logo/02-eksekusi-figcraft.md))
- [x] Logo sementara aktif tersedia di [01-logo/assets/chosen/](01-logo/assets/chosen/)

### Fase 2: UI/UX Landing Page (Desktop, Tablet, Mobile)
- [x] Sinkronisasi planning & konsep landing page dengan Requirement Document `v261122` dan referensi PIC ([01-planning-konsep.md](02-landing-page/01-planning-konsep.md))
- [x] Eksekusi UI/UX landing page di **FigCraft** — **Opsi A (Minimal Polish)** & **Opsi B (Enhanced Proper)** untuk **Desktop (`1440px`)**, **Tablet (`768px`)**, dan **Mobile (`390px`)** ([02-eksekusi-uiux-figcraft.md](02-landing-page/02-eksekusi-uiux-figcraft.md))
- [x] Review & revisi v1–v3 ([03-revisi-log.md](02-landing-page/03-revisi-log.md))

### Fase 3: UI/UX Core Pages (Autentikasi, Profil, Notifikasi, & Artikel Publik)
- [x] Planning & konsep Core Pages sesuai 6 Role & kebijakan akun dikelola Admin ([01-planning-konsep.md](03-core-pages/01-planning-konsep.md))
- [x] Eksekusi UI/UX di **FigCraft** ([itb-cyber-clinic-core-pages.figcraft](03-core-pages/assets/itb-cyber-clinic-core-pages.figcraft)) untuk **Desktop (`1440px`)**, **Tablet (`768px`)**, dan **Mobile (`390px`)** ([02-eksekusi-uiux-figcraft.md](03-core-pages/02-eksekusi-uiux-figcraft.md))
- [ ] Review & revisi Core Pages ([03-revisi-log.md](03-core-pages/03-revisi-log.md))

### Fase 4: Preview Interaktif HTML, CSS, & JS (`04-html-preview/`)
- [x] Implementasi statis **Landing Page (Opsi B)** & seluruh **Core Pages** (`login`, `aktivasi`, `lupa-password`, `artikel`, `artikel-detail`, `profil`, `notifikasi`) di [04-html-preview/index.html](04-html-preview/index.html)
- [x] Dilengkapi **Floating Role Switcher (6 Role, bisa di-minimize)**, live filter/search, dropdown lonceng notifikasi interaktif, dan responsivitas Desktop/Tablet/Mobile

---

## 📁 Struktur Folder

- `DESIGN.md` & `AGENTS.md` — **Single Source of Truth** Design System & aturan otomatis workspace (`Design-First & Parity Gate`)
- `00-design-system/` — `tokens.json`, `master-data.json`, `screen-registry.json`, `sync-figcraft.py`, `audit-tokens.ps1`, `check-parity.ps1`, dan `handoff-sync.ps1`
- `00-brief/` — Informasi project, gap analysis, & [github-workflow-guide.md](00-brief/github-workflow-guide.md) (panduan kolaborasi GitHub + Live Preview)
- `01-figcraft-files/` — **[itb-cyber-clinic-master.figcraft](01-figcraft-files/itb-cyber-clinic-master.figcraft)** (1 file master berisi 33 Page bernomor rapi: `00 UI Kit`, `01 Public & Auth`, `02a Materi`, `02b Kelas & Kuis`, `02c Forum/Artikel/Notif`, `03`–`07` 5 Role, & `08 Prototype Test`)
- `01-logo/` — Proses desain logo & aset logo final
- `04-html-preview/` — Preview interaktif HTML, CSS (berbasis token), & JS (siap deploy Live Preview)
- `05-handoff-exports/` — Board PNG auto-render & [INDEX.md](05-handoff-exports/INDEX.md) (Peta Master Developer Handoff)
- `02-landing-page/` & `03-core-pages/` — Arsip eksplorasi & log revisi fase awal

---

## 🛠️ Tooling & Quick Links
- **Design App:** FigCraft (`D:\ArtCraft\FigCraft\figcraft.exe`)
- **CLI / Automation:** `D:\ArtCraft\FigCraft\figcraft-cli.exe` *(support `.figcraft`, `run`, `convert`, `render`, `export`, `mcp`)*
- **File Eksplorasi Logo (9 Konsep):** [itb-cyber-clinic-logo-explorations.figcraft](01-logo/assets/itb-cyber-clinic-logo-explorations.figcraft)
- **Preview Logo Board:** [preview-logo-explorations.png](01-logo/assets/preview-logo-explorations.png)
- **Logo Final Terpilih:** [01-logo/assets/chosen/](01-logo/assets/chosen/)
- **Referensi Landing Page PIC:** [ref-pic-landing-page.jpg](02-landing-page/assets/ref-pic-landing-page.jpg)
- **Dokumen Requirement Resmi:** `ITB Cyber Clinic Website Requirement Document (v261122)` *(Google Docs)*
- **File Landing Page:** [itb-cyber-clinic-landing.figcraft](02-landing-page/assets/itb-cyber-clinic-landing.figcraft) *(selesai dieksekusi di FigCraft — 3 pages, 7 top-level boards)*
