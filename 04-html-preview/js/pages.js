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
        <article class="card card--hover forum-card">
          <div class="forum-card__top">
            <span class="pill-badge pill-badge--muted">${f.topic}</span>
            <span class="pill-badge pill-badge--teal">✓ ${f.badge}</span>
          </div>
          <h3 class="forum-card__title">${f.title}</h3>
          <p class="forum-card__meta">${f.replies} Balasan • ${f.helper}</p>
        </article>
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

  /* ===================== PROFIL PAGE ===================== */
  function initProfilPage() {
    const summaryName = document.getElementById('prof-summary-name');
    if (!summaryName) return;

    function syncProfileByRole() {
      let role = window.ICC_STATE.getRole();
      if (!role.loggedIn) role = window.ICC_DATA.roles.umkm;
      const u = role.user;

      document.getElementById('prof-avatar').textContent = u.initials;
      summaryName.textContent = u.name;
      const badgeEl = document.getElementById('prof-role-badge');
      badgeEl.className = `role-badge ${role.badgeClass}`;
      badgeEl.textContent = role.label;

      document.getElementById('prof-summary-email').textContent = u.email;
      document.getElementById('prof-summary-business').textContent = u.business;

      document.getElementById('input-nama').value = u.name;
      document.getElementById('input-email').value = u.email;
      document.getElementById('input-usaha').value = u.business;
      document.getElementById('input-wa').value = u.phone;
      document.getElementById('input-kategori').value = u.category;
    }

    const tabBtns = document.querySelectorAll('[data-prof-tab]');
    const panels = document.querySelectorAll('[data-prof-panel]');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.profTab;
        tabBtns.forEach(b => b.classList.toggle('is-active', b === btn));
        panels.forEach(p => p.classList.toggle('is-hidden', p.dataset.profPanel !== target));
      });
    });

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

    document.querySelectorAll('[data-pref-toggle]').forEach(toggle => {
      toggle.addEventListener('change', () => {
        window.ICC_STATE.showToast('Preferensi notifikasi diperbarui');
      });
    });

    syncProfileByRole();
    window.addEventListener('icc:statechange', syncProfileByRole);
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
    initNotifikasiPage();
  });
})();
