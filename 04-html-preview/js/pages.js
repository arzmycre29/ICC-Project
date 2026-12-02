/* ==========================================================================
   ITB Cyber Clinic — Page-Specific Interactions
   ========================================================================== */

(function () {
  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-password]').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.togglePassword);
        if (!input) return;
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.textContent = isPassword ? 'Sembunyikan' : 'Tampilkan';
      });
    });
  }

  /* ===================== LANDING PAGE ===================== */
  function initLandingPage() {
    const materiGrid = document.getElementById('materi-grid');
    const forumGrid = document.getElementById('forum-grid');
    const artikelGrid = document.getElementById('landing-artikel-grid');
    if (!materiGrid) return;

    let selectedFormat = 'Semua';
    let selectedTopic = 'Semua';
    let selectedArtCat = 'Semua';
    let searchQuery = '';

    function renderMateri() {
      const role = window.ICC_STATE.getRole();
      const filtered = window.ICC_DATA.materi.filter(item => {
        const matchFormat = selectedFormat === 'Semua' || item.format === selectedFormat;
        const matchTopic = selectedTopic === 'Semua' || item.category === selectedTopic;
        const matchQuery = !searchQuery ||
          item.title.toLowerCase().includes(searchQuery) ||
          item.category.toLowerCase().includes(searchQuery);
        return matchFormat && matchTopic && matchQuery;
      });

      if (!filtered.length) {
        materiGrid.innerHTML = `<div class="card" style="grid-column:1/-1;padding:28px;text-align:center;color:var(--color-text-muted);">Belum ada materi yang cocok dengan filter tersebut.</div>`;
        return;
      }

      materiGrid.innerHTML = filtered.slice(0, 3).map(item => {
        const isPdf = item.format === 'PDF';
        const ctaText = role.loggedIn
          ? (isPdf ? 'Unduh PDF' : 'Tonton Video')
          : (isPdf ? 'Login untuk Unduh' : 'Login untuk Tonton');
        const ctaHref = role.loggedIn ? '#materi' : 'login.html';

        const thumbInner = isPdf
          ? `
            <div class="materi-thumb__doc">
              <img src="assets/icons/materi.svg" alt="" width="24" height="24">
              <div class="materi-thumb__lines">
                <span class="materi-thumb__line materi-thumb__line--accent"></span>
                <span class="materi-thumb__line"></span>
                <span class="materi-thumb__line materi-thumb__line--cyan"></span>
              </div>
            </div>
          `
          : `
            <span class="materi-thumb__play" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5"></polygon></svg>
            </span>
            <div class="materi-thumb__bar">
              <span>▶</span>
              <span class="materi-thumb__progress"><span></span></span>
              <span>${item.duration}</span>
            </div>
          `;

        return `
          <article class="card card--hover materi-card">
            <div class="materi-thumb">
              <div class="materi-thumb__badges">
                <span class="pill-badge ${isPdf ? 'pill-badge--navy' : 'pill-badge--blue'}" style="${!isPdf ? 'background:var(--color-ocean);color:#fff;' : ''}">${item.format}</span>
                <span class="pill-badge pill-badge--blue" style="background:#fff;">${item.category}</span>
              </div>
              ${thumbInner}
            </div>
            <h3 class="materi-card__title">${item.title}</h3>
            <p class="materi-card__meta">${item.meta}</p>
            <a href="${ctaHref}" class="materi-card__cta" data-materi-action="${item.id}">
              <span>${ctaText}</span>
              <span>→</span>
            </a>
          </article>
        `;
      }).join('');

      materiGrid.querySelectorAll('[data-materi-action]').forEach(link => {
        link.addEventListener('click', (e) => {
          if (window.ICC_STATE.getRole().loggedIn) {
            e.preventDefault();
            window.ICC_STATE.showToast('Preview: Materi siap dibuka (halaman katalog penuh di fase berikutnya)');
          }
        });
      });
    }

    function renderForum() {
      forumGrid.innerHTML = window.ICC_DATA.forum.map(f => `
        <a href="forum-detail.html?id=${f.id}" class="card card--hover forum-card" style="color:inherit;">
          <div class="forum-card__top">
            <span class="pill-badge pill-badge--muted">${f.topic}</span>
            <span class="pill-badge pill-badge--teal">✓ ${f.badge}</span>
          </div>
          <h3 class="forum-card__title">${f.title}</h3>
          <p class="forum-card__meta">${f.replies} Balasan • ${f.helper}</p>
        </a>
      `).join('');
    }

    function renderLandingArtikel() {
      const list = window.ICC_DATA.artikel.filter(a => selectedArtCat === 'Semua' || a.category === selectedArtCat);
      artikelGrid.innerHTML = list.slice(0, 3).map(a => `
        <article class="card card--hover article-card">
          <div class="article-card__top">
            <span class="pill-badge pill-badge--blue">${a.category}</span>
            <span>${a.date}</span>
          </div>
          <h3 class="article-card__title">${a.title}</h3>
          <p class="article-card__excerpt">${a.excerpt}</p>
          <a href="artikel-detail.html?slug=${a.slug}" class="article-card__more">Baca Selengkapnya →</a>
        </article>
      `).join('');
    }

    document.querySelectorAll('[data-materi-format]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedFormat = btn.dataset.materiFormat;
        document.querySelectorAll('[data-materi-format]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderMateri();
      });
    });

    document.querySelectorAll('[data-materi-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedTopic = btn.dataset.materiTopic;
        document.querySelectorAll('[data-materi-topic]').forEach(b => b.classList.remove('is-active-ocean'));
        btn.classList.add('is-active-ocean');
        renderMateri();
      });
    });

    document.querySelectorAll('[data-landing-artcat]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedArtCat = btn.dataset.landingArtcat;
        document.querySelectorAll('[data-landing-artcat]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        renderLandingArtikel();
      });
    });

    const heroForm = document.getElementById('hero-search-form');
    const heroInput = document.getElementById('hero-search-input');
    if (heroForm && heroInput) {
      heroForm.addEventListener('submit', (e) => {
        e.preventDefault();
        searchQuery = heroInput.value.trim().toLowerCase();
        renderMateri();
        document.getElementById('materi').scrollIntoView({ behavior: 'smooth' });
        if (searchQuery) window.ICC_STATE.showToast(`Menampilkan hasil untuk "${heroInput.value.trim()}"`);
      });
    }

    document.querySelectorAll('[data-quick-topic]').forEach(chip => {
      chip.addEventListener('click', () => {
        const q = chip.dataset.quickTopic;
        if (heroInput) heroInput.value = q;
        searchQuery = q.toLowerCase();
        renderMateri();
        document.getElementById('materi').scrollIntoView({ behavior: 'smooth' });
      });
    });

    renderMateri();
    renderForum();
    renderLandingArtikel();
    window.addEventListener('icc:statechange', renderMateri);
  }

  /* ===================== AUTH PAGES ===================== */
  function initAuthPages() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const roleSelect = document.getElementById('login-role-demo');
        const chosenRole = roleSelect ? roleSelect.value : 'umkm';
        window.ICC_STATE.setRoleId(chosenRole);
        window.ICC_STATE.showToast(`Berhasil masuk sebagai ${window.ICC_DATA.roles[chosenRole].label}`);
        setTimeout(() => {
          window.location.href = 'profil.html';
        }, 650);
      });
    }

    const aktivasiForm = document.getElementById('aktivasi-form');
    const newPw = document.getElementById('aktivasi-pw');
    const confirmPw = document.getElementById('aktivasi-pw-confirm');
    if (newPw) {
      newPw.addEventListener('input', () => {
        const val = newPw.value;
        const bars = document.querySelectorAll('.strength-meter__bar');
        const label = document.getElementById('pw-strength-label');
        let score = 0;
        if (val.length >= 6) score++;
        if (val.length >= 8 && /[0-9]/.test(val)) score++;
        if (val.length >= 10 && /[A-Z]/.test(val)) score++;
        const colors = ['#EF4444', '#F59E0B', '#0FB5A4'];
        const labels = ['Lemah', 'Sedang', 'Kuat'];
        bars.forEach((b, i) => {
          b.style.backgroundColor = i < score ? colors[score - 1] : 'var(--color-border)';
        });
        if (label) label.textContent = score ? labels[score - 1] : 'Min 8 chr';
      });
    }
    if (aktivasiForm) {
      aktivasiForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (newPw.value.length < 8) {
          window.ICC_STATE.showToast('Password minimal 8 karakter.');
          return;
        }
        if (newPw.value !== confirmPw.value) {
          window.ICC_STATE.showToast('Konfirmasi password belum cocok.');
          return;
        }
        window.ICC_STATE.setRoleId('umkm');
        window.ICC_STATE.showToast('Akun berhasil diaktifkan! Mengarahkan ke Profil...');
        setTimeout(() => {
          window.location.href = 'profil.html';
        }, 700);
      });
    }

    const resetForm = document.getElementById('reset-form');
    const resetSuccess = document.getElementById('reset-success');
    if (resetForm && resetSuccess) {
      resetForm.addEventListener('submit', (e) => {
        e.preventDefault();
        resetSuccess.classList.remove('is-hidden');
        window.ICC_STATE.showToast('Tautan reset password dikirim via Email SMTP');
      });
    }
  }

  /* ===================== ARTIKEL LIST ===================== */
  function initArtikelListPage() {
    const grid = document.getElementById('artikel-list-grid');
    if (!grid) return;

    let activeCat = 'Semua';
    let query = '';

    function render() {
      const items = window.ICC_DATA.artikel.filter(a => {
        if (a.featured && activeCat === 'Semua' && !query) return false;
        const matchCat = activeCat === 'Semua' || a.category === activeCat;
        const matchQ = !query || a.title.toLowerCase().includes(query) || a.excerpt.toLowerCase().includes(query);
        return matchCat && matchQ;
      });

      const featuredBox = document.getElementById('featured-article-box');
      if (featuredBox) {
        featuredBox.classList.toggle('is-hidden', activeCat !== 'Semua' || Boolean(query));
      }

      if (!items.length) {
        grid.innerHTML = `<div class="card" style="grid-column:1/-1;padding:32px;text-align:center;color:var(--color-text-muted);">Tidak ada artikel yang cocok dengan pencarian Anda.</div>`;
        return;
      }

      grid.innerHTML = items.map(a => `
        <article class="card card--hover article-card">
          <div class="article-cover-thumb">
            <span class="pill-badge pill-badge--blue" style="background:#fff;">${a.category}</span>
            <span class="pill-badge pill-badge--muted" style="background:rgba(255,255,255,0.85);">${a.readTime}</span>
          </div>
          <span class="text-muted" style="font-size:0.76rem;">${a.date}</span>
          <h3 class="article-card__title">${a.title}</h3>
          <p class="article-card__excerpt">${a.excerpt}</p>
          <a href="artikel-detail.html?slug=${a.slug}" class="article-card__more">Baca Selengkapnya →</a>
        </article>
      `).join('');
    }

    document.querySelectorAll('[data-art-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.artCat;
        document.querySelectorAll('[data-art-cat]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        render();
      });
    });

    const searchForm = document.getElementById('artikel-search-form');
    const searchInput = document.getElementById('artikel-search-input');
    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        query = searchInput.value.trim().toLowerCase();
        render();
      });
      searchInput.addEventListener('input', () => {
        query = searchInput.value.trim().toLowerCase();
        render();
      });
    }

    render();
  }

  /* ===================== ARTIKEL DETAIL ===================== */
  function initArtikelDetailPage() {
    const titleEl = document.getElementById('detail-title');
    if (!titleEl) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const article = window.ICC_DATA.artikel.find(a => a.slug === slug) || window.ICC_DATA.artikel[1];

    document.getElementById('detail-category').textContent = article.category;
    document.getElementById('detail-breadcrumb-cat').textContent = article.category;
    titleEl.textContent = article.title;
    document.getElementById('detail-meta').textContent = `Ditulis oleh ${article.author} • ${article.date} • ${article.readTime}`;

    const relatedMount = document.getElementById('detail-related-list');
    if (relatedMount) {
      const related = window.ICC_DATA.artikel.filter(a => a.id !== article.id).slice(0, 3);
      relatedMount.innerHTML = related.map(r => `
        <a href="artikel-detail.html?slug=${r.slug}" class="card card--hover related-card" style="color:inherit;">
          <span class="pill-badge pill-badge--blue" style="align-self:flex-start;">${r.category}</span>
          <h4>${r.title}</h4>
          <span style="font-size:0.78rem;font-weight:600;color:var(--color-ocean);">Baca Artikel →</span>
        </a>
      `).join('');
    }

    const copyBtn = document.getElementById('detail-copy-link');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
        window.ICC_STATE.showToast('Tautan artikel berhasil disalin');
      });
    }
  }

  /* ===================== PROFIL PAGE (5 ROLES + 12 SUB-PAGES) ===================== */
  function initProfilPage() {
    const summaryName = document.getElementById('prof-summary-name');
    if (!summaryName) return;

    const sidebarEl = document.getElementById('prof-desktop-sidebar');
    const respTabsEl = document.getElementById('prof-resp-tabs');
    const subpageEl = document.getElementById('prof-subpage-panel');
    const notifListEl = document.getElementById('prof-notif-list');
    const quickCtaBtn = document.getElementById('prof-quick-cta');
    const modalAddAcc = document.getElementById('modal-add-account');

    const params = new URLSearchParams(window.location.search);
    let activeTab = params.get('tab') || 'dasar';
    let adminRoleFilter = 'Semua';
    let adminSearch = '';
    const accounts = window.ICC_DATA.accounts.slice();

    function getActiveRole() {
      const r = window.ICC_STATE.getRole();
      return r.loggedIn ? r : window.ICC_DATA.roles.umkm;
    }

    function openAddAccountModal() {
      if (modalAddAcc) modalAddAcc.classList.add('is-open');
    }
    function closeAddAccountModal() {
      if (modalAddAcc) modalAddAcc.classList.remove('is-open');
    }

    function setTab(tabId) {
      activeTab = tabId;
      document.querySelectorAll('[data-close-modal]').forEach(b => {
      b.addEventListener('click', () => {
        const m = document.getElementById(b.dataset.closeModal);
        if (m) m.classList.remove('is-open');
      });
    });
    ['form-create-class', 'form-add-material'].forEach(fid => {
      const f = document.getElementById(fid);
      if (f) {
        f.addEventListener('submit', (e) => {
          e.preventDefault();
          f.closest('.modal-backdrop').classList.remove('is-open');
          f.reset();
          window.ICC_STATE.showToast(fid === 'form-create-class' ? 'Kelas baru berhasil dibuat!' : 'Materi / Kuis berhasil dialokasikan ke kelas!');
        });
      }
    });

    renderAll();
    }

    function renderSubPage(role) {
      if (!subpageEl) return;
      const isDefault = ['dasar', 'keamanan', 'notifikasi'].includes(activeTab);
      document.querySelectorAll('[data-prof-panel]').forEach(p => {
        const key = p.dataset.profPanel;
        if (isDefault) p.classList.toggle('is-hidden', key !== activeTab);
        else p.classList.toggle('is-hidden', key !== 'subpage');
      });
      if (isDefault) return;

      const roleBadgeHtml = (rk) => {
        const r = window.ICC_DATA.roles[rk] || window.ICC_DATA.roles.umkm;
        return `<span class="role-badge ${r.badgeClass}">${r.shortLabel}</span>`;
      };

      if (activeTab === 'umkm-kelas') {
        subpageEl.innerHTML = `
          <h2 style="font-size:1.12rem;margin-bottom:4px;">Kelas &amp; Progres Belajar Saya</h2>
          <p class="text-secondary" style="font-size:0.84rem;margin-bottom:16px;">Pantau progres materi PDF/Video serta riwayat skor kuis otomatis Anda.</p>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="card" style="padding:16px;background:var(--color-bg);display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <div><strong>Fundamental Keamanan Digital UMKM — Batch 1</strong><div class="text-muted" style="font-size:0.78rem;">Mentor: Dr. Rina Wijaya • Cyber Guardian: Raka</div></div>
                <span class="pill-badge pill-badge--blue">● Sedang Diikuti</span>
              </div>
              <div style="display:flex;align-items:center;gap:12px;"><div class="prog-track"><div class="prog-fill" style="width:75%;"></div></div><strong style="font-size:0.82rem;">75%</strong></div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <span class="pill-badge pill-badge--teal">Skor Kuis Modul 1: 90/100</span>
                <a href="index.html#kelas" class="btn btn--ocean btn--sm">Lanjutkan Materi →</a>
              </div>
            </div>
            <div class="card" style="padding:16px;background:var(--color-bg);display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <div><strong>Anti-Phishing &amp; Keamanan Transaksi QRIS</strong><div class="text-muted" style="font-size:0.78rem;">Mentor: Dr. Rina Wijaya</div></div>
                <span class="pill-badge pill-badge--teal">● Selesai</span>
              </div>
              <div style="display:flex;align-items:center;gap:12px;"><div class="prog-track"><div class="prog-fill prog-fill--teal" style="width:100%;"></div></div><strong style="font-size:0.82rem;">100%</strong></div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <span class="pill-badge pill-badge--teal">Skor Akhir: 95/100</span>
                <a href="index.html#kelas" class="btn btn--outline btn--sm">Lihat Ringkasan</a>
              </div>
            </div>
          </div>`;
      } else if (activeTab === 'umkm-forum') {
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div><h2 style="font-size:1.12rem;">Pertanyaan Forum Saya</h2><p class="text-secondary" style="font-size:0.84rem;">Riwayat topik konsultasi yang pernah Anda ajukan ke Mentor &amp; Cyber Guardian.</p></div>
            <a href="forum.html" class="btn btn--ocean btn--sm">+ Buat Pertanyaan</a>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${window.ICC_DATA.forumThreads.filter(t => t.authorRole === 'umkm').slice(0, 2).map(t => `
              <a href="forum-detail.html?id=${t.id}" class="card card--hover" style="padding:14px 16px;background:var(--color-bg);color:inherit;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                <div><strong style="font-size:0.9rem;color:var(--color-navy);">${t.title}</strong><div class="text-muted" style="font-size:0.76rem;">${t.category} • ${t.time}</div></div>
                <span class="pill-badge pill-badge--teal">${t.statusLabel}</span>
              </a>`).join('')}
          </div>`;
      } else if (activeTab === 'admin-akun') {
        const filtered = accounts.filter(a => {
          const matchR = adminRoleFilter === 'Semua' || a.role === adminRoleFilter;
          const matchQ = !adminSearch || a.name.toLowerCase().includes(adminSearch) || a.email.toLowerCase().includes(adminSearch) || a.unit.toLowerCase().includes(adminSearch);
          return matchR && matchQ;
        });
        const activeCount = accounts.filter(a => a.status === 'Aktif').length;
        const waitCount = accounts.filter(a => a.status !== 'Aktif').length;
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div><h2 style="font-size:1.12rem;">Manajemen Akun Pengguna</h2><p class="text-secondary" style="font-size:0.83rem;">Seluruh akun 5 Role dibuat &amp; dikelola Admin. Tautan aktivasi dikirim otomatis via Email SMTP.</p></div>
            <button type="button" class="btn btn--ocean btn--sm" id="btn-inline-add-acc">+ Tambah Akun Baru</button>
          </div>
          <div class="mini-stats-4" style="margin-bottom:14px;">
            <div class="mini-stat"><div class="mini-stat__val" style="color:var(--color-navy);">${accounts.length}</div><div class="mini-stat__lbl">Total Akun (Demo)</div></div>
            <div class="mini-stat"><div class="mini-stat__val" style="color:var(--color-teal-text);">${activeCount}</div><div class="mini-stat__lbl">Akun Aktif</div></div>
            <div class="mini-stat"><div class="mini-stat__val" style="color:var(--color-amber-text);">${waitCount}</div><div class="mini-stat__lbl">Menunggu Aktivasi</div></div>
            <div class="mini-stat"><div class="mini-stat__val" style="color:var(--color-ocean);">2</div><div class="mini-stat__lbl">Mentor &amp; Guardian</div></div>
          </div>
          <input type="search" id="admin-acc-search" class="form-input" value="${adminSearch}" placeholder="Cari nama, email, atau usaha pengguna..." style="margin-bottom:12px;">
          <div class="forum-cat-grid" style="margin-bottom:14px;">
            ${[['Semua','Semua'],['umkm','UMKM'],['mentor','Mentor'],['guardian','Cyber Guardian'],['creator','Content Creator'],['admin','Admin']].map(([val, lbl]) => `
              <button type="button" class="chip-btn ${adminRoleFilter === val ? 'is-active' : ''}" data-admin-rf="${val}">${lbl}</button>
            `).join('')}
          </div>
          <div class="account-table-head"><span>PENGGUNA</span><span>ROLE</span><span>STATUS</span><span style="text-align:right;">AKSI</span></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
            ${filtered.map(a => `
              <div class="account-row">
                <div style="display:flex;align-items:center;gap:10px;">
                  <span class="user-chip__avatar" style="background:var(--color-cobalt);">${a.initials}</span>
                  <div><div style="font-weight:700;font-size:0.86rem;color:var(--color-navy);">${a.name}</div><div class="text-muted" style="font-size:0.75rem;">${a.email} • ${a.unit}</div></div>
                </div>
                <div>${roleBadgeHtml(a.role)}</div>
                <div><span class="pill-badge ${a.status === 'Aktif' ? 'pill-badge--teal' : 'pill-badge--amber'}">● ${a.status}</span></div>
                <div style="text-align:right;font-size:0.78rem;font-weight:600;color:var(--color-ocean);">
                  <button type="button" class="link-btn" data-acc-toast="Reset password dikirim ke ${a.email}">${a.status === 'Aktif' ? 'Reset PW' : 'Kirim Ulang'}</button>
                </div>
              </div>`).join('')}
          </div>`;

        const addBtn = document.getElementById('btn-inline-add-acc');
        if (addBtn) addBtn.addEventListener('click', openAddAccountModal);
        const searchEl = document.getElementById('admin-acc-search');
        if (searchEl) searchEl.addEventListener('input', () => { adminSearch = searchEl.value.trim().toLowerCase(); renderSubPage(role); });
        subpageEl.querySelectorAll('[data-admin-rf]').forEach(b => b.addEventListener('click', () => { adminRoleFilter = b.dataset.adminRf; renderSubPage(role); }));
        subpageEl.querySelectorAll('[data-acc-toast]').forEach(b => b.addEventListener('click', () => window.ICC_STATE.showToast(b.dataset.accToast)));
      } else if (activeTab === 'admin-kelas') {
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div><h2 style="font-size:1.12rem;">Kelola Kelas &amp; Penugasan Program</h2><p class="text-secondary" style="font-size:0.83rem;">Buat kelas, tugaskan Mentor &amp; Cyber Guardian, serta kelola enrollment UMKM.</p></div>
            <button type="button" class="btn btn--ocean btn--sm" data-open-modal="modal-create-class">+ Buat Kelas Baru</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div><strong>Fundamental Keamanan Digital UMKM — Batch 1</strong><div class="text-muted" style="font-size:0.78rem;">Mentor: Dr. Rina Wijaya • Guardian: Raka &amp; Dinda</div></div>
              <div style="display:flex;gap:8px;align-items:center;"><span class="pill-badge pill-badge--blue">48 UMKM</span><span class="pill-badge pill-badge--teal">● Aktif</span></div>
            </div>
            <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div><strong>Anti-Phishing &amp; Keamanan Transaksi QRIS</strong><div class="text-muted" style="font-size:0.78rem;">Mentor: Dr. Rina Wijaya • Guardian: Raka</div></div>
              <div style="display:flex;gap:8px;align-items:center;"><span class="pill-badge pill-badge--blue">35 UMKM</span><span class="pill-badge pill-badge--teal">● Aktif</span></div>
            </div>
          </div>`;
      } else if (activeTab === 'admin-moderasi') {
        subpageEl.innerHTML = `
          <h2 style="font-size:1.12rem;margin-bottom:4px;">Moderasi Forum Diskusi</h2>
          <p class="text-secondary" style="font-size:0.83rem;margin-bottom:16px;">Sematkan pengumuman penting, kunci thread selesai, atau hapus konten sensitif/spam.</p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${window.ICC_DATA.forumThreads.slice(0, 3).map(t => `
              <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;flex-direction:column;gap:10px;">
                <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <div><strong>${t.title}</strong><div class="text-muted" style="font-size:0.76rem;">${t.authorName} • ${t.category}</div></div>
                  <span class="pill-badge ${t.sticky ? 'pill-badge--blue' : 'pill-badge--amber'}">${t.sticky ? 'Disematkan' : 'Aktif'}</span>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn btn--outline btn--sm" data-sub-toast="Thread disematkan di atas Forum">Sematkan</button>
                  <button type="button" class="btn btn--outline btn--sm" data-sub-toast="Diskusi dikunci oleh Admin">Kunci Diskusi</button>
                  <button type="button" class="btn btn--danger-soft btn--sm" data-sub-toast="Konten dihapus oleh Admin (Moderasi)">Hapus</button>
                </div>
              </div>`).join('')}
          </div>`;
      } else if (activeTab === 'admin-artikel' || activeTab === 'creator-artikel') {
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div><h2 style="font-size:1.12rem;">Kelola Artikel &amp; Publikasi</h2><p class="text-secondary" style="font-size:0.83rem;">18 Artikel Terbit • 3 Draft • 2 Terjadwal</p></div>
            <button type="button" class="btn btn--ocean btn--sm" id="btn-go-editor">+ Tulis Artikel Baru</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${window.ICC_DATA.artikel.slice(0, 4).map((a, idx) => `
              <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                <div><strong style="font-size:0.88rem;color:var(--color-navy);">${a.title}</strong><div class="text-muted" style="font-size:0.76rem;">${a.category} • ${a.date}</div></div>
                <div style="display:flex;gap:10px;align-items:center;">
                  <span class="pill-badge ${idx === 1 ? 'pill-badge--amber' : 'pill-badge--teal'}">● ${idx === 1 ? 'Draft' : 'Terbit'}</span>
                  <a href="artikel-detail.html?slug=${a.slug}" style="font-size:0.8rem;font-weight:600;">Lihat →</a>
                </div>
              </div>`).join('')}
          </div>`;
        const goEd = document.getElementById('btn-go-editor');
        if (goEd) goEd.addEventListener('click', () => setTab('creator-draft'));
      } else if (activeTab === 'mentor-kelas' || activeTab === 'guardian-kelas') {
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div><h2 style="font-size:1.12rem;">${activeTab === 'mentor-kelas' ? 'Kelas &amp; Materi Ampuan' : 'Kelas Dampingan Cyber Guardian'}</h2><p class="text-secondary" style="font-size:0.83rem;">Kelola PDF, video pembelajaran, kuis otomatis, dan pendampingan peserta UMKM.</p></div>
            <button type="button" class="btn btn--ocean btn--sm" data-open-modal="modal-add-material">+ Tambah Materi / Kuis</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div><strong>Fundamental Keamanan Digital UMKM — Batch 1</strong><div class="text-muted" style="font-size:0.78rem;">6 PDF • 4 Video • 2 Kuis Otomatis • 48 Peserta UMKM</div></div>
              <button type="button" class="btn btn--soft btn--sm" data-sub-toast="Membuka manajemen materi kelas">Kelola Materi</button>
            </div>
            <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div><strong>Anti-Phishing &amp; Keamanan Transaksi QRIS</strong><div class="text-muted" style="font-size:0.78rem;">4 PDF • 3 Video • 1 Kuis Otomatis • 35 Peserta UMKM</div></div>
              <button type="button" class="btn btn--soft btn--sm" data-sub-toast="Membuka manajemen materi kelas">Kelola Materi</button>
            </div>
          </div>`;
      } else if (activeTab === 'mentor-progres') {
        subpageEl.innerHTML = `
          <h2 style="font-size:1.12rem;margin-bottom:4px;">Pemantauan Progres &amp; Skor Kuis Peserta</h2>
          <p class="text-secondary" style="font-size:0.83rem;margin-bottom:16px;">Log aktivitas belajar dan skor otomatis kuis peserta UMKM pada kelas ampuan Anda.</p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${[['BS','Budi Santoso','Toko Batik Nusantara','75%','90/100','Berjalan'],['SR','Siti Rahmawati','Kedai Kopi Lestari','100%','95/100','Selesai'],['AK','Andi Kurniawan','Bengkel Maju Jaya','40%','70/100','Perlu Pendampingan']].map(([ini,nm,biz,p,sc,st]) => `
              <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:10px;"><span class="user-chip__avatar">${ini}</span><div><strong>${nm}</strong><div class="text-muted" style="font-size:0.76rem;">${biz}</div></div></div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;"><span class="pill-badge pill-badge--blue">Modul ${p}</span><span class="pill-badge pill-badge--teal">Kuis ${sc}</span><span class="pill-badge ${st.includes('Perlu') ? 'pill-badge--amber' : 'pill-badge--teal'}">${st}</span></div>
              </div>`).join('')}
          </div>`;
      } else if (activeTab === 'guardian-forum') {
        const waiting = window.ICC_DATA.forumThreads.filter(t => t.status === 'waiting');
        subpageEl.innerHTML = `
          <h2 style="font-size:1.12rem;margin-bottom:4px;">Antrean Pertanyaan Forum UMKM (${waiting.length} Belum Dijawab)</h2>
          <p class="text-secondary" style="font-size:0.83rem;margin-bottom:16px;">Bantu UMKM mendapatkan jawaban terverifikasi dengan badge Cyber Guardian ITB.</p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${waiting.map(t => `
              <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                <div><span class="pill-badge pill-badge--amber" style="margin-bottom:6px;">● Menunggu Jawaban</span><div style="font-weight:700;font-size:0.9rem;color:var(--color-navy);">${t.title}</div><div class="text-muted" style="font-size:0.76rem;">${t.authorName} • ${t.category} • ${t.time}</div></div>
                <a href="forum-detail.html?id=${t.id}" class="btn btn--ocean btn--sm">Jawab Sekarang →</a>
              </div>`).join('')}
          </div>`;
      } else if (activeTab === 'creator-draft') {
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
            <h2 style="font-size:1.12rem;">Mode Input / Editor Artikel Publik</h2>
            <span class="pill-badge pill-badge--amber">Draft Tersimpan</span>
          </div>
          <form id="form-creator-editor" style="display:flex;flex-direction:column;gap:14px;">
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label">Judul Artikel</label><input type="text" class="form-input" value="Panduan Cek Keaslian Bukti Transfer QRIS untuk Kasir UMKM" required></div>
              <div class="form-group"><label class="form-label">Kategori Artikel</label><select class="form-input"><option>Tips Keamanan</option><option>Berita Program</option><option>Pengumuman</option></select></div>
            </div>
            <div class="form-group">
              <label class="form-label">Konten Artikel</label>
              <div class="reply-toolbar" style="margin-bottom:6px;">
                <button type="button" class="toolbar-btn">H2</button><button type="button" class="toolbar-btn">B</button><button type="button" class="toolbar-btn">I</button><button type="button" class="toolbar-btn">• List</button><button type="button" class="toolbar-btn">Callout Tips</button>
              </div>
              <textarea class="form-input" rows="5" placeholder="Tulis isi artikel edukasi keamanan siber yang mudah dipahami pelaku UMKM..."></textarea>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn btn--outline" data-sub-toast="Draft artikel tersimpan">Simpan Draft</button>
              <button type="submit" class="btn btn--ocean">Publikasikan Artikel</button>
            </div>
          </form>`;
        const edForm = document.getElementById('form-creator-editor');
        if (edForm) edForm.addEventListener('submit', (e) => { e.preventDefault(); window.ICC_STATE.showToast('Artikel berhasil dipublikasikan ke Portal Publik!'); });
      }

      subpageEl.querySelectorAll('[data-sub-toast]').forEach(b => {
        b.addEventListener('click', () => window.ICC_STATE.showToast(b.dataset.subToast));
      });
      subpageEl.querySelectorAll('[data-open-modal]').forEach(b => {
        b.addEventListener('click', () => {
          const m = document.getElementById(b.dataset.openModal);
          if (m) m.classList.add('is-open');
        });
      });
    }

    function renderAll() {
      const role = getActiveRole();
      const u = role.user;
      const validTabs = ['dasar', 'keamanan', 'notifikasi', ...role.subTabs.map(t => t.id)];
      if (!validTabs.includes(activeTab)) activeTab = 'dasar';

      document.getElementById('prof-avatar').textContent = u.initials;
      summaryName.textContent = u.name;
      const badgeEl = document.getElementById('prof-role-badge');
      badgeEl.className = `role-badge ${role.badgeClass}`;
      badgeEl.textContent = role.label;
      document.getElementById('prof-summary-email').textContent = u.email;
      document.getElementById('prof-summary-business').textContent = u.business;

      if (quickCtaBtn) {
        quickCtaBtn.textContent = role.ctaLabel;
        quickCtaBtn.className = `btn ${role.ctaVariant} btn--sm`;
        quickCtaBtn.onclick = () => {
          if (role.id === 'admin') openAddAccountModal();
          else setTab(role.primarySubTab);
        };
      }

      // Sync Profil Dasar fields & labels
      document.getElementById('prof-basic-heading').textContent = `Informasi Profil Dasar (${role.shortLabel})`;
      document.getElementById('label-usaha').textContent = role.fieldLabels.business;
      document.getElementById('label-kategori').textContent = role.fieldLabels.category;
      document.getElementById('input-nama').value = u.name;
      document.getElementById('input-email').value = u.email;
      document.getElementById('input-usaha').value = u.business;
      document.getElementById('input-wa').value = u.phone;
      document.getElementById('input-kategori').value = u.category;

      // Sync Preferensi Notifikasi per Role
      if (notifListEl) {
        notifListEl.innerHTML = role.notifPrefs.map(p => `
          <div class="pref-row">
            <div>
              <div style="font-weight:700;font-size:0.9rem;color:var(--color-navy);">${p.title}</div>
              <div class="text-secondary" style="font-size:0.82rem;">${p.desc}</div>
            </div>
            <label class="switch">
              <input type="checkbox" ${p.checked ? 'checked' : ''} data-pref-toggle>
              <span class="switch__slider"></span>
            </label>
          </div>`).join('');
        notifListEl.querySelectorAll('[data-pref-toggle]').forEach(t => {
          t.addEventListener('change', () => window.ICC_STATE.showToast('Preferensi notifikasi diperbarui'));
        });
      }

      // Render Desktop Modular Sidebar
      if (sidebarEl) {
        sidebarEl.innerHTML = `
          <div class="profile-sidebar-label">PENGATURAN UMUM</div>
          <button type="button" class="profile-tab-btn ${activeTab === 'dasar' ? 'is-active' : ''}" data-ptab="dasar">Profil Dasar</button>
          <button type="button" class="profile-tab-btn ${activeTab === 'keamanan' ? 'is-active' : ''}" data-ptab="keamanan">Keamanan Akun</button>
          <button type="button" class="profile-tab-btn ${activeTab === 'notifikasi' ? 'is-active' : ''}" data-ptab="notifikasi">Preferensi Notifikasi</button>
          <div class="profile-sidebar-div"></div>
          <div class="profile-sidebar-label">${role.menuHeading}</div>
          ${role.subTabs.map(st => `<button type="button" class="profile-tab-btn ${activeTab === st.id ? 'is-active' : ''}" data-ptab="${st.id}">${st.label}</button>`).join('')}
          <div class="profile-sidebar-div"></div>
          <button type="button" class="profile-tab-btn profile-tab-btn--danger" data-prof-logout>↪ Keluar dari Akun</button>
        `;
      }

      // Render Tablet & Mobile Modular Tabs (100% parity + clean bottom divider Logout)
      if (respTabsEl) {
        respTabsEl.innerHTML = `
          <div class="segmented-3">
            <button type="button" class="segmented-btn ${activeTab === 'dasar' ? 'is-active' : ''}" data-ptab="dasar">Profil Dasar</button>
            <button type="button" class="segmented-btn ${activeTab === 'keamanan' ? 'is-active' : ''}" data-ptab="keamanan">Keamanan</button>
            <button type="button" class="segmented-btn ${activeTab === 'notifikasi' ? 'is-active' : ''}" data-ptab="notifikasi">Notifikasi</button>
          </div>
          <div class="profile-sidebar-label" style="padding:0;">${role.menuHeading}</div>
          <div class="resp-role-grid">
            ${role.subTabs.map(st => `<button type="button" class="resp-role-btn ${activeTab === st.id ? 'is-active' : ''}" data-ptab="${st.id}">${st.label}</button>`).join('')}
          </div>
          <div class="profile-sidebar-div" style="margin:2px 0;"></div>
          <button type="button" class="btn btn--danger-soft btn--sm btn--full" data-prof-logout>↪ Keluar dari Akun</button>
        `;
      }

      document.querySelectorAll('[data-ptab]').forEach(btn => {
        btn.addEventListener('click', () => setTab(btn.dataset.ptab));
      });
      document.querySelectorAll('[data-prof-logout]').forEach(btn => {
        btn.addEventListener('click', () => {
          window.ICC_STATE.setRoleId('guest');
          window.ICC_STATE.showToast('Berhasil keluar — beralih ke mode Guest (Umum)');
          setTimeout(() => { window.location.href = 'login.html'; }, 600);
        });
      });

      renderSubPage(role);
    }

    const formBasic = document.getElementById('form-profil-dasar');
    if (formBasic) {
      formBasic.addEventListener('submit', (e) => {
        e.preventDefault();
        summaryName.textContent = document.getElementById('input-nama').value.trim() || summaryName.textContent;
        document.getElementById('prof-summary-business').textContent = document.getElementById('input-usaha').value.trim();
        window.ICC_STATE.showToast('Perubahan profil dasar berhasil disimpan');
      });
    }

    const formPw = document.getElementById('form-profil-password');
    if (formPw) {
      formPw.addEventListener('submit', (e) => {
        e.preventDefault();
        window.ICC_STATE.showToast('Password akun berhasil diperbarui');
        formPw.reset();
      });
    }

    const closeBtn = document.getElementById('close-add-account');
    const cancelBtn = document.getElementById('cancel-add-account');
    if (closeBtn) closeBtn.addEventListener('click', closeAddAccountModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeAddAccountModal);
    if (modalAddAcc) modalAddAcc.addEventListener('click', (e) => { if (e.target === modalAddAcc) closeAddAccountModal(); });

    const formAddAcc = document.getElementById('form-add-account');
    if (formAddAcc) {
      formAddAcc.addEventListener('submit', (e) => {
        e.preventDefault();
        const nm = document.getElementById('add-acc-name').value.trim();
        const em = document.getElementById('add-acc-email').value.trim();
        const rl = document.getElementById('add-acc-role').value;
        const un = document.getElementById('add-acc-unit').value.trim();
        const initials = nm.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'US';
        accounts.unshift({ id: 'u' + Date.now(), initials, name: nm, email: em, unit: un, role: rl, status: 'Menunggu Aktivasi' });
        closeAddAccountModal();
        formAddAcc.reset();
        activeTab = 'admin-akun';
        document.querySelectorAll('[data-close-modal]').forEach(b => {
      b.addEventListener('click', () => {
        const m = document.getElementById(b.dataset.closeModal);
        if (m) m.classList.remove('is-open');
      });
    });
    ['form-create-class', 'form-add-material'].forEach(fid => {
      const f = document.getElementById(fid);
      if (f) {
        f.addEventListener('submit', (e) => {
          e.preventDefault();
          f.closest('.modal-backdrop').classList.remove('is-open');
          f.reset();
          window.ICC_STATE.showToast(fid === 'form-create-class' ? 'Kelas baru berhasil dibuat!' : 'Materi / Kuis berhasil dialokasikan ke kelas!');
        });
      }
    });

    renderAll();
        window.ICC_STATE.showToast(`Akun ${nm} berhasil dibuat & tautan aktivasi dikirim via SMTP`);
      });
    }

    document.querySelectorAll('[data-close-modal]').forEach(b => {
      b.addEventListener('click', () => {
        const m = document.getElementById(b.dataset.closeModal);
        if (m) m.classList.remove('is-open');
      });
    });
    ['form-create-class', 'form-add-material'].forEach(fid => {
      const f = document.getElementById(fid);
      if (f) {
        f.addEventListener('submit', (e) => {
          e.preventDefault();
          f.closest('.modal-backdrop').classList.remove('is-open');
          f.reset();
          window.ICC_STATE.showToast(fid === 'form-create-class' ? 'Kelas baru berhasil dibuat!' : 'Materi / Kuis berhasil dialokasikan ke kelas!');
        });
      }
    });

    renderAll();
    window.addEventListener('icc:statechange', renderAll);
  }

  /* ===================== FORUM LIST PAGE ===================== */
  function initForumListPage() {
    const listEl = document.getElementById('forum-thread-list');
    if (!listEl) return;

    let activeCat = 'Semua';
    let activeSort = 'terbaru';
    let query = '';
    const threads = window.ICC_DATA.forumThreads.slice();
    const modal = document.getElementById('modal-create-thread');
    const openBtn = document.getElementById('btn-open-create-thread');

    function prefixClass(p) {
      return `prefix-chip prefix-chip--${p.toLowerCase()}`;
    }

    function render() {
      const role = window.ICC_STATE.getRole();
      const guestGate = document.getElementById('forum-guest-gate');
      if (guestGate) guestGate.classList.toggle('is-hidden', role.loggedIn);
      if (openBtn) openBtn.textContent = role.loggedIn ? '+ Buat Thread Baru' : 'Masuk untuk Bertanya';

      let items = threads.filter(t => {
        const matchCat = activeCat === 'Semua' || t.category === activeCat;
        const matchQ = !query || t.title.toLowerCase().includes(query) || t.excerpt.toLowerCase().includes(query);
        const matchSort = activeSort !== 'belum' || t.status === 'waiting';
        return matchCat && matchQ && matchSort;
      });

      if (activeSort === 'terpopuler') {
        items = items.slice().sort((a, b) => (b.sticky ? 1 : 0) - (a.sticky ? 1 : 0) || b.votes - a.votes);
      } else {
        items = items.slice().sort((a, b) => (b.sticky ? 1 : 0) - (a.sticky ? 1 : 0));
      }

      const countAll = document.getElementById('forum-count-all');
      const countWait = document.getElementById('forum-count-wait');
      if (countAll) countAll.textContent = String(threads.length);
      if (countWait) countWait.textContent = String(threads.filter(t => t.status === 'waiting').length);

      if (!items.length) {
        listEl.innerHTML = `<div class="card" style="padding:32px;text-align:center;color:var(--color-text-muted);">Belum ada diskusi yang cocok dengan filter ini.</div>`;
        return;
      }

      listEl.innerHTML = items.map(t => {
        const r = window.ICC_DATA.roles[t.authorRole] || window.ICC_DATA.roles.umkm;
        const stClass = t.status === 'waiting' ? 'pill-badge--amber' : (t.status === 'guardian' || t.status === 'mentor' ? 'pill-badge--teal' : 'pill-badge--muted');
        return `
          <a href="forum-detail.html?id=${t.id}" class="card card--hover thread-card ${t.sticky ? 'thread-card--sticky' : ''}">
            <div class="thread-card__tags">
              <span class="${prefixClass(t.prefix)}">[${t.prefix}]</span>
              <span class="pill-badge pill-badge--muted">${t.category}</span>
              <span class="pill-badge ${stClass}">${t.statusLabel}</span>
              ${t.sticky ? '<span class="pill-badge pill-badge--blue">Disematkan</span>' : ''}
              ${t.hasAttachment ? '<span class="pill-badge pill-badge--blue">Lampiran Foto</span>' : ''}
            </div>
            <h2 class="thread-card__title">${t.title}</h2>
            <p class="thread-card__excerpt">${t.excerpt}</p>
            <div class="thread-card__footer">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="user-chip__avatar" style="width:26px;height:26px;font-size:0.68rem;">${t.authorInitials}</span>
                <strong style="font-size:0.8rem;color:var(--color-navy);">${t.authorName}</strong>
                <span class="role-badge ${r.badgeClass}">${r.shortLabel}</span>
                <span class="text-muted" style="font-size:0.75rem;">• ${t.time}</span>
              </div>
              <div style="display:flex;align-items:center;gap:12px;font-size:0.78rem;">
                <span class="pill-badge pill-badge--muted">↑ ${t.votes}</span>
                <strong style="color:var(--color-ocean);">${t.replies.length} Balasan</strong>
                <span class="text-muted">${t.views} Dilihat</span>
              </div>
            </div>
            ${t.lastReply ? `<div class="thread-last-reply">Aktivitas terakhir: ${t.lastReply}</div>` : ''}
          </a>`;
      }).join('');
    }

    document.querySelectorAll('[data-forum-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.forumCat;
        document.querySelectorAll('[data-forum-cat]').forEach(b => b.classList.remove('is-active-ocean'));
        btn.classList.add('is-active-ocean');
        render();
      });
    });

    document.querySelectorAll('[data-forum-sort]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSort = btn.dataset.forumSort;
        document.querySelectorAll('[data-forum-sort]').forEach(b => b.classList.remove('is-active-navy'));
        btn.classList.add('is-active-navy');
        render();
      });
    });

    document.querySelectorAll('[data-forum-quick]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSort = btn.dataset.forumQuick === 'waiting' ? 'belum' : 'terbaru';
        document.querySelectorAll('[data-forum-quick]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        render();
      });
    });

    const searchInput = document.getElementById('forum-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        query = searchInput.value.trim().toLowerCase();
        render();
      });
    }

    if (openBtn) {
      openBtn.addEventListener('click', () => {
        if (!window.ICC_STATE.getRole().loggedIn) {
          window.location.href = 'login.html';
          return;
        }
        if (modal) modal.classList.add('is-open');
      });
    }
    const closeM = () => modal && modal.classList.remove('is-open');
    const c1 = document.getElementById('close-create-thread');
    const c2 = document.getElementById('cancel-create-thread');
    if (c1) c1.addEventListener('click', closeM);
    if (c2) c2.addEventListener('click', closeM);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeM(); });

    const createForm = document.getElementById('form-create-thread');
    if (createForm) {
      createForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const role = window.ICC_STATE.getRole();
        const u = role.user || window.ICC_DATA.roles.umkm.user;
        const title = document.getElementById('new-thread-title').value.trim();
        const body = document.getElementById('new-thread-body').value.trim();
        threads.unshift({
          id: 'f' + Date.now(),
          prefix: document.getElementById('new-thread-prefix').value,
          category: document.getElementById('new-thread-cat').value,
          status: 'waiting',
          statusLabel: '● Menunggu Jawaban',
          sticky: false,
          hasAttachment: false,
          title,
          excerpt: body.slice(0, 130),
          body,
          authorInitials: u.initials,
          authorName: u.name,
          authorRole: role.id || 'umkm',
          authorSub: u.business,
          time: 'Baru saja',
          votes: 1,
          views: 1,
          lastReply: null,
          replies: []
        });
        closeM();
        createForm.reset();
        render();
        window.ICC_STATE.showToast('Thread baru berhasil dipublikasikan!');
      });
    }

    render();
    window.addEventListener('icc:statechange', render);
  }

  /* ===================== FORUM DETAIL PAGE ===================== */
  function initForumDetailPage() {
    const root = document.getElementById('forum-detail-root');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const tid = params.get('id') || 'f1';
    const thread = window.ICC_DATA.forumThreads.find(t => t.id === tid) || window.ICC_DATA.forumThreads[1];
    let activeQuote = null;
    let isLocked = false;

    function render() {
      const role = window.ICC_STATE.getRole();
      const opRole = window.ICC_DATA.roles[thread.authorRole] || window.ICC_DATA.roles.umkm;
      const verified = thread.replies.find(r => r.verified);
      const jumpLink = document.getElementById('jump-verified-link');
      if (jumpLink) jumpLink.classList.toggle('is-hidden', !verified);

      root.innerHTML = `
        <article class="card" style="padding:24px;display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="thread-card__tags">
              <span class="prefix-chip prefix-chip--${thread.prefix.toLowerCase()}">[${thread.prefix}]</span>
              <span class="pill-badge pill-badge--muted">${thread.category}</span>
              <span class="pill-badge ${thread.status === 'waiting' ? 'pill-badge--amber' : 'pill-badge--teal'}">${thread.statusLabel}</span>
              ${isLocked ? '<span class="pill-badge" style="background:var(--color-red-soft);color:var(--color-red);">Terkunci</span>' : ''}
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="pill-badge pill-badge--muted">#1</span>
              ${role.id === 'admin' ? `<button type="button" class="btn btn--danger-soft btn--sm" id="btn-mod-lock">${isLocked ? 'Buka Kunci' : 'Kunci Diskusi (Admin)'}</button>` : ''}
            </div>
          </div>
          <h1 style="font-size:clamp(1.25rem, 2.5vw, 1.55rem);line-height:1.3;">${thread.title}</h1>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="user-chip__avatar" style="width:38px;height:38px;">${thread.authorInitials}</span>
            <div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong style="color:var(--color-navy);font-size:0.9rem;">${thread.authorName}</strong>
                <span class="role-badge ${opRole.badgeClass}">${opRole.shortLabel}</span>
                <span class="pill-badge pill-badge--blue">Pembuat Topik (TS)</span>
              </div>
              <div class="text-muted" style="font-size:0.78rem;">${thread.authorSub} • Diposting ${thread.time}</div>
            </div>
          </div>
          <p style="font-size:0.92rem;line-height:1.65;color:var(--color-text-dark);white-space:pre-line;">${thread.body}</p>
          ${thread.hasAttachment ? `
            <button type="button" id="btn-open-lightbox" style="display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;background:var(--color-bg);border:1px solid var(--color-border);text-align:left;cursor:pointer;width:100%;">
              <span class="pill-badge pill-badge--blue" style="padding:10px 12px;">IMG</span>
              <div><div style="font-weight:600;font-size:0.84rem;color:var(--color-navy);">${thread.attachmentName}</div><div class="text-muted" style="font-size:0.76rem;">Lampiran Gambar • Klik untuk memperbesar</div></div>
            </button>` : ''}
          <div style="height:1px;background:var(--color-border);"></div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:10px;">
              <button type="button" class="btn btn--soft btn--sm" id="btn-vote-op">↑ Bermanfaat (${thread.votes})</button>
              <span class="text-muted" style="font-size:0.82rem;">${thread.replies.length} Balasan • ${thread.views} Dilihat</span>
            </div>
            <button type="button" class="btn btn--outline btn--sm" id="btn-copy-thread">Salin Tautan</button>
          </div>
        </article>

        ${thread.replies.map(rep => {
          const rr = window.ICC_DATA.roles[rep.role] || window.ICC_DATA.roles.umkm;
          return `
            <article class="${rep.verified ? 'verified-answer' : 'card'}" ${rep.verified ? 'id="verified-section"' : 'style="padding:20px 24px;display:flex;flex-direction:column;gap:12px;"'}>
              ${rep.verified ? `<div style="display:flex;justify-content:space-between;align-items:center;"><span class="pill-badge" style="background:var(--color-teal);color:#fff;">${rep.verifiedLabel}</span><strong style="font-size:0.78rem;color:var(--color-teal-text);">#${rep.num}</strong></div>` : ''}
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                  <span class="user-chip__avatar" style="background:${rep.verified ? 'var(--color-ocean)' : 'var(--color-navy)'};">${rep.initials}</span>
                  <div>
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <strong style="font-size:0.88rem;color:var(--color-navy);">${rep.name}</strong>
                      <span class="role-badge ${rr.badgeClass}">${rr.shortLabel}</span>
                      ${rep.isTS ? '<span class="pill-badge pill-badge--blue">TS</span>' : ''}
                    </div>
                    <div class="text-muted" style="font-size:0.76rem;">${rep.sub} • ${rep.time}</div>
                  </div>
                </div>
                ${!rep.verified ? `<span class="text-muted" style="font-size:0.76rem;">#${rep.num}</span>` : ''}
              </div>
              ${rep.quote ? `
                <div class="quote-block">
                  <strong style="font-size:0.76rem;color:var(--color-ocean);">Mengutip ${rep.quote.author}:</strong>
                  <span class="text-secondary" style="font-size:0.8rem;">"${rep.quote.snippet}"</span>
                </div>` : ''}
              <p style="font-size:0.9rem;line-height:1.65;color:var(--color-text-dark);white-space:pre-line;">${rep.text}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn--outline btn--sm" data-vote-rep="${rep.id}">↑ Bermanfaat (${rep.votes})</button>
                <button type="button" class="btn btn--outline btn--sm" data-quote-rep="${rep.id}">❝ Kutip &amp; Balas</button>
              </div>
            </article>`;
        }).join('')}

        ${!role.loggedIn ? `
          <div class="card" style="padding:20px 24px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;background:var(--color-bg);">
            <div><strong style="color:var(--color-navy);">Masuk untuk ikut berdiskusi</strong><div class="text-secondary" style="font-size:0.84rem;">Gunakan akun ITB Cyber Clinic untuk membalas atau berkonsultasi dengan Mentor &amp; Cyber Guardian.</div></div>
            <a href="login.html" class="btn btn--navy btn--sm">Masuk ke Platform</a>
          </div>` : (isLocked ? `
          <div class="card" style="padding:16px 20px;background:var(--color-red-soft);border-color:#FECACA;color:var(--color-red);font-weight:600;font-size:0.86rem;">
            🔒 Diskusi ini telah dikunci oleh Admin/Mentor. Anda masih dapat membaca seluruh jawaban.
          </div>` : `
          <section class="card" style="padding:22px 24px;display:flex;flex-direction:column;gap:12px;">
            <h2 style="font-size:1.05rem;">Tulis Balasan Anda (${role.shortLabel})</h2>
            ${activeQuote ? `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-radius:8px;background:var(--color-blue-soft);border:1px solid var(--color-blue-border);font-size:0.8rem;color:var(--color-ocean);">
                <span>❝ Mengutip balasan ${activeQuote.author}</span>
                <button type="button" id="btn-clear-quote" style="font-weight:700;color:var(--color-ocean);">✕</button>
              </div>` : ''}
            <div class="reply-toolbar">
              <button type="button" class="toolbar-btn">B</button><button type="button" class="toolbar-btn">I</button><button type="button" class="toolbar-btn">• List</button><button type="button" class="toolbar-btn">❝ Quote</button><button type="button" class="toolbar-btn" style="background:var(--color-blue-soft);color:var(--color-ocean);border-color:var(--color-blue-border);">+ Lampirkan Gambar</button>
            </div>
            <form id="form-forum-reply" style="display:flex;flex-direction:column;gap:12px;">
              <textarea id="reply-textarea" class="form-input" rows="4" placeholder="Tulis tanggapan, pertanyaan lanjutan, atau solusi Anda di sini..." required></textarea>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                <span class="text-muted" style="font-size:0.78rem;">Pastikan tidak menyertakan kode OTP/password pada balasan.</span>
                <button type="submit" class="btn btn--ocean">Kirim Balasan</button>
              </div>
            </form>
          </section>`)}
      `;

      const voteOp = document.getElementById('btn-vote-op');
      if (voteOp) voteOp.addEventListener('click', () => { thread.votes++; render(); });
      const openLb = document.getElementById('btn-open-lightbox');
      const lbModal = document.getElementById('modal-forum-lightbox');
      if (openLb && lbModal) openLb.addEventListener('click', () => lbModal.classList.add('is-open'));
      const closeLb = document.getElementById('close-forum-lightbox');
      if (closeLb && lbModal) closeLb.onclick = () => lbModal.classList.remove('is-open');
      if (lbModal) lbModal.onclick = (e) => { if (e.target === lbModal) lbModal.classList.remove('is-open'); };
      const lbRep = document.getElementById('btn-lb-report');
      if (lbRep && lbModal) lbRep.onclick = () => { lbModal.classList.remove('is-open'); window.ICC_STATE.showToast('Laporan gambar dikirim ke antrean Moderasi Admin'); };
      const copyBtn = document.getElementById('btn-copy-thread');
      if (copyBtn) copyBtn.addEventListener('click', () => window.ICC_STATE.showToast('Tautan thread berhasil disalin'));
      const lockBtn = document.getElementById('btn-mod-lock');
      if (lockBtn) lockBtn.addEventListener('click', () => { isLocked = !isLocked; render(); window.ICC_STATE.showToast(isLocked ? 'Diskusi dikunci oleh Admin' : 'Kunci diskusi dibuka'); });
      const clearQ = document.getElementById('btn-clear-quote');
      if (clearQ) clearQ.addEventListener('click', () => { activeQuote = null; render(); });

      root.querySelectorAll('[data-vote-rep]').forEach(b => b.addEventListener('click', () => {
        const rep = thread.replies.find(r => r.id === b.dataset.voteRep);
        if (rep) { rep.votes++; render(); }
      }));
      root.querySelectorAll('[data-quote-rep]').forEach(b => b.addEventListener('click', () => {
        const rep = thread.replies.find(r => r.id === b.dataset.quoteRep);
        if (rep) {
          activeQuote = { author: `${rep.name} (#${rep.num})`, snippet: rep.text.slice(0, 110) + '...' };
          render();
          const ta = document.getElementById('reply-textarea');
          if (ta) ta.focus();
        }
      }));

      const replyForm = document.getElementById('form-forum-reply');
      if (replyForm) {
        replyForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const text = document.getElementById('reply-textarea').value.trim();
          if (!text) return;
          const u = role.user;
          const isExpert = role.id === 'mentor' || role.id === 'guardian';
          thread.replies.push({
            id: 'r' + Date.now(),
            num: thread.replies.length + 2,
            verified: isExpert,
            verifiedLabel: role.id === 'mentor' ? '✓ JAWABAN TERVERIFIKASI — MENTOR STEI ITB' : '✓ JAWABAN TERVERIFIKASI — CYBER GUARDIAN ITB',
            isTS: role.id === thread.authorRole,
            initials: u.initials,
            name: u.name,
            role: role.id,
            sub: u.business,
            time: 'Baru saja',
            votes: 1,
            quote: activeQuote,
            text
          });
          activeQuote = null;
          render();
          window.ICC_STATE.showToast('Balasan Anda berhasil dikirim!');
        });
      }
    }

    render();
    window.addEventListener('icc:statechange', render);
  }

  /* ===================== NOTIFIKASI PAGE ===================== */
  function initNotifikasiPage() {
    const mount = document.getElementById('notif-page-groups');
    if (!mount) return;

    let activeCat = 'Semua';

    function render() {
      const all = window.ICC_STATE.getNotifications();
      const filtered = all.filter(n => activeCat === 'Semua' || n.category === activeCat);

      const groups = ['HARI INI', 'KEMARIN'];
      const html = groups.map(groupName => {
        const items = filtered.filter(n => n.group === groupName);
        if (!items.length) return '';
        return `
          <div class="notif-group-label">${groupName}</div>
          <div class="notif-page-list">
            ${items.map(n => `
              <div class="notif-item ${n.unread ? 'is-unread' : ''}" data-page-notif="${n.id}" data-href="${n.actionHref}">
                <span class="notif-item__dot"></span>
                <div class="notif-item__body">
                  <div class="notif-item__meta">
                    <span class="notif-item__cat">${n.tag}</span>
                    <span class="notif-item__time">${n.time}</span>
                  </div>
                  <div class="notif-item__text">${n.text}</div>
                  <div style="margin-top:6px;">
                    <a href="${n.actionHref}" style="font-size:0.8rem;font-weight:600;">${n.actionLabel}</a>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }).join('');

      mount.innerHTML = html || `<p class="text-muted" style="padding:24px 0;text-align:center;">Tidak ada notifikasi pada kategori ini.</p>`;

      mount.querySelectorAll('[data-page-notif]').forEach(item => {
        item.addEventListener('click', () => {
          window.ICC_STATE.markOneRead(item.dataset.pageNotif);
        });
      });
    }

    document.querySelectorAll('[data-notif-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.notifCat;
        document.querySelectorAll('[data-notif-cat]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        render();
      });
    });

    const markAllBtn = document.getElementById('notif-page-mark-all');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', () => {
        window.ICC_STATE.markAllRead();
      });
    }

    render();
    window.addEventListener('icc:notifchange', render);
  }

  window.addEventListener('DOMContentLoaded', () => {
    initPasswordToggles();
    initLandingPage();
    initAuthPages();
    initArtikelListPage();
    initArtikelDetailPage();
    initProfilPage();
    initForumListPage();
    initForumDetailPage();
    initNotifikasiPage();
  });
})();
