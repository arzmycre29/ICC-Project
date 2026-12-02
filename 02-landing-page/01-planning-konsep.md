# 01 — Planning, Brainstorming & Concepting Landing Page

> **Status:** **Synced with Requirement Document `v261122` & Referensi Desain PIC** (`02-landing-page/assets/ref-pic-landing-page.jpg`).

---

## 1. Positioning & Arah Konsep Web

**Konsep Resmi: "Pusat Pembelajaran, Konsultasi, & Assessment Keamanan Siber untuk UMKM Indonesia — STEI ITB x The Asia Foundation"**

Berdasarkan `ITB Cyber Clinic Website Requirement Document (v261122)`, platform ini bukan sekadar portal modul statis, melainkan ekosistem pembelajaran dan konsultasi terstruktur dengan **4 pilar utama**:
1. **Materi (PDF & Video):** Dokumen panduan PDF dan video pembelajaran (*embed* YouTube Unlisted / Vimeo) dengan pencarian & filter kategori.
2. **Kelas & Kuis (Assessment):** Kelas terstruktur yang diampu oleh **Cyber Guardian (Mentor — mahasiswa ITB)** lengkap dengan kuis sederhana, skor otomatis, dan pelacakan progres.
3. **Forum Diskusi:** Ruang tanya-jawab berbasis *thread* & komentar dengan badge kredibilitas **Mentor**.
4. **Artikel & Berita:** Portal informasi, tips keamanan bisnis, dan pengumuman terbaru dari STEI ITB dengan filter kategori.

---

## 2. Evaluasi Referensi Desain dari PIC

Referensi visual dari PIC (`02-landing-page/assets/ref-pic-landing-page.jpg`) sudah sangat tepat sebagai **fondasi *above-the-fold***:
- **Yang Sudah Kuat (Wajib Dipertahankan):**
  - Menggunakan **logo final terpilih** (`logo - d - side title A.png`).
  - Navbar bersih dengan 5 menu utama (`HOME`, `MATERI`, `KELAS`, `FORUM`, `ARTIKEL`) + tombol `MASUK / DAFTAR`.
  - Badge kolaborasi `STEI ITB x The Asia Foundation`.
  - Headline `ITB CYBER CLINIC` + subtitle resmi + *search bar* terpadu (*"Cari materi pelatihan, artikel, atau topik forum..."*).
  - **4 Kartu Akses Cepat** sejajar di bawah hero (`MATERI PDF & VIDEO`, `KELAS & KUIS`, `FORUM DISKUSI`, `ARTIKEL & BERITA`) yang memetakan 1:1 seluruh fitur inti di RD `v261122`.
  - Ilustrasi *flat vector* di sisi kanan Hero (pendampingan mentor/cyber guardian + laptop dashboard keamanan + perisai & gembok).
- **Celah yang Perlu Di-enhance:**
  1. RD Pasal 2.1 meminta Landing Page dilengkapi **search bar dan filter kategori materi serta artikel** — di gambar PIC baru ada search bar, belum ada section filter kategori.
  2. Pengunjung Umum (*Guest*) perlu melihat cuplikan nilai platform (daftar materi, gambaran topik forum publik, artikel terbaru, dan peran *Cyber Guardian*) sebelum terdorong klik `Daftar`.
  3. Ilustrasi Hero di gambar PIC perlu di-redraw ulang secara bersih dalam format vektor di FigCraft agar seragam dengan garis & palet warna logo final.

---

## 3. Strategi Dual-Option di FigCraft (Sesuai Arahan User)

Karena proyek masih di tahap awal agar segera memiliki landing page yang bisa di-*push* namun tetap siap untuk *detailing* berikutnya, kita menyiapkan **2 opsi di dalam file FigCraft** yang masing-masing dibuat untuk **Desktop (`1440px`)**, **Tablet (`768px`)**, dan **Mobile (`390px`)**:

