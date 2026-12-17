# Panduan Kolaborasi GitHub & Live Preview (Ramah Pemula) — ITB Cyber Clinic

Panduan ini dibuat khusus agar **UI/UX Designer** dan **Fullstack Developer** bisa saling bertukar update desain **FigCraft**, gambar handoff PNG, dan **Live HTML Preview** tanpa perlu upload file bolak-balik ke Google Drive dan **tanpa perlu memakai *Fork***.

---

## 1. Kamus Singkat Istilah GitHub (Cukup Paham 4 Ini Saja)

| Istilah | Arti Sederhana | Kapan Dipakai? |
| :--- | :--- | :--- |
| **Repository (Repo)** | Folder proyek online di GitHub (mirip folder Google Drive, tapi otomatis mencatat sejarah setiap perubahan). | Dibuat **sekali saja** untuk 1 proyek. |
| **Pull** | **Mengambil** update terbaru dari GitHub ke laptop kita. | **Wajib dilakukan setiap sebelum mulai kerja** agar laptop selalu sinkron. |
| **Commit** | **Menyimpan checkpoint** perubahan di laptop beserta catatan singkat (misal: *"Update tampilan Role Mentor"*). | Setiap selesai mengerjakan 1 bagian / modul. |
| **Push** | **Mengirim** semua Commit dari laptop ke GitHub agar Fullstack Dev bisa langsung melihatnya. | Setelah Commit & lulus pengecekan `handoff-sync.ps1`. |

> **Catatan tentang *Fork* & *Merge*:**
> - **Fork tidak perlu dipakai!** Fork hanya untuk orang luar yang mau menyalin repo publik. Karena kalian 1 tim, cukup tambahkan akun GitHub Fullstack Dev di menu **Settings → Collaborators** pada 1 repo yang sama.
> - **Branch & Merge:** Untuk pemula, kamu bisa langsung bekerja di branch `main` (selama selalu `Pull` sebelum mulai). Jika nanti bekerja paralel di fitur besar, buat branch baru (misal `design/role-mentor`), lalu gabungkan ke `main` lewat tombol **Pull Request → Merge** di web GitHub.

---

## 2. Setup Awal (Hanya Dilakukan Sekali)

1. **Install GitHub Desktop** (gratis, tampilan klik-klik tanpa hafal command line) dari `https://desktop.github.com` lalu login dengan akun GitHub kamu.
2. **Buat 1 Private Repository** di GitHub bernama misal `itb-cyber-clinic-design`.
3. **Undang Fullstack Dev:** Buka tab **Settings → Collaborators → Add people** → masukkan username/email GitHub Fullstack Dev.
4. **Hubungkan Folder Laptop ke GitHub** (lewat GitHub Desktop: *File → Add Local Repository* → pilih `d:\Project App\ITB Cyber Clinic` → klik *Publish repository*).
5. **Live Preview (`04-html-preview/`):**
   - Sudah aktif via **GitHub Pages** di: `https://arzmycre29.github.io/ICC-Project/` (dikelola otomatis oleh `.github/workflows/deploy-pages.yml`).
   - Setiap kali ada perubahan pada `04-html-preview/` yang di-**Push** ke `main`, GitHub Pages otomatis ter-update dalam ~1 menit.

---

## 3. Alur Kerja Harian (3 Langkah Anti Ribet)

### Langkah 1 — Sebelum Mulai Edit
Buka **GitHub Desktop** → klik tombol **Fetch origin / Pull origin** agar file di laptop adalah versi paling baru.

### Langkah 2 — Edit Desain & Jalankan 1 Script Sinkronisasi
1. Edit file `.figcraft` sesuai folder Role/Modul (misal `03-roles/mentor/04-role-mentor.figcraft`).
2. Pastikan setiap perubahan baru juga sudah dicatat di `00-design-system/screen-registry.json` jika menambah halaman/komponen baru.
3. Buka PowerShell di folder proyek lalu jalankan 1 perintah ini:
   ```powershell
   powershell -ExecutionPolicy Bypass -File "00-design-system/handoff-sync.ps1"
   ```
   Script ini otomatis melakukan 5 hal sekaligus:
   - Mengunci warna & tipografi FigCraft sesuai `DESIGN.md`
   - Merender gambar PNG board ke `05-handoff-exports/`
   - Memperbarui peta daftar isi `05-handoff-exports/INDEX.md`
   - Mengecek **Parity Gate** (tidak ada halaman/komponen HTML yang tidak punya frame FigCraft)
   - Mengecek **Design Token Audit** (`0 pelanggaran`)

### Langkah 3 — Commit & Push ke GitHub
1. Buka **GitHub Desktop** → cek daftar file yang berubah di sisi kiri.
2. Tulis ringkasan singkat di kotak **Summary** (contoh: `Sync UI Role Mentor + export handoff PNG`).
3. Klik **Commit to main** → klik **Push origin**.

---

## 4. Cara Penanggung Jawab / Fullstack Dev Memberi Feedback & Revisi

Reviewer dan Fullstack Dev **tidak perlu** menginstall FigCraft atau mendownload file besar untuk mereview:
1. Buka **Live Preview GitHub Pages** (`https://arzmycre29.github.io/ICC-Project/`) untuk klik-klik langsung semua halaman & 6 Role.
2. Untuk meminta penyesuaian di halaman yang sedang dibuka, buka panel **Preview Mode** di pojok kanan bawah lalu klik **`+ Ajukan Revisi Halaman Ini`** — form **GitHub Issue** (`Revisi / Masukan UI & Konten`) akan terbuka dengan URL halaman, Role aktif, dan ukuran layar yang otomatis terisi.
3. Buka **`05-handoff-exports/INDEX.md`** di web GitHub untuk melihat peta lengkap file FigCraft, gambar board PNG, route URL, dan daftar komponen `UI-*`.
4. **Catatan Edit FigCraft:** Jangan mengedit file `.figcraft` yang sama oleh 2 orang secara paralel lalu di-merge, karena berisiko *merge conflict* pada struktur JSON node. Kerjakan revisi FigCraft secara bergantian oleh PIC (`Pull` → edit → `handoff-sync.ps1` → `Commit & Push`), sedangkan perubahan kode `04-html-preview/` aman memakai branch + Pull Request.
