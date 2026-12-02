# 03 â€” Log Revisi UI/UX Core Pages

> Catat feedback dari klien/PIC maupun self-review untuk Halaman Autentikasi, Profil, Notifikasi, & Artikel Publik.

## Iterasi v1 â€” 2026-11-25 (Initial Build)
- **Cakupan:** 4 Pages (`01 Auth`, `02 Profil`, `03 Notifikasi`, `04 Artikel Publik`) masing-masing dalam Prototype Showcase Frame (`Desktop 1440px`, `Tablet 768px`, `Mobile 390px`) mengikuti RD `v261122` & update meeting PIC (6 Role + akun dibuatkan Admin).
- **Status:** `Done`

---

## Iterasi v2 — 2026-11-25 (Perbaikan In-Place 4 Komentar & Preservasi Edit Manual)
- **Feedback User:**
  - Comment #1 (Profil_mobile ? ProfileSummaryCard): Badge hijau dibuat full-width, email & nama usaha UMKM disusun atas-bawah.
  - Comment #2 (Profil_mobile ? ProfilTabs): Pembagian 3 tab di Mobile berantakan.
  - Comment #3 (Artikel_List): Hapus badge PORTAL PUBLIK • TANPA LOGIN.
  - Comment #4 (Artikel_List_mobile ? CategoryFilters): Kapsul kategori terlalu rata kiri dan tidak seimbang.
- **Action Plan Revisi (In-Place pada .figcraft tanpa menimpa edit manual):**
  - [x] ProfileSummaryCard Mobile: badge hijau diset sizingH: fill (full-width center) & email + nama usaha dipisah 2 baris vertikal.
  - [x] ProfilTabs Mobile: diubah menjadi Segmented Control 1 baris penuh (Profil | Keamanan | Notifikasi).
  - [x] Artikel_List: badge PORTAL PUBLIK • TANPA LOGIN dihapus di Desktop, Tablet, & Mobile.
  - [x] CategoryFilters Mobile: diubah menjadi Grid 2×2 full-width yang seimbang (Semua Artikel + Tips Keamanan, Berita Program + Pengumuman).
  - [x] Seluruh 4 komentar telah dibalas dan ditandai esolved di FigCraft.
- **Status:** `Done`

---

## Iterasi v3 — 2026-11-25 (Comment #5: Layout 2 Kolom Artikel Detail Desktop)
- **Feedback User:** Kanan-kiri Artikel_Detail_desktop terlalu kosong; pindahkan Artikel Terkait Lainnya ke sidebar kanan.
- **Action Plan Revisi (In-Place):**
  - [x] Ubah DetailBody (1438) menjadi 2 kolom editorial (780px Artikel Kiri + 40px gap + 380px Sidebar Kanan).
  - [x] Pindahkan Artikel Terkait Lainnya ke sidebar kanan (stack vertikal) + tambahkan Mini CTA Card Masuk ke Platform di bawahnya.
  - [x] Balas & resolve Comment #5 di FigCraft.
- **Status:** `Done`