### Opsi A — Minimal Polish (Fast-Push / Setia 1 Layar PIC)
Menjaga komposisi ringkas 1–1,5 layar persis seperti referensi PIC agar cepat diimplementasikan:
1. **Navbar:** Logo + `Home`, `Materi`, `Kelas`, `Forum`, `Artikel` + `Masuk / Daftar`.
2. **Hero Section (Above-the-Fold):** Badge `STEI ITB x The Asia Foundation`, Headline, Subtitle, Search Bar, dan Ilustrasi Vector baru (redraw rapi).
3. **4 Quick-Access Pillar Cards:** `Materi PDF & Video`, `Kelas & Kuis`, `Forum Diskusi`, `Artikel & Berita` (dirapikan spacing, radius, dan ikon vektornya).
4. **Compact Strip Filter & Preview Ringkas (Opsional tipis):** Baris filter kategori cepat atau langsung menuju footer.
5. **Footer Band:** Deep Navy (`#1F2458`) dengan copyright & tautan sosial/kontak.

### Opsi B — Enhanced Proper Landing Page (Rekomendasi Full RD `v261122`)
Menggunakan Opsi A sebagai *above-the-fold*, lalu melengkapinya dengan section *below-the-fold* agar seluruh kebutuhan Guest di Requirement Document terpenuhi:
1. **Sticky Navbar:** Logo + 5 menu + pemisahan aksi `Masuk` (outline) & `Daftar` (solid primary) *(plus catatan state Logged-In dengan ikon Lonceng Notifikasi)*.
2. **Hero Section (Basis PIC — Enhanced):** Badge `STEI ITB x The Asia Foundation`, Headline, Subtitle, Search Bar + **Quick-Search Topic Chips** (mis. *Phishing*, *Keamanan WhatsApp*, *Password*, *Transaksi Aman*), dan Ilustrasi Vector baru.
3. **4 Quick-Access Pillar Cards (Basis PIC — Enhanced):** Ditambah 1 baris deskripsi singkat & indikator arah hover agar makin jelas bagi UMKM non-IT.
4. **Section Preview Pusat Materi + Filter Kategori:**
   - Filter format (`Semua` · `PDF` · `Video`) & filter kategori topik.
   - 3–4 Card Materi dengan badge format, kategori, dan indikator akses (*Login untuk unduh/tonton*).
5. **Section Highlight Kelas & Cyber Guardian (Mentor ITB):**
   - Menjelaskan alur belajar terstruktur di kelas, latihan **Kuis / Assessment** dengan skor otomatis, dan pendampingan langsung oleh **Cyber Guardian (Mahasiswa STEI ITB)**.
6. **Section Gambaran Topik Forum Diskusi Publik:**
   - 3 preview *thread* pertanyaan UMKM yang sering muncul, lengkap dengan badge **`Dijawab Mentor`** untuk menunjukkan kredibilitas forum.
7. **Section Artikel & Berita Terbaru + Filter Kategori:**
   - Filter kategori artikel/pengumuman + 3 Card Artikel terbaru.
8. **Final CTA Banner & Footer Proper:**
   - Ajakan daftar akun UMKM gratis + Footer resmi **ITB Cyber Clinic — STEI ITB x The Asia Foundation** (navigasi cepat, kontak, sosial media).

---

## 4. Potensi Halaman Lanjutan (Fase Detailing Berikutnya)
*(Sudah dipetakan dari RD `v261122`, dikerjakan setelah Landing Page disetujui)*:
- **Autentikasi & Profil:** Login, Registrasi UMKM, Reset Password, Pengaturan Profil.
- **Pusat Materi:** Halaman Katalog Lengkap + PDF Reader/Download + Video Embed Player.
- **Kelas & Assessment:** Daftar Kelas, Detail Kelas (Alokasi Materi + Log Progres), Halaman Kuis & Hasil Skor Otomatis.
- **Forum Diskusi:** Daftar Thread, Detail Thread + Komentar (Badge Mentor), Buat Thread Baru.
- **Portal Artikel/Berita:** Halaman Daftar Artikel & Detail Artikel.
- **Dashboard Internal (Admin & Mentor):** CMS Artikel, Upload & Alokasi Materi, Kelola Kelas & Peserta, Kelola Kuis, Log Aktivitas Peserta, Moderasi Forum.
