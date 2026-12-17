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
5. **Aktifkan Live Preview (`04-html-preview/`):**
   - **Opsi Termudah (Netlify Drop / GitHub Connect):** Login Netlify → *Add new site → Import from GitHub* → pilih repo `itb-cyber-clinic-design` → isi **Publish directory:** `04-html-preview` → *Deploy*.
   - Setelah ini, setiap kali kamu **Push**, link Live Preview otomatis ter-update dalam ~30 detik!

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

## 4. Cara Fullstack Dev Memberi Feedback / Laporan Revisi

Fullstack Dev **tidak perlu** menginstall FigCraft atau mendownload file besar untuk mereview:
1. Buka **URL Live Preview** (Netlify/GitHub Pages) untuk klik-klik langsung semua halaman & 6 Role.
2. Buka **`05-handoff-exports/INDEX.md`** di web GitHub untuk melihat peta lengkap file FigCraft, gambar board PNG, route URL, dan daftar komponen `UI-*`.
3. Jika ada revisi atau pertanyaan teknis, buat **GitHub Issue** (tab **Issues → New Issue**) dengan judul misal: `[Mentor] Tambah tombol export CSV di Progres Peserta` — sehingga semua revisi tercatat rapi, tidak tenggelam di chat WhatsApp/Slack.
