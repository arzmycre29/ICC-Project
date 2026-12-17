# ITB Cyber Clinic — Workspace Rules (Auto-Enforced)

Aturan ini berlaku otomatis untuk seluruh pengerjaan desain (**FigCraft**) maupun kode (**HTML/CSS/JS** dan frontend ke depannya) di repositori **ITB Cyber Clinic**.

## 1. Single Source of Truth (Wajib Baca)
Sebelum membuat halaman baru, komponen baru, atau merevisi tampilan yang sudah ada, **wajib merujuk** ke:
- [DESIGN.md](DESIGN.md) — Panduan visual, tipografi, warna, spacing, dan anatomi komponen.
- [00-design-system/tokens.json](00-design-system/tokens.json) — Nilai eksak token untuk FigCraft & kode.
- [04-html-preview/css/tokens.css](04-html-preview/css/tokens.css) — CSS Custom Properties resmi.

## 2. Aturan Keras Tipografi (Anti-Drift)
- **Font Family Terkunci:** Hanya **`Poppins`** (heading/display) dan **`Inter`** (body/UI). Dilarang keras memakai `Montserrat`, `Roboto`, atau font lain.
- **Skala Ukuran Terkunci (9 Skala Baku):**
  - Di **CSS**: Dilarang menulis `font-size` mentah (`0.84rem`, `14px`, dll.) di `base.css`, `components.css`, atau `pages.css`. Wajib memakai `var(--text-2xs | xs | sm | md | base | lg | xl | 2xl | display)`.
  - Di **FigCraft**: Wajib hanya memakai ukuran px baku dari `tokens.json` (`11, 12, 13, 14, 15, 17, 20, 23/28, 32/38/48`).
- **Ketebalan Terkunci:** `Poppins` hanya `600 / 700 / 800`; `Inter` hanya `400 / 500 / 600 / 700`. Di CSS wajib memakai `var(--weight-regular | medium | semibold | bold | extrabold)`.
- **Google Fonts Import:** Semua file `.html` wajib memuat:
  `Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800` dan `css/tokens.css`.

## 3. Aturan Keras Warna & Spacing
- **Zero Hardcoded Hex:** Dilarang menuliskan kode warna `#HEX` langsung di `base.css`, `components.css`, `pages.css`, atau style inline HTML. Semua warna wajib berasal dari `var(--color-*)` di `tokens.css`. Jika butuh tint semantik baru, tambahkan dulu ke `tokens.json`, `DESIGN.md`, dan `tokens.css`.
- **Spacing & Radius:** Gunakan skala kelipatan `4px` (`var(--space-*)`) dan radius baku (`var(--radius-xs | sm | md | lg | xl | pill)`).

## 4. Standar Produk, Viewport, & Aturan Design-First (Parity Gate)
- **3 Breakpoint Wajib (FigCraft & Responsive CSS):** Desktop (`1440px`, container `1200px`), Tablet (`768px`, padding `32px`), Mobile (`390px`, padding `20px`) — wajib penuh untuk seluruh halaman publik maupun dashboard internal.
- **6 Role & Kebijakan Akun:** Guest (tanpa register mandiri — tombol header hanya `Masuk`), plus 5 Role Login (`Super Admin`, `Mentor`, `Cyber Guardian`, `Content Creator`, `UMKM`) dengan warna badge sesuai `DESIGN.md`.
- **Logo Footer:** Wajib menggunakan `logo-footer-white.png` langsung di atas `#1F2458` tanpa kotak pill putih.
- **Aturan Keras Design-First (Anti-Drift FigCraft ↔ HTML):**
  - Dilarang menambah halaman, section besar, modal, atau komponen baru di `04-html-preview/` tanpa frame 3 viewport dan komponen UI Kit (`UI-*`) yang sesuai di [01-figcraft-files/itb-cyber-clinic-master.figcraft](01-figcraft-files/itb-cyber-clinic-master.figcraft).
  - Setiap halaman & komponen wajib terdaftar di [00-design-system/screen-registry.json](00-design-system/screen-registry.json) dan data kategori/dropdown wajib merujuk ke [00-design-system/master-data.json](00-design-system/master-data.json).
  - Setiap kanvas `.figcraft` wajib memiliki **Spec Card & Cross-Reference** (Route, Role, komponen `UI-*` yang dipakai, dan link file tujuan).

## 5. Verifikasi Wajib Setelah Edit
Setiap kali menambah atau mengubah file di `04-html-preview/` atau `.figcraft`, wajib jalankan:
```powershell
powershell -ExecutionPolicy Bypass -File "00-design-system/audit-tokens.ps1"
powershell -ExecutionPolicy Bypass -File "00-design-system/check-parity.ps1"
```
Atau jalankan pipeline lengkap 1-klik sebelum `git push`:
```powershell
powershell -ExecutionPolicy Bypass -File "00-design-system/handoff-sync.ps1"
```
Jangan menyatakan tugas selesai sebelum audit token dan parity gate mengembalikan **0 pelanggaran**.
