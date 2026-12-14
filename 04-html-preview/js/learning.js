/* ==========================================================================
   ITB Cyber Clinic — Phase 2 Interactive Learning Pages
   Handles: materi.html, materi-detail.html, kelas.html, kelas-detail.html, kuis.html
   ========================================================================== */

(function () {
  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function countClassModules(cls) {
    const mods = (cls.chapters || []).flatMap(ch => ch.modules || []);
    return {
      total: mods.length,
      pdf: mods.filter(m => m.type === 'PDF').length,
      video: mods.filter(m => m.type === 'Video').length,
      kuis: mods.filter(m => m.type === 'Kuis').length
    };
  }

  function isManagerRole(role) {
    return role && (role.id === 'mentor' || role.id === 'guardian' || role.id === 'admin');
  }

  /* ===================== 1. KATALOG MATERI (materi.html) ===================== */
  function initMateriCatalogPage() {
    const grid = document.getElementById('materi-catalog-grid');
    if (!grid) return;

    let selectedFormat = 'Semua';
    let selectedTopic = 'Semua';
    let query = '';

    function renderTopicChips() {
      const mount = document.getElementById('materi-topic-chips');
      if (!mount) return;
      const topics = window.ICC_STATE.getMasterData().materiTopics.filter(t => t.active);
      mount.innerHTML = `
        <button type="button" class="filter-pill ${selectedTopic === 'Semua' ? 'is-active-ocean' : ''}" data-mcat="Semua">Semua Topik</button>
        ${topics.map(t => `<button type="button" class="filter-pill ${selectedTopic === t.name ? 'is-active-ocean' : ''}" data-mcat="${escHtml(t.name)}">${escHtml(t.name)}</button>`).join('')}
      `;
      mount.querySelectorAll('[data-mcat]').forEach(b => {
        b.addEventListener('click', () => {
          selectedTopic = b.dataset.mcat;
          renderTopicChips();
          render();
        });
      });
    }

    function render() {
      const role = window.ICC_STATE.getRole();
      const canManage = isManagerRole(role);
      const addBtn = document.getElementById('btn-materi-add');
      if (addBtn) addBtn.classList.toggle('is-hidden', !canManage);

      const guestNote = document.getElementById('materi-guest-banner');
      if (guestNote) guestNote.classList.toggle('is-hidden', role.loggedIn);

      const list = window.ICC_STATE.getMateriList().filter(m => {
        const mf = selectedFormat === 'Semua' || m.format === selectedFormat;
        const mt = selectedTopic === 'Semua' || m.category === selectedTopic;
        const mq = !query || m.title.toLowerCase().includes(query) || (m.summary || '').toLowerCase().includes(query) || m.category.toLowerCase().includes(query);
        return mf && mt && mq;
      });

      const countEl = document.getElementById('materi-result-count');
      if (countEl) countEl.textContent = `Menampilkan ${list.length} materi pembelajaran`;

      if (!list.length) {
        grid.innerHTML = `<div class="card" style="grid-column:1/-1;padding:36px;text-align:center;color:var(--color-text-muted);">Belum ada materi yang cocok dengan filter pencarian Anda.</div>`;
        return;
      }

      grid.innerHTML = list.map(item => {
        const isPdf = item.format === 'PDF';
        const ctaText = role.loggedIn ? (isPdf ? 'Buka & Unduh PDF →' : 'Tonton Video →') : 'Lihat Ringkasan →';
        const thumbInner = isPdf
          ? `<div class="materi-thumb__doc"><img src="assets/icons/materi.svg" alt="" width="24" height="24"><div class="materi-thumb__lines"><span class="materi-thumb__line materi-thumb__line--accent"></span><span class="materi-thumb__line"></span><span class="materi-thumb__line materi-thumb__line--cyan"></span></div></div>`
          : `<span class="materi-thumb__play" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5"></polygon></svg></span><div class="materi-thumb__bar"><span>▶</span><span class="materi-thumb__progress"><span></span></span><span>${escHtml(item.duration || '08:00')}</span></div>`;

        return `
          <article class="card card--hover materi-card">
            <div class="materi-thumb">
              <div class="materi-thumb__badges">
                <span class="pill-badge ${isPdf ? 'pill-badge--navy' : 'pill-badge--blue'}">${escHtml(item.format)}</span>
                <span class="pill-badge pill-badge--muted">${escHtml(item.category)}</span>
              </div>
              ${thumbInner}
            </div>
            <h3 class="materi-card__title">${escHtml(item.title)}</h3>
            <p class="text-secondary" style="font-size:var(--text-sm);line-height:1.5;">${escHtml(item.summary || '')}</p>
            <p class="materi-card__meta">${escHtml(item.meta)}</p>
            <a href="materi-detail.html?id=${encodeURIComponent(item.id)}${item.classId ? `&classId=${encodeURIComponent(item.classId)}` : ''}" class="materi-card__cta">
              <span>${ctaText}</span>
              <span>→</span>
            </a>
          </article>
        `;
      }).join('');
    }

    document.querySelectorAll('[data-mfmt]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedFormat = btn.dataset.mfmt;
        document.querySelectorAll('[data-mfmt]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        render();
      });
    });

    const searchInp = document.getElementById('materi-search-input');
    if (searchInp) {
      searchInp.addEventListener('input', () => {
        query = searchInp.value.trim().toLowerCase();
        render();
      });
    }

    const modalAdd = document.getElementById('modal-add-materi-cat');
    const openAdd = document.getElementById('btn-materi-add');
    if (openAdd && modalAdd) {
      openAdd.addEventListener('click', () => {
        const sel = document.getElementById('new-mat-topic');
        if (sel) {
          sel.innerHTML = window.ICC_STATE.getMasterData().materiTopics.filter(t => t.active).map(t => `<option value="${escHtml(t.name)}">${escHtml(t.name)}</option>`).join('');
        }
        modalAdd.classList.add('is-open');
      });
    }
    const formAdd = document.getElementById('form-add-materi-cat');
    if (formAdd) {
      formAdd.addEventListener('submit', (e) => {
        e.preventDefault();
        const format = document.getElementById('new-mat-format').value;
        const category = document.getElementById('new-mat-topic').value;
        const title = document.getElementById('new-mat-title').value.trim();
        const summary = document.getElementById('new-mat-summary').value.trim();
        const list = window.ICC_STATE.getMateriList();
        list.unshift({
          id: 'm' + Date.now(),
          format,
          category,
          classId: 'cls-1',
          title,
          meta: format === 'PDF' ? '10 Halaman PDF • Cloud Storage' : '07:30 Menit • Video Tutorial',
          pages: format === 'PDF' ? '10 Halaman' : null,
          duration: format === 'Video' ? '07:30' : null,
          embedLabel: format === 'PDF' ? 'Cloud Storage PDF • 1.2 MB' : 'YouTube Unlisted • STEI ITB',
          summary: summary || 'Materi pembelajaran praktis keamanan siber untuk pelaku UMKM.',
          keyPoints: [
            'Terapkan langkah pengamanan dasar sesuai panduan di atas.',
            'Diskusikan kendala spesifik usaha Anda bersama Mentor & Cyber Guardian di Forum.'
          ]
        });
        window.ICC_STATE.saveMateriList(list);
        modalAdd.classList.remove('is-open');
        formAdd.reset();
        window.ICC_STATE.showToast('Materi baru ditambahkan ke Pusat Materi!');
      });
    }

    renderTopicChips();
    render();
    window.addEventListener('icc:statechange', render);
    window.addEventListener('icc:masterchange', () => { renderTopicChips(); render(); });
    window.addEventListener('icc:learningchange', render);
  }

  /* ===================== 2. VIEWER MATERI (materi-detail.html) ===================== */
  function initMateriDetailPage() {
    const titleEl = document.getElementById('mv-title');
    if (!titleEl) return;

    const params = new URLSearchParams(window.location.search);
    const matId = params.get('id') || 'm1';
    const classId = params.get('classId');
    let videoPlaying = false;

    function render() {
      const role = window.ICC_STATE.getRole();
      const materiList = window.ICC_STATE.getMateriList();
      const item = materiList.find(m => m.id === matId) || materiList[0];
      const classes = window.ICC_STATE.getClasses();
      const cls = classes.find(c => c.id === (classId || item.classId)) || classes[0];
      const isPdf = item.format === 'PDF';
      const isDone = cls ? window.ICC_STATE.isModuleCompleted(cls.id, item.id, item.format) : false;

      titleEl.textContent = item.title;
      document.getElementById('mv-format-badge').textContent = item.format;
      document.getElementById('mv-format-badge').className = `pill-badge ${isPdf ? 'pill-badge--navy' : 'pill-badge--purple'}`;
      document.getElementById('mv-topic-badge').textContent = item.category;
      document.getElementById('mv-meta').textContent =
        (item.pages ? `${item.pages} PDF` : `${item.duration || '08:00'} Menit`) +
        (item.embedLabel ? ` • ${item.embedLabel}` : '');
      document.getElementById('mv-summary').textContent = item.summary || '';

      const bc = document.getElementById('mv-breadcrumb');
      if (bc) {
        bc.innerHTML = cls && classId
          ? `<a href="index.html">Beranda</a> / <a href="kelas.html">Kelas</a> / <a href="kelas-detail.html?id=${escHtml(cls.id)}">${escHtml(cls.title)}</a> / <span>${escHtml(item.format)}</span>`
          : `<a href="index.html">Beranda</a> / <a href="materi.html">Materi</a> / <span>${escHtml(item.category)}</span>`;
      }

      const viewerMount = document.getElementById('mv-viewer-mount');
      if (!role.loggedIn) {
        viewerMount.innerHTML = `
          <div class="card" style="padding:32px;text-align:center;background:var(--color-blue-tint);border-color:var(--color-blue-border);display:flex;flex-direction:column;align-items:center;gap:12px;">
            <span class="pill-badge pill-badge--blue">Akses Peserta Terdaftar</span>
            <h2 style="font-size:var(--text-xl);">Masuk untuk ${isPdf ? 'Membaca & Mengunduh PDF' : 'Menonton Video Pembelajaran'}</h2>
            <p class="text-secondary" style="max-width:480px;font-size:var(--text-md);">Pengunjung umum dapat melihat ringkasan materi. Masuk menggunakan akun dari Admin STEI ITB untuk membuka dokumen penuh.</p>
            <a href="login.html" class="btn btn--navy">Masuk ke Platform →</a>
          </div>
        `;
      } else if (isPdf) {
        viewerMount.innerHTML = `
          <div class="pdf-viewer-frame">
            <div class="pdf-viewer-toolbar">
              <span>📄 ${escHtml(item.title)}.pdf</span>
              <div style="display:flex;gap:8px;align-items:center;">
                <span>${escHtml(item.pages || '12 Halaman')}</span>
                <button type="button" class="btn btn--teal btn--sm" id="btn-download-pdf">Unduh PDF ↓</button>
              </div>
            </div>
            <div class="pdf-viewer-page">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid var(--color-border);padding-bottom:12px;">
                <span class="eyebrow-badge">ITB Cyber Clinic • Modul PDF</span>
                <span class="text-muted" style="font-size:var(--text-xs);">Halaman 1 dari 12</span>
              </div>
              <h3 style="font-size:var(--text-xl);color:var(--color-navy);">${escHtml(item.title)}</h3>
              <p class="text-secondary" style="font-size:var(--text-base);line-height:1.65;">${escHtml(item.summary || '')}</p>
              <div style="padding:14px;border-radius:var(--radius-md);background:var(--color-blue-tint);border:1px solid var(--color-blue-border);">
                <strong style="font-size:var(--text-sm);color:var(--color-navy);">Checklist Praktis di Halaman Ini:</strong>
                <ul style="margin-top:8px;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:var(--text-sm);color:var(--color-text-dark);">
                  ${(item.keyPoints || []).map(pt => `<li>${escHtml(pt)}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        `;
        const dlBtn = document.getElementById('btn-download-pdf');
        if (dlBtn) dlBtn.addEventListener('click', () => window.ICC_STATE.showToast('Mengunduh dokumen PDF dari Cloud Storage...'));
      } else {
        viewerMount.innerHTML = `
          <div class="video-viewer-frame">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="pill-badge pill-badge--teal">${escHtml(item.embedLabel || 'YouTube Unlisted • STEI ITB')}</span>
              <span class="pill-badge pill-badge--navy">${escHtml(item.duration || '08:45')}</span>
            </div>
            <div class="video-viewer-center">
              <button type="button" class="video-play-btn" id="btn-toggle-video" aria-label="Putar atau jeda video">
                ${videoPlaying ? '❚❚' : '▶'}
              </button>
              <strong style="font-size:var(--text-lg);color:var(--color-white);max-width:520px;">${escHtml(item.title)}</strong>
              <span style="font-size:var(--text-xs);opacity:0.85;">${videoPlaying ? 'Sedang memutar simulasi video pembelajaran...' : 'Klik tombol putar untuk menonton panduan video'}</span>
            </div>
            <div class="video-controls-bar">
              <span>${videoPlaying ? '03:12' : '00:00'}</span>
              <div class="video-timeline"><div class="video-timeline__fill" style="width:${videoPlaying ? '42%' : '8%'};"></div></div>
              <span>${escHtml(item.duration || '08:45')}</span>
            </div>
          </div>
        `;
        const playBtn = document.getElementById('btn-toggle-video');
        if (playBtn) {
          playBtn.addEventListener('click', () => {
            videoPlaying = !videoPlaying;
            render();
          });
        }
      }

      const pointsMount = document.getElementById('mv-keypoints');
      if (pointsMount) {
        pointsMount.innerHTML = (item.keyPoints || []).map(pt => `<li>${escHtml(pt)}</li>`).join('');
      }

      const completeWrap = document.getElementById('mv-complete-box');
      if (completeWrap) {
        if (role.loggedIn && cls) {
          completeWrap.innerHTML = `
            <button type="button" id="btn-mark-module-done" class="btn ${isDone ? 'btn--teal-soft' : 'btn--teal'} btn--full">
              ${isDone ? '✓ Sudah Ditandai Selesai (Klik untuk Batal)' : `✓ Tandai ${isPdf ? 'PDF' : 'Video'} Selesai Dipelajari`}
            </button>
          `;
          document.getElementById('btn-mark-module-done').addEventListener('click', () => {
            const nowDone = window.ICC_STATE.toggleModuleComplete(cls.id, item.id, item.title, item.format);
            window.ICC_STATE.showToast(nowDone ? 'Progres modul tercatat selesai!' : 'Status selesai dibatalkan');
            render();
          });
        } else {
          completeWrap.innerHTML = '';
        }
      }

      const sideClass = document.getElementById('mv-side-class');
      if (sideClass && cls) {
        const cp = window.ICC_STATE.computeClassProgress(cls);
        const flatMods = (cls.chapters || []).flatMap(ch => ch.modules || []);
        const idx = flatMods.findIndex(m => m.id === item.id);
        const nextMod = idx >= 0 && idx < flatMods.length - 1 ? flatMods[idx + 1] : null;
        const nextHref = nextMod
          ? (nextMod.type === 'Kuis'
            ? `kuis.html?classId=${encodeURIComponent(cls.id)}&quizId=${encodeURIComponent(nextMod.quizId || nextMod.id)}`
            : `materi-detail.html?id=${encodeURIComponent(nextMod.id)}&classId=${encodeURIComponent(cls.id)}`)
          : '';

        sideClass.innerHTML = `
          <span class="pill-badge pill-badge--blue" style="align-self:flex-start;">Bagian dari Kelas</span>
          <h3 style="font-size:var(--text-lg);">${escHtml(cls.title)}</h3>
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="prog-track"><div class="prog-fill prog-fill--teal" style="width:${cp.percent}%;"></div></div>
            <strong style="font-size:var(--text-xs);">${cp.percent}%</strong>
          </div>
          <a href="kelas-detail.html?id=${encodeURIComponent(cls.id)}" class="btn btn--outline btn--sm btn--full">Kembali ke Ruang Kelas</a>
          ${nextMod ? `<a href="${nextHref}" class="btn btn--ocean btn--sm btn--full">Lanjut: ${escHtml(nextMod.type)} Berikutnya →</a>` : ''}
        `;
      }

      const relatedEl = document.getElementById('mv-related-list');
      if (relatedEl) {
        const related = materiList.filter(m => m.id !== item.id).slice(0, 3);
        relatedEl.innerHTML = related.map(r => `
          <a href="materi-detail.html?id=${encodeURIComponent(r.id)}" class="card card--hover" style="padding:12px 14px;background:var(--color-bg);color:inherit;display:flex;flex-direction:column;gap:4px;">
            <span class="pill-badge ${r.format === 'PDF' ? 'pill-badge--blue' : 'pill-badge--purple'}" style="align-self:flex-start;">${escHtml(r.format)} • ${escHtml(r.category)}</span>
            <strong style="font-size:var(--text-sm);color:var(--color-navy);">${escHtml(r.title)}</strong>
          </a>
        `).join('');
      }
    }

    render();
    window.addEventListener('icc:statechange', render);
    window.addEventListener('icc:learningchange', render);
  }

  /* ===================== 3. DAFTAR KELAS (kelas.html) ===================== */
  function initKelasCatalogPage() {
    const grid = document.getElementById('kelas-catalog-grid');
    if (!grid) return;

    let statusFilter = 'Semua';
    let batchFilter = 'Semua';
    let query = '';

    function renderBatchChips() {
      const mount = document.getElementById('kelas-batch-chips');
      if (!mount) return;
      const batches = window.ICC_STATE.getMasterData().batches;
      mount.innerHTML = `
        <button type="button" class="filter-pill ${batchFilter === 'Semua' ? 'is-active-ocean' : ''}" data-kbatch="Semua">Semua Batch</button>
        ${batches.map(b => `<button type="button" class="filter-pill ${batchFilter === b.name ? 'is-active-ocean' : ''}" data-kbatch="${escHtml(b.name)}">${escHtml(b.name)}</button>`).join('')}
      `;
      mount.querySelectorAll('[data-kbatch]').forEach(btn => {
        btn.addEventListener('click', () => {
          batchFilter = btn.dataset.kbatch;
          renderBatchChips();
          render();
        });
      });
    }

    function render() {
      const role = window.ICC_STATE.getRole();
      if (!role.loggedIn) {
        window.location.href = 'login.html';
        return;
      }
      const classes = window.ICC_STATE.getClasses();
      const prog = window.ICC_STATE.getProgress();

      const actionMount = document.getElementById('kelas-hero-actions');
      if (actionMount) {
        if (!role.loggedIn) {
          actionMount.innerHTML = `<a href="login.html" class="btn btn--navy btn--sm">Masuk untuk Ikuti Kelas →</a>`;
        } else if (role.id === 'admin') {
          actionMount.innerHTML = `<a href="profil.html?tab=admin-kelas" class="btn btn--ocean btn--sm">Kelola Kelas &amp; Enrollment →</a>`;
        } else if (role.id === 'mentor' || role.id === 'guardian') {
          actionMount.innerHTML = `<a href="profil.html?tab=${role.id === 'mentor' ? 'mentor-kelas' : 'guardian-kelas'}" class="btn btn--soft btn--sm">Buka Panel Ampuan →</a>`;
        } else {
          actionMount.innerHTML = `<a href="profil.html?tab=umkm-kelas" class="btn btn--outline btn--sm">Ringkasan Progres Saya</a>`;
        }
      }

      const statsMount = document.getElementById('kelas-stats-mount');
      if (statsMount) {
        const activeClasses = classes.filter(c => c.status === 'Aktif');
        const avgProg = activeClasses.length
          ? Math.round(activeClasses.reduce((s, c) => s + window.ICC_STATE.computeClassProgress(c).percent, 0) / activeClasses.length)
          : 0;
        const quizVals = Object.values(prog.quizScores || {});
        const avgScore = quizVals.length ? Math.round(quizVals.reduce((s, q) => s + q.score, 0) / quizVals.length) : 0;
        statsMount.innerHTML = `
          <div class="kelas-stat-card"><span class="kelas-stat-card__lbl">Program Kelas Aktif</span><span class="kelas-stat-card__val">${activeClasses.length} Kelas</span></div>
          <div class="kelas-stat-card"><span class="kelas-stat-card__lbl">${role.loggedIn ? 'Rata-rata Progres Belajar' : 'Format Modul Tersedia'}</span><span class="kelas-stat-card__val">${role.loggedIn ? `${avgProg}%` : 'PDF · Video · Kuis'}</span></div>
          <div class="kelas-stat-card"><span class="kelas-stat-card__lbl">${role.loggedIn ? 'Rata-rata Skor Assessment' : 'Pendampingan Aktif'}</span><span class="kelas-stat-card__val">${role.loggedIn ? `${avgScore} / 100` : 'Mentor & Cyber Guardian'}</span></div>
        `;
      }

      const filtered = classes.filter(cls => {
        const cp = window.ICC_STATE.computeClassProgress(cls);
        const matchBatch = batchFilter === 'Semua' || cls.batch === batchFilter;
        const matchQ = !query || cls.title.toLowerCase().includes(query) || cls.description.toLowerCase().includes(query);
        let matchStatus = true;
        if (statusFilter === 'Aktif') matchStatus = cls.status === 'Aktif';
        else if (statusFilter === 'Selesai') matchStatus = cp.percent === 100;
        else if (statusFilter === 'Draft') matchStatus = cls.status === 'Draft';
        return matchBatch && matchQ && matchStatus;
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="card" style="grid-column:1/-1;padding:36px;text-align:center;color:var(--color-text-muted);">Tidak ada kelas yang sesuai dengan filter tersebut.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(cls => {
        const counts = countClassModules(cls);
        const cp = window.ICC_STATE.computeClassProgress(cls);
        const totalUmkm = (cls.enrolledIds ? cls.enrolledIds.length : 0) + (cls.extraEnrolledCount || 0);
        const statusCls = cls.status === 'Aktif' ? 'pill-badge--teal' : 'pill-badge--amber';
        let ctaLabel = 'Lihat Silabus Kelas →';
        if (role.loggedIn) {
          if (isManagerRole(role)) ctaLabel = 'Kelola Ruang Kelas →';
          else ctaLabel = cp.percent === 100 ? 'Tinjau Kelas ✓' : (cp.percent > 0 ? 'Lanjutkan Belajar →' : 'Masuk Kelas →');
        }

        return `
          <article class="card card--hover kelas-card">
            <div class="kelas-card__banner">
              <div class="kelas-card__banner-top">
                <span class="pill-badge pill-badge--blue">${escHtml(cls.batch)}</span>
                <span class="pill-badge ${statusCls}">● ${escHtml(cls.status)}</span>
              </div>
              <h2 class="kelas-card__title">${escHtml(cls.title)}</h2>
            </div>

            <p class="kelas-card__desc">${escHtml(cls.description)}</p>

            <div class="kelas-card__chips">
              <span class="pill-badge pill-badge--blue">${counts.pdf} PDF</span>
              <span class="pill-badge pill-badge--purple">${counts.video} Video</span>
              <span class="pill-badge pill-badge--teal">${counts.kuis} Kuis</span>
            </div>

            <div class="kelas-card__meta">
              <span>Mentor: <strong style="color:var(--color-navy);">${escHtml(cls.mentor)}</strong></span>
              <span>Cyber Guardian: ${escHtml((cls.guardians || []).join(', ') || '-')} • ${totalUmkm} UMKM</span>
            </div>

            ${role.loggedIn ? `
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="prog-track"><div class="prog-fill ${cp.percent === 100 ? 'prog-fill--teal' : ''}" style="width:${cp.percent}%;"></div></div>
                <strong style="font-size:var(--text-xs);color:var(--color-navy);">${cp.percent}%</strong>
              </div>
            ` : ''}

            <div class="kelas-card__foot">
              <span class="text-muted" style="font-size:var(--text-xs);">${counts.total} Modul Terstruktur</span>
              <a href="kelas-detail.html?id=${encodeURIComponent(cls.id)}" class="btn btn--ocean btn--sm">${ctaLabel}</a>
            </div>
          </article>
        `;
      }).join('');
    }

    document.querySelectorAll('[data-kstatus]').forEach(btn => {
      btn.addEventListener('click', () => {
        statusFilter = btn.dataset.kstatus;
        document.querySelectorAll('[data-kstatus]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        render();
      });
    });

    const searchInp = document.getElementById('kelas-search-input');
    if (searchInp) {
      searchInp.addEventListener('input', () => {
        query = searchInp.value.trim().toLowerCase();
        render();
      });
    }

    renderBatchChips();
    render();
    window.addEventListener('icc:statechange', render);
    window.addEventListener('icc:masterchange', () => { renderBatchChips(); render(); });
    window.addEventListener('icc:learningchange', render);
  }

  /* ===================== 4. RUANG KELAS (kelas-detail.html) ===================== */
  function initKelasDetailPage() {
    const titleEl = document.getElementById('cd-title');
    if (!titleEl) return;

    const params = new URLSearchParams(window.location.search);
    const classId = params.get('id') || 'cls-1';
    let activeTab = 'kurikulum';

    function openModuleModal(cls) {
      const modal = document.getElementById('modal-cd-add-mod');
      if (!modal) return;
      const chSel = document.getElementById('cd-mod-chapter');
      if (chSel) {
        chSel.innerHTML = (cls.chapters || []).map(ch => `<option value="${escHtml(ch.id)}">${escHtml(ch.title)}</option>`).join('');
      }
      modal.classList.add('is-open');
    }

    function openParticipantLog(accountId) {
      const acc = window.ICC_STATE.getAccounts().find(a => a.id === accountId) || { id: accountId, name: 'Peserta UMKM', unit: 'UMKM Binaan', phone: '-' };
      const logs = (accountId === 'u1' ? window.ICC_STATE.getProgress().logs : null) ||
        (window.ICC_DATA.studentLogs && window.ICC_DATA.studentLogs[accountId]) || [];
      const body = document.getElementById('cd-slog-body');
      const modal = document.getElementById('modal-cd-student-log');
      if (!body || !modal) return;
      body.innerHTML = `
        <div class="card" style="padding:12px 14px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div><strong style="color:var(--color-navy);">${escHtml(acc.name)}</strong><div class="text-muted" style="font-size:var(--text-xs);">${escHtml(acc.unit)} • ${escHtml(acc.phone || '-')}</div></div>
          <span class="role-badge role-badge--umkm">UMKM</span>
        </div>
        ${logs.length
          ? logs.map(l => `
            <div class="card" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div><div style="font-weight:600;font-size:var(--text-sm);color:var(--color-navy);">[${escHtml(l.type)}] ${escHtml(l.title)}</div><div class="text-muted" style="font-size:var(--text-xs);">${escHtml(l.time)}</div></div>
              <span class="pill-badge ${l.status.includes('Perlu') ? 'pill-badge--amber' : 'pill-badge--teal'}">${escHtml(l.status)}</span>
            </div>`).join('')
          : '<p class="text-muted" style="text-align:center;padding:12px 0;">Belum ada log aktivitas.</p>'
        }
      `;
      modal.classList.add('is-open');
    }

    function render() {
      const role = window.ICC_STATE.getRole();
      if (!role.loggedIn) {
        window.location.href = 'login.html';
        return;
      }
      const canManage = isManagerRole(role);
      const classes = window.ICC_STATE.getClasses();
      const cls = classes.find(c => c.id === classId) || classes[0];
      const cp = window.ICC_STATE.computeClassProgress(cls);
      const prog = window.ICC_STATE.getProgress();
      const counts = countClassModules(cls);
      const totalUmkm = (cls.enrolledIds ? cls.enrolledIds.length : 0) + (cls.extraEnrolledCount || 0);

      if (!canManage && activeTab === 'peserta') activeTab = 'kurikulum';

      titleEl.textContent = cls.title;
      document.getElementById('cd-batch').textContent = cls.batch;
      document.getElementById('cd-status').textContent = `● ${cls.status}`;
      document.getElementById('cd-desc').textContent = cls.description;
      document.getElementById('cd-staff').innerHTML = `
        <span>👨‍🏫 Mentor: <strong>${escHtml(cls.mentor)}</strong></span>
        <span>🛡️ Cyber Guardian: <strong>${escHtml((cls.guardians || []).join(', ') || '-')}</strong></span>
        <span>👥 Peserta: <strong>${totalUmkm} UMKM</strong></span>
      `;
      document.getElementById('cd-bc-title').textContent = cls.title;

      const flatMods = (cls.chapters || []).flatMap(ch => ch.modules || []);
      const firstPending = flatMods.find(m => !window.ICC_STATE.isModuleCompleted(cls.id, m.quizId || m.id, m.type)) || flatMods[0];
      const nextUrl = firstPending
        ? (firstPending.type === 'Kuis'
          ? `kuis.html?classId=${encodeURIComponent(cls.id)}&quizId=${encodeURIComponent(firstPending.quizId || firstPending.id)}`
          : `materi-detail.html?id=${encodeURIComponent(firstPending.id)}&classId=${encodeURIComponent(cls.id)}`)
        : '#';

      const progMount = document.getElementById('cd-progress-box');
      if (progMount) {
        if (!role.loggedIn) {
          progMount.innerHTML = `
            <span class="pill-badge pill-badge--amber" style="align-self:flex-start;">Pratinjau Kurikulum</span>
            <strong style="color:var(--color-navy);font-size:var(--text-base);">${counts.pdf} PDF • ${counts.video} Video • ${counts.kuis} Kuis</strong>
            <p class="text-secondary" style="font-size:var(--text-xs);">Masuk menggunakan akun dari Admin STEI ITB untuk mengunduh materi, mengerjakan kuis, dan mencatat progres.</p>
            <a href="login.html" class="btn btn--ocean btn--sm btn--full">Masuk untuk Belajar →</a>
          `;
        } else {
          progMount.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="text-muted" style="font-size:var(--text-xs);font-weight:700;">PROGRES KELAS</span>
              <strong style="color:var(--color-teal-text);font-size:var(--text-sm);">${cp.done}/${cp.total} Modul</strong>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <div class="prog-track"><div class="prog-fill prog-fill--teal" style="width:${cp.percent}%;"></div></div>
              <strong style="font-size:var(--text-md);color:var(--color-navy);">${cp.percent}%</strong>
            </div>
            <a href="${nextUrl}" class="btn btn--ocean btn--sm btn--full">${cp.percent === 100 ? 'Ulangi / Tinjau Modul →' : 'Lanjutkan Modul Berikutnya →'}</a>
          `;
        }
      }

      const tabsMount = document.getElementById('cd-tabs');
      if (tabsMount) {
        tabsMount.innerHTML = `
          <button type="button" class="chip-btn ${activeTab === 'kurikulum' ? 'is-active' : ''}" data-cd-tab="kurikulum">Kurikulum &amp; Modul (${counts.total})</button>
          <button type="button" class="chip-btn ${activeTab === 'diskusi' ? 'is-active' : ''}" data-cd-tab="diskusi">Diskusi Terkait</button>
          ${canManage ? `<button type="button" class="chip-btn ${activeTab === 'peserta' ? 'is-active' : ''}" data-cd-tab="peserta">Peserta &amp; Log Progres (${totalUmkm})</button>` : ''}
        `;
        tabsMount.querySelectorAll('[data-cd-tab]').forEach(b => {
          b.addEventListener('click', () => {
            activeTab = b.dataset.cdTab;
            render();
          });
        });
      }

      const mainMount = document.getElementById('cd-main-panel');
      if (activeTab === 'kurikulum') {
        mainMount.innerHTML = `
          ${canManage ? `
            <div class="card" style="padding:14px 16px;background:var(--color-blue-tint);border-color:var(--color-blue-border);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
              <div>
                <strong style="color:var(--color-navy);font-size:var(--text-md);">Mode Pengampu (${escHtml(role.shortLabel)})</strong>
                <div class="text-secondary" style="font-size:var(--text-xs);">Anda dapat menambah modul PDF, Video, atau Kuis baru ke dalam kelas ini.</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn--ocean btn--sm" id="btn-cd-add-mod">+ Tambah Modul</button>
                ${role.id === 'admin' ? `<a href="profil.html?tab=admin-kelas" class="btn btn--outline btn--sm">Kelola Enrollment UMKM</a>` : ''}
              </div>
            </div>
          ` : ''}
          <div style="display:flex;flex-direction:column;gap:16px;">
            ${(cls.chapters || []).map(ch => `
              <section class="card chapter-card">
                <div class="chapter-card__head">
                  <h2 class="chapter-card__title">${escHtml(ch.title)}</h2>
                  <span class="pill-badge pill-badge--muted">${(ch.modules || []).length} Modul</span>
                </div>
                <div class="module-list">
                  ${(ch.modules || []).map((mod, mIdx) => {
                    const mKey = mod.quizId || mod.id;
                    const done = window.ICC_STATE.isModuleCompleted(cls.id, mKey, mod.type);
                    const qResult = mod.type === 'Kuis' && prog.quizScores ? prog.quizScores[mKey] : null;
                    const iconClass = mod.type === 'PDF' ? 'module-type-icon--pdf' : (mod.type === 'Video' ? 'module-type-icon--video' : 'module-type-icon--kuis');
                    const href = mod.type === 'Kuis'
                      ? `kuis.html?classId=${encodeURIComponent(cls.id)}&quizId=${encodeURIComponent(mKey)}`
                      : `materi-detail.html?id=${encodeURIComponent(mod.id)}&classId=${encodeURIComponent(cls.id)}`;
                    const actionLabel = mod.type === 'Kuis'
                      ? (canManage ? 'Kelola / Pratinjau Kuis →' : (qResult ? 'Lihat Skor / Ulangi →' : 'Kerjakan Kuis →'))
                      : (mod.type === 'PDF' ? 'Baca & Unduh PDF →' : 'Tonton Video →');

                    return `
                      <div class="module-row">
                        <div class="module-row__left">
                          <span class="module-type-icon ${iconClass}">${escHtml(mod.type)}</span>
                          <div>
                            <div class="module-row__title">${escHtml(mod.title)}</div>
                            <div class="module-row__meta">${escHtml(mod.meta)}</div>
                          </div>
                        </div>
                        <div class="module-row__actions">
                          ${role.loggedIn
                            ? (qResult
                              ? `<span class="pill-badge pill-badge--teal">Skor ${qResult.score}/100</span>`
                              : (done ? `<span class="pill-badge pill-badge--teal">✓ Selesai</span>` : `<span class="pill-badge pill-badge--muted">○ Belum</span>`))
                            : ''}
                          <a href="${href}" class="btn ${mod.type === 'Kuis' ? 'btn--teal' : 'btn--soft'} btn--sm">${actionLabel}</a>
                          ${canManage ? `
                            <button type="button" class="btn btn--outline btn--sm" data-move-mod="${ch.id}:${mIdx}:-1" title="Naikkan urutan">↑</button>
                            <button type="button" class="btn btn--danger-soft btn--sm" data-del-mod="${ch.id}:${mIdx}" title="Hapus modul">✕</button>
                          ` : ''}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </section>
            `).join('')}
          </div>
        `;
        const addModBtn = document.getElementById('btn-cd-add-mod');
        if (addModBtn) addModBtn.addEventListener('click', () => openModuleModal(cls));
        mainMount.querySelectorAll('[data-move-mod]').forEach(btn => {
          btn.addEventListener('click', () => {
            const [chId, idxStr, dirStr] = btn.dataset.moveMod.split(':');
            const idx = Number(idxStr);
            const targetIdx = idx + Number(dirStr);
            const ch = (cls.chapters || []).find(c => c.id === chId);
            if (ch && targetIdx >= 0 && targetIdx < ch.modules.length) {
              const tmp = ch.modules[idx];
              ch.modules[idx] = ch.modules[targetIdx];
              ch.modules[targetIdx] = tmp;
              window.ICC_STATE.saveClasses(classes);
              window.ICC_STATE.showToast('Urutan modul diperbarui');
            }
          });
        });
        mainMount.querySelectorAll('[data-del-mod]').forEach(btn => {
          btn.addEventListener('click', () => {
            const [chId, idxStr] = btn.dataset.delMod.split(':');
            const ch = (cls.chapters || []).find(c => c.id === chId);
            if (ch) {
              ch.modules.splice(Number(idxStr), 1);
              window.ICC_STATE.saveClasses(classes);
              window.ICC_STATE.showToast('Modul dihapus dari kelas');
            }
          });
        });
      } else if (activeTab === 'diskusi') {
        const threads = window.ICC_DATA.forumThreads.slice(0, 3);
        mainMount.innerHTML = `
          <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div>
                <h2 style="font-size:var(--text-lg);">Diskusi Forum Terkait Kelas</h2>
                <p class="text-secondary" style="font-size:var(--text-sm);">Tanyakan kendala teknis atau kasus nyata usaha Anda langsung ke Mentor &amp; Cyber Guardian.</p>
              </div>
              <a href="forum.html" class="btn btn--ocean btn--sm">+ Tanya di Forum</a>
            </div>
            ${threads.map(t => `
              <a href="forum-detail.html?id=${encodeURIComponent(t.id)}" class="card card--hover" style="padding:14px 16px;background:var(--color-bg);color:inherit;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div><strong style="color:var(--color-navy);font-size:var(--text-md);">${escHtml(t.title)}</strong><div class="text-muted" style="font-size:var(--text-xs);">${escHtml(t.authorName)} • ${escHtml(t.category)} • ${t.replies.length} Balasan</div></div>
                <span class="pill-badge pill-badge--teal">${escHtml(t.statusLabel)}</span>
              </a>
            `).join('')}
          </div>
        `;
      } else if (activeTab === 'peserta') {
        const umkmList = window.ICC_STATE.getAccounts().filter(a => (cls.enrolledIds || []).includes(a.id));
        mainMount.innerHTML = `
          <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div>
                <h2 style="font-size:var(--text-lg);">Peserta UMKM &amp; Log Progres</h2>
                <p class="text-secondary" style="font-size:var(--text-sm);">Klik nama peserta untuk meninjau log aktivitas membuka PDF/Video dan riwayat skor kuis.</p>
              </div>
              ${role.id === 'admin' ? `<a href="profil.html?tab=admin-kelas" class="btn btn--outline btn--sm">Tambah / Atur Enrollment</a>` : ''}
            </div>
            ${umkmList.length
              ? umkmList.map((u, i) => {
                const pct = i === 0 ? cp.percent : (u.id === 'u4' ? 100 : 40);
                const scr = u.id === 'u1' ? '90/100' : (u.id === 'u4' ? '95/100' : '70/100');
                return `
                  <button type="button" class="card card--hover" data-cd-slog="${escHtml(u.id)}" style="width:100%;text-align:left;padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;cursor:pointer;">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span class="user-chip__avatar">${escHtml(u.initials)}</span>
                      <div><strong style="color:var(--color-navy);">${escHtml(u.name)}</strong><div class="text-muted" style="font-size:var(--text-xs);">${escHtml(u.unit)} • ${escHtml(u.phone || '-')}</div></div>
                    </div>
                    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                      <span class="pill-badge pill-badge--blue">Progres ${pct}%</span>
                      <span class="pill-badge pill-badge--teal">Kuis ${scr}</span>
                      <span style="font-size:var(--text-xs);font-weight:600;color:var(--color-ocean);">Log Aktivitas →</span>
                    </div>
                  </button>`;
              }).join('')
              : '<p class="text-muted" style="padding:16px 0;">Belum ada peserta UMKM yang terdaftar di kelas ini.</p>'
            }
          </div>
        `;
        mainMount.querySelectorAll('[data-cd-slog]').forEach(btn => {
          btn.addEventListener('click', () => openParticipantLog(btn.dataset.cdSlog));
        });
      }

      const sideMount = document.getElementById('cd-sidebar');
      if (sideMount) {
        const quizzes = window.ICC_STATE.getQuizzes();
        const classQuizzes = flatMods.filter(m => m.type === 'Kuis');
        sideMount.innerHTML = `
          <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:12px;">
            <h3 style="font-size:var(--text-lg);">Assessment &amp; Kuis Kelas</h3>
            ${classQuizzes.map(qm => {
              const qObj = quizzes[qm.quizId || qm.id];
              const res = prog.quizScores && prog.quizScores[qm.quizId || qm.id];
              return `
                <div style="padding:12px;border-radius:var(--radius-md);background:var(--color-bg);border:1px solid var(--color-border);display:flex;flex-direction:column;gap:6px;">
                  <strong style="font-size:var(--text-sm);color:var(--color-navy);">${escHtml(qm.title)}</strong>
                  <div class="text-muted" style="font-size:var(--text-xs);">${qObj ? qObj.questions.length : 4} Soal • KKM ${qObj ? qObj.passingScore : 75}</div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="pill-badge ${res ? 'pill-badge--teal' : 'pill-badge--amber'}">${res ? `Skor: ${res.score}/100` : 'Belum Dikerjakan'}</span>
                    <a href="kuis.html?classId=${encodeURIComponent(cls.id)}&quizId=${encodeURIComponent(qm.quizId || qm.id)}" style="font-size:var(--text-xs);font-weight:700;">Buka →</a>
                  </div>
                </div>`;
            }).join('')}
          </div>
          <div class="card" style="padding:20px;background:var(--color-blue-tint);border-color:var(--color-blue-border);display:flex;flex-direction:column;gap:8px;">
            <h3 style="font-size:var(--text-md);">Butuh Bantuan Mentor?</h3>
            <p class="text-secondary" style="font-size:var(--text-xs);">Ajukan pertanyaan terkait materi atau kasus usaha Anda di Forum Diskusi ITB Cyber Clinic.</p>
            <a href="forum.html" class="btn btn--outline btn--sm btn--full">Buka Forum Diskusi →</a>
          </div>
        `;
      }
    }

    const addModForm = document.getElementById('form-cd-add-mod');
    if (addModForm) {
      addModForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const chId = document.getElementById('cd-mod-chapter').value;
        const type = document.getElementById('cd-mod-type').value;
        const title = document.getElementById('cd-mod-title').value.trim();
        const classes = window.ICC_STATE.getClasses();
        const cls = classes.find(c => c.id === classId) || classes[0];
        const ch = (cls.chapters || []).find(c => c.id === chId) || cls.chapters[0];
        if (ch) {
          const newId = (type === 'Kuis' ? 'q' : 'm') + Date.now();
          ch.modules.push({
            id: newId,
            quizId: type === 'Kuis' ? 'q2' : undefined,
            type,
            title,
            meta: type === 'Video' ? '08:00 Menit • Video Tutorial' : (type === 'Kuis' ? '5 Soal Pilihan Ganda • KKM 75' : '10 Halaman PDF • Cloud Storage')
          });
          if (type !== 'Kuis') {
            const mList = window.ICC_STATE.getMateriList();
            mList.unshift({
              id: newId,
              format: type,
              category: 'Keamanan Akun',
              classId: cls.id,
              title,
              meta: type === 'Video' ? '08:00 Menit • Video Tutorial' : '10 Halaman PDF • Cloud Storage',
              pages: type === 'PDF' ? '10 Halaman' : null,
              duration: type === 'Video' ? '08:00' : null,
              embedLabel: type === 'PDF' ? 'Cloud Storage PDF' : 'YouTube Unlisted • STEI ITB',
              summary: 'Materi tambahan yang dialokasikan oleh Mentor/Cyber Guardian ke dalam kelas.',
              keyPoints: ['Pelajari panduan langkah demi langkah pada modul ini.', 'Tandai selesai setelah membaca atau menonton.']
            });
            window.ICC_STATE.saveMateriList(mList);
          }
          window.ICC_STATE.saveClasses(classes);
        }
        document.getElementById('modal-cd-add-mod').classList.remove('is-open');
        addModForm.reset();
        window.ICC_STATE.showToast('Modul baru ditambahkan ke kurikulum kelas!');
      });
    }

    document.querySelectorAll('[data-close-modal]').forEach(b => {
      b.addEventListener('click', () => {
        const m = document.getElementById(b.dataset.closeModal);
        if (m) m.classList.remove('is-open');
      });
    });

    render();
    window.addEventListener('icc:statechange', render);
    window.addEventListener('icc:learningchange', render);
  }

  /* ===================== 5. KUIS & QUIZ BUILDER (kuis.html) ===================== */
  function initKuisPage() {
    const titleEl = document.getElementById('qz-title');
    if (!titleEl) return;

    const params = new URLSearchParams(window.location.search);
    const classId = params.get('classId') || 'cls-1';
    const quizId = params.get('quizId') || 'q2';

    let mode = 'runner'; // runner | result | builder
    let currentIdx = 0;
    let answers = {};
    let lastResult = null;

    function render() {
      const role = window.ICC_STATE.getRole();
      const canBuild = isManagerRole(role);
      const classes = window.ICC_STATE.getClasses();
      const cls = classes.find(c => c.id === classId) || classes[0];
      const quizzes = window.ICC_STATE.getQuizzes();
      const quiz = quizzes[quizId] || Object.values(quizzes)[0];

      if (!canBuild && mode === 'builder') mode = 'runner';

      titleEl.textContent = quiz.title;
      document.getElementById('qz-bc').innerHTML = `<a href="index.html">Beranda</a> / <a href="kelas.html">Kelas</a> / <a href="kelas-detail.html?id=${encodeURIComponent(cls.id)}">${escHtml(cls.title)}</a> / <span>Kuis</span>`;
      document.getElementById('qz-meta').textContent = `${quiz.questions.length} Soal Pilihan Ganda • Nilai Lulus (KKM): ${quiz.passingScore}/100`;

      const modeBar = document.getElementById('qz-mode-bar');
      if (modeBar) {
        modeBar.classList.toggle('is-hidden', !canBuild);
        if (canBuild) {
          modeBar.innerHTML = `
            <button type="button" class="chip-btn ${mode !== 'builder' ? 'is-active' : ''}" id="btn-qz-mode-run">Pratinjau Kuis (Runner)</button>
            <button type="button" class="chip-btn ${mode === 'builder' ? 'is-active' : ''}" id="btn-qz-mode-build">Editor Soal (Quiz Builder)</button>
          `;
          document.getElementById('btn-qz-mode-run').addEventListener('click', () => { mode = 'runner'; render(); });
          document.getElementById('btn-qz-mode-build').addEventListener('click', () => { mode = 'builder'; render(); });
        }
      }

      const mount = document.getElementById('qz-main-mount');
      if (!role.loggedIn) {
        mount.innerHTML = `
          <div class="card" style="padding:36px;text-align:center;background:var(--color-blue-tint);border-color:var(--color-blue-border);display:flex;flex-direction:column;align-items:center;gap:12px;">
            <span class="pill-badge pill-badge--blue">Akses Kuis Peserta</span>
            <h2 style="font-size:var(--text-xl);">Masuk untuk Mengerjakan Assessment</h2>
            <p class="text-secondary" style="max-width:480px;font-size:var(--text-md);">Skor kuis dihitung otomatis dan tersimpan ke log progres kelas Anda bersama Mentor &amp; Cyber Guardian.</p>
            <a href="login.html" class="btn btn--navy">Masuk ke Platform →</a>
          </div>
        `;
        return;
      }

      if (mode === 'builder') {
        mount.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:20px;">
            <form id="form-qz-settings" class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
              <h2 style="font-size:var(--text-lg);">Pengaturan Kuis Otomatis</h2>
              <div class="form-grid-2">
                <div class="form-group"><label class="form-label" for="qb-title">Judul Kuis</label><input type="text" id="qb-title" class="form-input" value="${escHtml(quiz.title)}" required></div>
                <div class="form-group"><label class="form-label" for="qb-kkm">Nilai Minimum Lulus (KKM)</label><input type="number" id="qb-kkm" class="form-input" min="50" max="100" value="${quiz.passingScore}" required></div>
              </div>
              <div style="display:flex;justify-content:flex-end;">
                <button type="submit" class="btn btn--navy btn--sm">Simpan Pengaturan Kuis</button>
              </div>
            </form>

            <form id="form-qz-add-q" class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
              <h2 style="font-size:var(--text-lg);">+ Tambah Soal Pilihan Ganda Baru</h2>
              <div class="form-group">
                <label class="form-label" for="qb-prompt">Pertanyaan Soal</label>
                <textarea id="qb-prompt" class="form-input" rows="2" placeholder="Tuliskan skenario atau pertanyaan keamanan siber yang mudah dipahami UMKM..." required></textarea>
              </div>
              <div class="form-grid-2">
                <div class="form-group"><label class="form-label" for="qb-opt-0">Opsi A</label><input type="text" id="qb-opt-0" class="form-input" required></div>
                <div class="form-group"><label class="form-label" for="qb-opt-1">Opsi B</label><input type="text" id="qb-opt-1" class="form-input" required></div>
                <div class="form-group"><label class="form-label" for="qb-opt-2">Opsi C</label><input type="text" id="qb-opt-2" class="form-input" required></div>
                <div class="form-group"><label class="form-label" for="qb-opt-3">Opsi D</label><input type="text" id="qb-opt-3" class="form-input" required></div>
              </div>
              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="qb-ans">Kunci Jawaban Benar</label>
                  <select id="qb-ans" class="form-input">
                    <option value="0">Opsi A</option>
                    <option value="1">Opsi B</option>
                    <option value="2">Opsi C</option>
                    <option value="3">Opsi D</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="qb-exp">Pembahasan Singkat</label>
                  <input type="text" id="qb-exp" class="form-input" placeholder="Alasan singkat jawaban benar" required>
                </div>
              </div>
              <div style="display:flex;justify-content:flex-end;">
                <button type="submit" class="btn btn--ocean btn--sm">+ Tambah ke Daftar Soal</button>
              </div>
            </form>

            <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:12px;">
              <h2 style="font-size:var(--text-lg);">Daftar Soal Aktif (${quiz.questions.length})</h2>
              ${quiz.questions.map((q, qi) => `
                <div style="padding:14px;border-radius:var(--radius-md);background:var(--color-bg);border:1px solid var(--color-border);display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
                  <div>
                    <strong style="color:var(--color-navy);font-size:var(--text-md);">${qi + 1}. ${escHtml(q.prompt)}</strong>
                    <div class="text-muted" style="font-size:var(--text-xs);margin-top:4px;">Kunci: ${['A', 'B', 'C', 'D'][q.answerIndex]} — ${escHtml(q.options[q.answerIndex])}</div>
                  </div>
                  <button type="button" class="btn btn--danger-soft btn--sm" data-del-q="${qi}">Hapus</button>
                </div>
              `).join('')}
            </div>
          </div>
        `;
        document.getElementById('form-qz-settings').addEventListener('submit', (e) => {
          e.preventDefault();
          quiz.title = document.getElementById('qb-title').value.trim() || quiz.title;
          quiz.passingScore = Number(document.getElementById('qb-kkm').value) || 75;
          quizzes[quiz.id] = quiz;
          window.ICC_STATE.saveQuizzes(quizzes);
          window.ICC_STATE.showToast('Pengaturan kuis disimpan!');
        });
        document.getElementById('form-qz-add-q').addEventListener('submit', (e) => {
          e.preventDefault();
          quiz.questions.push({
            id: 'q-' + Date.now(),
            prompt: document.getElementById('qb-prompt').value.trim(),
            options: [0, 1, 2, 3].map(i => document.getElementById(`qb-opt-${i}`).value.trim()),
            answerIndex: Number(document.getElementById('qb-ans').value),
            explanation: document.getElementById('qb-exp').value.trim()
          });
          quizzes[quiz.id] = quiz;
          window.ICC_STATE.saveQuizzes(quizzes);
          window.ICC_STATE.showToast('Soal baru berhasil ditambahkan!');
        });
        mount.querySelectorAll('[data-del-q]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (quiz.questions.length <= 1) {
              window.ICC_STATE.showToast('Minimal harus ada 1 soal dalam kuis.');
              return;
            }
            quiz.questions.splice(Number(btn.dataset.delQ), 1);
            quizzes[quiz.id] = quiz;
            window.ICC_STATE.saveQuizzes(quizzes);
            window.ICC_STATE.showToast('Soal dihapus dari kuis');
          });
        });
        return;
      }

      if (mode === 'result' && lastResult) {
        const passed = lastResult.score >= quiz.passingScore;
        mount.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:20px;">
            <div class="card" style="padding:28px;text-align:center;display:flex;flex-direction:column;gap:14px;">
              <div class="quiz-score-circle" style="${!passed ? 'background:var(--color-amber-soft);border-color:var(--color-amber-text);color:var(--color-amber-text);' : ''}">
                <span class="quiz-score-circle__num">${lastResult.score}</span>
                <span style="font-size:var(--text-xs);font-weight:700;">dari 100</span>
              </div>
              <div>
                <span class="pill-badge ${passed ? 'pill-badge--teal' : 'pill-badge--amber'}">${passed ? '✓ LULUS ASSESSMENT' : '● PERLU MENGULANG'}</span>
                <h2 style="font-size:var(--text-xl);margin-top:8px;">${passed ? 'Bagus! Pemahaman Keamanan Siber Anda Baik' : 'Mari Tinjau Pembahasan & Coba Lagi'}</h2>
                <p class="text-secondary" style="font-size:var(--text-md);margin-top:4px;">Anda menjawab benar <strong>${lastResult.correct} dari ${lastResult.total} soal</strong> (KKM ${quiz.passingScore}). Hasil otomatis tercatat ke log progres kelas.</p>
              </div>
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
                <button type="button" class="btn btn--outline" id="btn-qz-retry">Ulangi Kuis</button>
                <a href="kelas-detail.html?id=${encodeURIComponent(cls.id)}" class="btn btn--ocean">Kembali ke Ruang Kelas →</a>
              </div>
            </div>

            <div class="card" style="padding:22px;display:flex;flex-direction:column;gap:14px;">
              <h3 style="font-size:var(--text-lg);">Pembahasan Jawaban</h3>
              ${quiz.questions.map((q, qi) => {
                const userAns = answers[qi];
                const isOk = userAns === q.answerIndex;
                return `
                  <div style="padding:14px;border-radius:var(--radius-md);background:var(--color-bg);border:1px solid ${isOk ? 'var(--color-teal-border)' : 'var(--color-red-border)'};display:flex;flex-direction:column;gap:6px;">
                    <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                      <strong style="color:var(--color-navy);font-size:var(--text-md);">${qi + 1}. ${escHtml(q.prompt)}</strong>
                      <span class="pill-badge ${isOk ? 'pill-badge--teal' : 'pill-badge--amber'}">${isOk ? '✓ Benar' : '✕ Kurang Tepat'}</span>
                    </div>
                    <div style="font-size:var(--text-sm);color:var(--color-text-dark);">Jawaban benar: <strong>${['A', 'B', 'C', 'D'][q.answerIndex]}. ${escHtml(q.options[q.answerIndex])}</strong></div>
                    <div style="font-size:var(--text-xs);color:var(--color-text-secondary);">💡 ${escHtml(q.explanation)}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        document.getElementById('btn-qz-retry').addEventListener('click', () => {
          answers = {};
          currentIdx = 0;
          lastResult = null;
          mode = 'runner';
          render();
        });
        return;
      }

      // Runner Mode
      if (currentIdx >= quiz.questions.length) currentIdx = 0;
      const curQ = quiz.questions[currentIdx];
      const answeredCount = Object.keys(answers).length;
      const letters = ['A', 'B', 'C', 'D'];

      mount.innerHTML = `
        <div class="quiz-shell">
          <div class="card" style="padding:24px;display:flex;flex-direction:column;gap:18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <span class="pill-badge pill-badge--blue">Soal ${currentIdx + 1} dari ${quiz.questions.length}</span>
              <span class="text-muted" style="font-size:var(--text-xs);font-weight:600;">${answeredCount}/${quiz.questions.length} Terjawab</span>
            </div>
            <h2 style="font-size:var(--text-xl);line-height:1.4;">${escHtml(curQ.prompt)}</h2>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${curQ.options.map((opt, oi) => `
                <button type="button" class="quiz-option ${answers[currentIdx] === oi ? 'is-selected' : ''}" data-pick-opt="${oi}">
                  <span class="quiz-option__letter">${letters[oi]}</span>
                  <span>${escHtml(opt)}</span>
                </button>
              `).join('')}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding-top:8px;border-top:1px solid var(--color-border);">
              <button type="button" class="btn btn--outline btn--sm" id="btn-qz-prev" ${currentIdx === 0 ? 'disabled' : ''}>← Sebelumnya</button>
              <div style="display:flex;gap:8px;">
                ${currentIdx < quiz.questions.length - 1
                  ? `<button type="button" class="btn btn--ocean btn--sm" id="btn-qz-next">Selanjutnya →</button>`
                  : `<button type="button" class="btn btn--teal btn--sm" id="btn-qz-submit">Kumpulkan Jawaban ✓</button>`
                }
              </div>
            </div>
          </div>

          <aside class="card" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
            <h3 style="font-size:var(--text-md);">Navigasi Nomor Soal</h3>
            <div class="quiz-num-grid">
              ${quiz.questions.map((_, qi) => `
                <button type="button" class="quiz-num-btn ${qi === currentIdx ? 'is-current' : (answers[qi] !== undefined ? 'is-answered' : '')}" data-jump-q="${qi}">${qi + 1}</button>
              `).join('')}
            </div>
            <div style="height:1px;background:var(--color-border);"></div>
            <button type="button" class="btn btn--teal btn--sm btn--full" id="btn-qz-submit-side">Selesai &amp; Hitung Skor</button>
            <a href="kelas-detail.html?id=${encodeURIComponent(cls.id)}" class="btn btn--outline btn--sm btn--full">Kembali ke Kelas</a>
          </aside>
        </div>
      `;

      mount.querySelectorAll('[data-pick-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          answers[currentIdx] = Number(btn.dataset.pickOpt);
          render();
        });
      });
      mount.querySelectorAll('[data-jump-q]').forEach(btn => {
        btn.addEventListener('click', () => {
          currentIdx = Number(btn.dataset.jumpQ);
          render();
        });
      });
      const prev = document.getElementById('btn-qz-prev');
      if (prev) prev.addEventListener('click', () => { if (currentIdx > 0) { currentIdx--; render(); } });
      const next = document.getElementById('btn-qz-next');
      if (next) next.addEventListener('click', () => { if (currentIdx < quiz.questions.length - 1) { currentIdx++; render(); } });

      const submitQuiz = () => {
        if (Object.keys(answers).length < quiz.questions.length) {
          window.ICC_STATE.showToast('Lengkapi semua jawaban soal sebelum mengumpulkan.');
          return;
        }
        const correct = quiz.questions.reduce((acc, q, qi) => acc + (answers[qi] === q.answerIndex ? 1 : 0), 0);
        const score = Math.round((correct / quiz.questions.length) * 100);
        const passed = score >= quiz.passingScore;
        window.ICC_STATE.recordQuizResult(cls.id, quiz.id, quiz.title, score, passed, correct, quiz.questions.length);
        lastResult = { score, passed, correct, total: quiz.questions.length };
        mode = 'result';
        render();
        window.ICC_STATE.showToast(`Skor otomatis: ${score}/100 (${passed ? 'Lulus' : 'Perlu Mengulang'})`);
      };
      const sub1 = document.getElementById('btn-qz-submit');
      const sub2 = document.getElementById('btn-qz-submit-side');
      if (sub1) sub1.addEventListener('click', submitQuiz);
      if (sub2) sub2.addEventListener('click', submitQuiz);
    }

    render();
    window.addEventListener('icc:statechange', render);
    window.addEventListener('icc:learningchange', render);
  }

  window.addEventListener('DOMContentLoaded', () => {
    initMateriCatalogPage();
    initMateriDetailPage();
    initKelasCatalogPage();
    initKelasDetailPage();
    initKuisPage();
  });
})();
