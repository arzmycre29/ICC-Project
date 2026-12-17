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

    // Hero Documentation Photo Carousel (synced with Master Data -> Carousel Hero)
    const carouselEl = document.getElementById('hero-carousel');
    const slidesMount = document.getElementById('hero-carousel-slides');
    const dotsMount = document.getElementById('hero-carousel-dots');
    const captionEl = document.getElementById('hero-carousel-caption');
    let slideIdx = 0;
    let slideTimer = null;

    function getActiveSlides() {
      const md = window.ICC_STATE.getMasterData();
      return (md.heroSlides || []).filter(s => s.active);
    }

    function updateSlideView() {
      const slides = getActiveSlides();
      if (!slidesMount || !dotsMount) return;
      if (!slides.length) {
        slidesMount.innerHTML = '';
        dotsMount.innerHTML = '';
        if (captionEl) captionEl.textContent = 'Dokumentasi Kegiatan STEI ITB × The Asia Foundation';
        return;
      }
      if (slideIdx >= slides.length) slideIdx = 0;
      if (slideIdx < 0) slideIdx = slides.length - 1;
      slidesMount.querySelectorAll('.hero-carousel__slide').forEach((el, i) => {
        el.classList.toggle('is-active', i === slideIdx);
      });
      dotsMount.querySelectorAll('.hero-carousel__dot').forEach((el, i) => {
        el.classList.toggle('is-active', i === slideIdx);
        el.setAttribute('aria-selected', String(i === slideIdx));
      });
      if (captionEl) {
        const cur = slides[slideIdx];
        captionEl.textContent = cur.date ? `${cur.caption} • ${cur.date}` : cur.caption;
      }
    }

    function renderHeroCarousel() {
      const slides = getActiveSlides();
      if (!slidesMount || !dotsMount) return;
      slidesMount.innerHTML = slides.map((s, i) => `
        <div class="hero-carousel__slide ${i === 0 ? 'is-active' : ''}" style="background-image:url('${s.image}');" role="img" aria-label="${s.caption}"></div>
      `).join('');
      dotsMount.innerHTML = slides.map((s, i) => `
        <button type="button" class="hero-carousel__dot ${i === 0 ? 'is-active' : ''}" data-slide-to="${i}" aria-label="Slide ${i + 1}"></button>
      `).join('');
      dotsMount.querySelectorAll('[data-slide-to]').forEach(btn => {
        btn.addEventListener('click', () => {
          slideIdx = Number(btn.dataset.slideTo);
          updateSlideView();
        });
      });
      slideIdx = 0;
      updateSlideView();
    }

    const prevBtn = document.getElementById('hero-prev-btn');
    const nextBtn = document.getElementById('hero-next-btn');
    if (prevBtn) prevBtn.addEventListener('click', () => { slideIdx--; updateSlideView(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { slideIdx++; updateSlideView(); });
    if (carouselEl) {
      const startAuto = () => {
        clearInterval(slideTimer);
        slideTimer = setInterval(() => {
          const count = getActiveSlides().length;
          if (count > 1) { slideIdx = (slideIdx + 1) % count; updateSlideView(); }
        }, 5500);
      };
      carouselEl.addEventListener('mouseenter', () => clearInterval(slideTimer));
      carouselEl.addEventListener('mouseleave', startAuto);
      startAuto();
    }
    renderHeroCarousel();
    window.addEventListener('icc:masterchange', renderHeroCarousel);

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
          ? (isPdf ? 'Baca & Unduh PDF' : 'Tonton Video')
          : (isPdf ? 'Login untuk Unduh' : 'Login untuk Tonton');
        const ctaHref = role.loggedIn ? `materi-detail.html?id=${item.id}` : 'login.html';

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
    const aktivasiPhoneInput = document.getElementById('aktivasi-phone');
    const aktivasiPhoneText = document.getElementById('aktivasi-phone-text');
    const aktivasiRoleBadge = document.getElementById('aktivasi-role-badge');
    const authParams = new URLSearchParams(window.location.search);
    const paramPhone = authParams.get('phone');
    const paramRole = authParams.get('role');
    if (paramPhone && aktivasiPhoneInput) {
      aktivasiPhoneInput.value = paramPhone;
      if (aktivasiPhoneText) aktivasiPhoneText.textContent = paramPhone;
    }
    if (paramRole && aktivasiRoleBadge && window.ICC_DATA.roles[paramRole]) {
      const r = window.ICC_DATA.roles[paramRole];
      aktivasiRoleBadge.className = `role-badge ${r.badgeClass}`;
      aktivasiRoleBadge.textContent = `Role: ${r.shortLabel}`;
    }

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
        const targetRole = (paramRole && window.ICC_DATA.roles[paramRole]) ? paramRole : 'umkm';
        window.ICC_STATE.setRoleId(targetRole);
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
        const ph = (document.getElementById('reset-phone')?.value || '0812-3456-7890').trim();
        const simLink = document.getElementById('reset-sim-link');
        if (simLink) simLink.href = `aktivasi.html?phone=${encodeURIComponent(ph)}`;
        resetSuccess.classList.remove('is-hidden');
        window.ICC_STATE.showToast(`Permintaan reset password disiapkan untuk WhatsApp ${ph}`);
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

    function syncArtikelCats() {
      const bar = document.getElementById('artikel-cat-bar');
      if (!bar) return;
      const cats = window.ICC_STATE.getMasterData().articleCategories.filter(c => c.active);
      bar.innerHTML = `
        <button type="button" class="filter-pill ${activeCat === 'Semua' ? 'is-active' : ''}" data-art-cat="Semua">Semua Artikel</button>
        ${cats.map(c => `<button type="button" class="filter-pill ${activeCat === c.name ? 'is-active' : ''}" data-art-cat="${c.name}">${c.name}</button>`).join('')}
      `;
      bar.querySelectorAll('[data-art-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.artCat;
          bar.querySelectorAll('[data-art-cat]').forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          render();
        });
      });
    }

    syncArtikelCats();
    window.addEventListener('icc:masterchange', () => { syncArtikelCats(); render(); });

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
    let masterSubTab = 'forum';
    let lastWaText = '';

    function getActiveRole() {
      const r = window.ICC_STATE.getRole();
      return r.loggedIn ? r : window.ICC_DATA.roles.umkm;
    }

    function resetAddAccountModalView() {
      const formEl = document.getElementById('form-add-account');
      const succEl = document.getElementById('add-acc-success-view');
      const subEl = document.getElementById('add-acc-modal-sub');
      if (formEl) {
        formEl.classList.remove('is-hidden');
        formEl.reset();
      }
      if (succEl) succEl.classList.add('is-hidden');
      if (subEl) subEl.textContent = 'Daftarkan akun menggunakan Nomor HP. Setelah akun dibuat, kirim tautan aktivasi langsung via WhatsApp.';
    }

    function openAddAccountModal() {
      resetAddAccountModalView();
      if (modalAddAcc) modalAddAcc.classList.add('is-open');
    }
    function closeAddAccountModal() {
      if (modalAddAcc) modalAddAcc.classList.remove('is-open');
    }

    function setTab(tabId) {
      activeTab = tabId;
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
        const classes = window.ICC_STATE.getClasses().filter(c => c.status === 'Aktif');
        const prog = window.ICC_STATE.getProgress();
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div>
              <h2 style="font-size:var(--text-lg);margin-bottom:4px;">Kelas &amp; Progres Belajar Saya</h2>
              <p class="text-secondary" style="font-size:var(--text-sm);">Pantau progres materi PDF/Video serta riwayat skor kuis otomatis Anda.</p>
            </div>
            <a href="kelas.html" class="btn btn--soft btn--sm">Lihat Semua Kelas →</a>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${classes.map(cls => {
              const cp = window.ICC_STATE.computeClassProgress(cls);
              const isDone = cp.percent === 100;
              const qMod = (cls.chapters || []).flatMap(ch => ch.modules || []).find(m => m.type === 'Kuis' && prog.quizScores && prog.quizScores[m.quizId || m.id]);
              const qScore = qMod ? prog.quizScores[qMod.quizId || qMod.id].score : null;
              return `
                <div class="card" style="padding:16px;background:var(--color-bg);display:flex;flex-direction:column;gap:10px;">
                  <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div><strong>${cls.title}</strong><div class="text-muted" style="font-size:var(--text-xs);">Mentor: ${cls.mentor} • Cyber Guardian: ${(cls.guardians || []).join(', ')}</div></div>
                    <span class="pill-badge ${isDone ? 'pill-badge--teal' : 'pill-badge--blue'}">${isDone ? '● Selesai' : '● Sedang Diikuti'}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:12px;"><div class="prog-track"><div class="prog-fill ${isDone ? 'prog-fill--teal' : ''}" style="width:${cp.percent}%;"></div></div><strong style="font-size:var(--text-sm);">${cp.percent}%</strong></div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                    <span class="pill-badge pill-badge--teal">${qScore !== null ? `Skor Kuis Terakhir: ${qScore}/100` : `${cp.done}/${cp.total} Modul Selesai`}</span>
                    <a href="kelas-detail.html?id=${cls.id}" class="btn ${isDone ? 'btn--outline' : 'btn--ocean'} btn--sm">${isDone ? 'Lihat Ringkasan' : 'Lanjutkan Materi →'}</a>
                  </div>
                </div>`;
            }).join('')}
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
        const accounts = window.ICC_STATE.getAccounts();
        const filtered = accounts.filter(a => {
          const matchR = adminRoleFilter === 'Semua' || a.role === adminRoleFilter;
          const matchQ = !adminSearch ||
            a.name.toLowerCase().includes(adminSearch) ||
            (a.phone || '').toLowerCase().includes(adminSearch) ||
            a.unit.toLowerCase().includes(adminSearch);
          return matchR && matchQ;
        });
        const activeCount = accounts.filter(a => a.status === 'Aktif').length;
        const waitCount = accounts.filter(a => a.status !== 'Aktif').length;
        const mentorGuardianCount = accounts.filter(a => a.role === 'mentor' || a.role === 'guardian').length;
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div><h2 style="font-size:var(--text-lg);">Manajemen Akun Pengguna</h2><p class="text-secondary" style="font-size:var(--text-sm);">Seluruh akun 5 Role dibuat &amp; dikelola Admin menggunakan Nomor HP. Kirim tautan aktivasi via WhatsApp.</p></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn--outline btn--sm" id="btn-inline-import-batch">⬆ Import Batch</button>
              <button type="button" class="btn btn--ocean btn--sm" id="btn-inline-add-acc">+ Tambah Akun Baru</button>
            </div>
          </div>
          <div class="mini-stats-4" style="margin-bottom:14px;">
            <div class="mini-stat"><div class="mini-stat__val" style="color:var(--color-navy);">${accounts.length}</div><div class="mini-stat__lbl">Total Akun</div></div>
            <div class="mini-stat"><div class="mini-stat__val" style="color:var(--color-teal-text);">${activeCount}</div><div class="mini-stat__lbl">Akun Aktif</div></div>
            <div class="mini-stat"><div class="mini-stat__val" style="color:var(--color-amber-text);">${waitCount}</div><div class="mini-stat__lbl">Menunggu Aktivasi</div></div>
            <div class="mini-stat"><div class="mini-stat__val" style="color:var(--color-ocean);">${mentorGuardianCount}</div><div class="mini-stat__lbl">Mentor &amp; Guardian</div></div>
          </div>
          <input type="search" id="admin-acc-search" class="form-input" value="${adminSearch}" placeholder="Cari nama, nomor HP, atau usaha pengguna..." style="margin-bottom:12px;">
          <div class="forum-cat-grid" style="margin-bottom:14px;">
            ${[['Semua','Semua'],['umkm','UMKM'],['mentor','Mentor'],['guardian','Cyber Guardian'],['creator','Content Creator'],['admin','Admin']].map(([val, lbl]) => {
              const cnt = val === 'Semua' ? accounts.length : accounts.filter(a => a.role === val).length;
              return `<button type="button" class="chip-btn ${adminRoleFilter === val ? 'is-active' : ''}" data-admin-rf="${val}">${lbl} (${cnt})</button>`;
            }).join('')}
          </div>
          <div class="account-table-head"><span>PENGGUNA</span><span>ROLE</span><span>STATUS</span><span style="text-align:right;">AKSI</span></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
            ${filtered.map(a => {
              const waUrl = window.ICC_STATE.formatWaUrl(a.phone, window.ICC_STATE.buildWaInviteMessage(a));
              return `
                <div class="account-row">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <span class="user-chip__avatar" style="background:var(--color-cobalt);">${a.initials}</span>
                    <div><div style="font-weight:700;font-size:var(--text-md);color:var(--color-navy);">${a.name}</div><div class="text-muted" style="font-size:var(--text-xs);">${a.phone || '-'} • ${a.unit}</div></div>
                  </div>
                  <div>${roleBadgeHtml(a.role)}</div>
                  <div><span class="pill-badge ${a.status === 'Aktif' ? 'pill-badge--teal' : (a.status === 'Nonaktif' ? 'pill-badge--muted' : 'pill-badge--amber')}">● ${a.status}</span></div>
                  <div style="text-align:right;font-size:var(--text-xs);font-weight:600;display:flex;justify-content:flex-end;gap:10px;align-items:center;">
                    <button type="button" class="link-btn" data-edit-acc="${a.id}">Edit</button>
                    <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="wa-action-link" title="Buka WhatsApp untuk mengirim pesan ke ${a.phone}">Kirim WA ↗</a>
                  </div>
                </div>`;
            }).join('')}
          </div>`;

        const addBtn = document.getElementById('btn-inline-add-acc');
        if (addBtn) addBtn.addEventListener('click', openAddAccountModal);
        const batchBtn = document.getElementById('btn-inline-import-batch');
        if (batchBtn) batchBtn.addEventListener('click', openImportBatchModal);
        const searchEl = document.getElementById('admin-acc-search');
        if (searchEl) searchEl.addEventListener('input', () => { adminSearch = searchEl.value.trim().toLowerCase(); renderSubPage(role); });
        subpageEl.querySelectorAll('[data-admin-rf]').forEach(b => b.addEventListener('click', () => { adminRoleFilter = b.dataset.adminRf; renderSubPage(role); }));
        subpageEl.querySelectorAll('[data-edit-acc]').forEach(b => b.addEventListener('click', () => {
          const acc = window.ICC_STATE.getAccounts().find(x => x.id === b.dataset.editAcc);
          const modalEdit = document.getElementById('modal-edit-account');
          if (!acc || !modalEdit) return;
          document.getElementById('edit-acc-id').value = acc.id;
          document.getElementById('edit-acc-avatar').textContent = acc.initials;
          document.getElementById('edit-acc-banner-name').textContent = acc.name;
          document.getElementById('edit-acc-banner-phone').textContent = acc.phone || '-';
          const rObj = window.ICC_DATA.roles[acc.role] || window.ICC_DATA.roles.umkm;
          const br = document.getElementById('edit-acc-banner-role');
          br.className = `role-badge ${rObj.badgeClass}`;
          br.textContent = rObj.shortLabel;
          document.getElementById('edit-acc-name').value = acc.name;
          document.getElementById('edit-acc-phone').value = acc.phone || '';
          document.getElementById('edit-acc-role').value = acc.role;
          document.getElementById('edit-acc-unit').value = acc.unit;
          document.getElementById('edit-acc-active').checked = acc.status !== 'Nonaktif';
          const waBtn = document.getElementById('btn-edit-acc-wa');
          if (waBtn) waBtn.href = window.ICC_STATE.formatWaUrl(acc.phone, window.ICC_STATE.buildWaInviteMessage(acc));
          modalEdit.classList.add('is-open');
        }));
      } else if (activeTab === 'admin-kelas') {
        const classes = window.ICC_STATE.getClasses();
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div><h2 style="font-size:var(--text-lg);">Kelola Kelas &amp; Penugasan Program</h2><p class="text-secondary" style="font-size:var(--text-sm);">Buat kelas, tugaskan Mentor &amp; Cyber Guardian, serta kelola enrollment UMKM.</p></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a href="kelas.html" class="btn btn--soft btn--sm">Lihat Katalog Kelas →</a>
              <button type="button" class="btn btn--ocean btn--sm" data-open-modal="modal-create-class">+ Buat Kelas Baru</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${classes.map(cls => {
              const totalUmkm = (cls.enrolledIds ? cls.enrolledIds.length : 0) + (cls.extraEnrolledCount || 0);
              const statusClass = cls.status === 'Aktif' ? 'pill-badge--teal' : (cls.status === 'Draft' ? 'pill-badge--amber' : 'pill-badge--muted');
              return `
                <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                  <div>
                    <strong>${cls.title}</strong>
                    <div class="text-muted" style="font-size:var(--text-xs);">Mentor: ${cls.mentor} • Guardian: ${(cls.guardians || []).join(', ') || '-'}</div>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    <span class="pill-badge pill-badge--blue">${totalUmkm} UMKM</span>
                    <span class="pill-badge ${statusClass}">● ${cls.status}</span>
                    <button type="button" class="btn btn--outline btn--sm" data-manage-class="${cls.id}">Kelola</button>
                    <a href="kelas-detail.html?id=${cls.id}" class="btn btn--soft btn--sm">Ruang Kelas →</a>
                  </div>
                </div>`;
            }).join('')}
          </div>`;
        subpageEl.querySelectorAll('[data-manage-class]').forEach(btn => {
          btn.addEventListener('click', () => openClassEnrollmentModal(btn.dataset.manageClass));
        });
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
      } else if (activeTab === 'admin-master') {
        const md = window.ICC_STATE.getMasterData();
        const renderItemRow = (item, listKey, showAdminFlag) => `
          <div class="card" style="padding:12px 14px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:var(--text-md);color:var(--color-navy);">${listKey === 'forumPrefixes' ? `[${item.name}]` : item.name}</strong>
              ${item.period ? `<span class="text-muted" style="font-size:var(--text-xs);">• ${item.period}</span>` : ''}
              ${item.status
                ? `<span class="pill-badge ${item.status === 'Aktif' ? 'pill-badge--teal' : (item.status === 'Draft' ? 'pill-badge--amber' : 'pill-badge--muted')}">● ${item.status}</span>`
                : `<span class="pill-badge ${item.active ? 'pill-badge--teal' : 'pill-badge--muted'}">${item.active ? '● Aktif' : '○ Nonaktif'}</span>`}
              ${showAdminFlag && item.adminOnly ? '<span class="pill-badge pill-badge--amber">Khusus Admin</span>' : ''}
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${showAdminFlag ? `<button type="button" class="btn btn--outline btn--sm" data-md-admin="${listKey}:${item.id}">${item.adminOnly ? 'Buka untuk Semua' : 'Set Khusus Admin'}</button>` : ''}
              ${item.status
                ? `<button type="button" class="btn btn--outline btn--sm" data-md-cycle="${item.id}">Ubah Status</button>`
                : `<button type="button" class="btn btn--outline btn--sm" data-md-toggle="${listKey}:${item.id}">${item.active ? 'Nonaktifkan' : 'Aktifkan'}</button>`}
              <button type="button" class="btn btn--danger-soft btn--sm" data-md-del="${listKey}:${item.id}">Hapus</button>
            </div>
          </div>`;

        let bodyHtml = '';
        if (masterSubTab === 'forum') {
          bodyHtml = `
            <div style="display:flex;flex-direction:column;gap:18px;">
              <div>
                <h3 style="font-size:var(--text-base);margin-bottom:4px;">Kategori Sub-Forum (${md.forumCategories.length})</h3>
                <p class="text-secondary" style="font-size:var(--text-sm);margin-bottom:10px;">Otomatis tersinkron ke filter halaman Forum &amp; dropdown Modal "+ Buat Thread Baru".</p>
                <form id="form-add-fcat" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                  <input type="text" id="inp-add-fcat" class="form-input" placeholder="Tambah kategori sub-forum baru (mis. Keamanan Email)..." style="flex:1;min-width:200px;" required>
                  <label style="display:flex;align-items:center;gap:6px;font-size:var(--text-xs);color:var(--color-navy);padding:0 6px;"><input type="checkbox" id="chk-add-fcat-admin"> Khusus Admin</label>
                  <button type="submit" class="btn btn--ocean btn--sm">+ Tambah Kategori</button>
                </form>
                <div style="display:flex;flex-direction:column;gap:8px;">${md.forumCategories.map(c => renderItemRow(c, 'forumCategories', true)).join('')}</div>
              </div>
              <div style="height:1px;background:var(--color-border);"></div>
              <div>
                <h3 style="font-size:var(--text-base);margin-bottom:4px;">Prefix Topik Forum (${md.forumPrefixes.length})</h3>
                <p class="text-secondary" style="font-size:var(--text-sm);margin-bottom:10px;">Label prefix pada awal judul thread forum (mis. [Tanya], [Diskusi], [Info]).</p>
                <form id="form-add-fpre" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                  <input type="text" id="inp-add-fpre" class="form-input" placeholder="Tambah prefix baru tanpa kurung (mis. Panduan)..." style="flex:1;min-width:200px;" required>
                  <label style="display:flex;align-items:center;gap:6px;font-size:var(--text-xs);color:var(--color-navy);padding:0 6px;"><input type="checkbox" id="chk-add-fpre-admin"> Khusus Admin</label>
                  <button type="submit" class="btn btn--ocean btn--sm">+ Tambah Prefix</button>
                </form>
                <div style="display:flex;flex-direction:column;gap:8px;">${md.forumPrefixes.map(p => renderItemRow(p, 'forumPrefixes', true)).join('')}</div>
              </div>
            </div>`;
        } else if (masterSubTab === 'konten') {
          bodyHtml = `
            <div style="display:flex;flex-direction:column;gap:18px;">
              <div>
                <h3 style="font-size:var(--text-base);margin-bottom:4px;">Kategori Artikel &amp; Berita (${md.articleCategories.length})</h3>
                <p class="text-secondary" style="font-size:var(--text-sm);margin-bottom:10px;">Muncul di Portal Artikel Publik, Landing Page, &amp; Editor Content Creator.</p>
                <form id="form-add-acat" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                  <input type="text" id="inp-add-acat" class="form-input" placeholder="Tambah kategori artikel baru..." style="flex:1;min-width:200px;" required>
                  <button type="submit" class="btn btn--ocean btn--sm">+ Tambah Kategori</button>
                </form>
                <div style="display:flex;flex-direction:column;gap:8px;">${md.articleCategories.map(c => renderItemRow(c, 'articleCategories', false)).join('')}</div>
              </div>
              <div style="height:1px;background:var(--color-border);"></div>
              <div>
                <h3 style="font-size:var(--text-base);margin-bottom:4px;">Kategori Topik Materi Pembelajaran (${md.materiTopics.length})</h3>
                <p class="text-secondary" style="font-size:var(--text-sm);margin-bottom:10px;">Muncul di Pusat Materi &amp; Modal "+ Tambah Materi / Kuis" Mentor &amp; Cyber Guardian.</p>
                <form id="form-add-mtop" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                  <input type="text" id="inp-add-mtop" class="form-input" placeholder="Tambah topik materi baru..." style="flex:1;min-width:200px;" required>
                  <button type="submit" class="btn btn--ocean btn--sm">+ Tambah Topik</button>
                </form>
                <div style="display:flex;flex-direction:column;gap:8px;">${md.materiTopics.map(t => renderItemRow(t, 'materiTopics', false)).join('')}</div>
              </div>
            </div>`;
        } else if (masterSubTab === 'batch') {
          bodyHtml = `
            <div>
              <h3 style="font-size:var(--text-base);margin-bottom:4px;">Master Batch / Gelombang Program (${md.batches.length})</h3>
              <p class="text-secondary" style="font-size:var(--text-sm);margin-bottom:12px;">Digunakan pada dropdown Modal "+ Buat Kelas Baru" dan profil pendampingan Cyber Guardian.</p>
              <form id="form-add-batch" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
                <input type="text" id="inp-add-bname" class="form-input" placeholder="Nama Batch (mis. Batch 3 — 2027)" style="flex:1;min-width:180px;" required>
                <input type="text" id="inp-add-bperiod" class="form-input" placeholder="Periode (mis. Mei – Jul 2027)" style="flex:1;min-width:160px;" required>
                <button type="submit" class="btn btn--ocean btn--sm">+ Tambah Batch</button>
              </form>
              <div style="display:flex;flex-direction:column;gap:8px;">${md.batches.map(b => renderItemRow(b, 'batches', false)).join('')}</div>
            </div>`;
        } else if (masterSubTab === 'hero') {
          const slides = md.heroSlides || [];
          bodyHtml = `
            <div>
              <h3 style="font-size:var(--text-base);margin-bottom:4px;">Carousel Hero — Foto Dokumentasi Kegiatan (${slides.length})</h3>
              <p class="text-secondary" style="font-size:var(--text-sm);margin-bottom:12px;">Foto yang aktif tampil otomatis sebagai latar carousel di Hero Section Landing Page (dengan overlay judul ITB Cyber Clinic).</p>
              <form id="form-add-slide" style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;padding:12px 14px;border-radius:12px;background:var(--color-bg);border:1px solid var(--color-border);">
                <div class="form-grid-2">
                  <input type="text" id="inp-slide-caption" class="form-input" placeholder="Caption dokumentasi (mis. Seminar Keamanan Siber UMKM — Aula Barat ITB)" required>
                  <input type="text" id="inp-slide-date" class="form-input" placeholder="Bulan / Tahun (mis. Des 2026)" required>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <select id="inp-slide-img" class="form-input" style="flex:1;min-width:200px;">
                    <option value="assets/hero-slide-1.jpg">Foto Dokumentasi 1 — Workshop Aula ITB</option>
                    <option value="assets/hero-slide-2.jpg">Foto Dokumentasi 2 — Sesi Klinik Cyber Guardian</option>
                    <option value="assets/hero-slide-3.jpg">Foto Dokumentasi 3 — Kampus ITB Bandung</option>
                  </select>
                  <button type="submit" class="btn btn--ocean btn--sm">+ Tambah Slide Carousel</button>
                </div>
              </form>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${slides.map((s, idx) => `
                  <div class="card" style="padding:12px 14px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                    <div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1;">
                      <img src="${s.image}" alt="${s.caption}" style="width:76px;height:46px;object-fit:cover;border-radius:8px;border:1px solid var(--color-border);flex-shrink:0;">
                      <div>
                        <div style="font-weight:700;font-size:var(--text-sm);color:var(--color-navy);">Slide #${idx + 1} • ${s.caption}</div>
                        <div class="text-muted" style="font-size:var(--text-xs);">${s.date || '2026'} • ${s.image}</div>
                      </div>
                    </div>
                    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                      <span class="pill-badge ${s.active ? 'pill-badge--teal' : 'pill-badge--muted'}">${s.active ? '● Aktif' : '○ Nonaktif'}</span>
                      <button type="button" class="btn btn--outline btn--sm" data-md-toggle="heroSlides:${s.id}">${s.active ? 'Nonaktifkan' : 'Aktifkan'}</button>
                      <button type="button" class="btn btn--danger-soft btn--sm" data-md-del="heroSlides:${s.id}">Hapus</button>
                    </div>
                  </div>`).join('')}
              </div>
            </div>`;
        } else {
          const sys = md.systemSettings;
          bodyHtml = `
            <form id="form-sys-settings" style="display:flex;flex-direction:column;gap:14px;">
              <div class="form-group">
                <label class="form-label" for="sys-privacy">Teks Banner Privasi Forum</label>
                <textarea id="sys-privacy" class="form-input" rows="2" required>${sys.privacyBanner}</textarea>
              </div>
              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="sys-contact">Kontak Koordinator / Bantuan Akun</label>
                  <input type="text" id="sys-contact" class="form-input" value="${sys.coordinatorContact}" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="sys-smtp">Nomor Pengirim Resmi WhatsApp (Admin)</label>
                  <input type="text" id="sys-smtp" class="form-input" value="${sys.smtpSender}" required>
                </div>
              </div>
              <div class="pref-row">
                <div>
                  <div style="font-weight:700;font-size:var(--text-md);color:var(--color-navy);">Izinkan Guest Melihat Preview Daftar Forum</div>
                  <div class="text-secondary" style="font-size:var(--text-sm);">Jika dimatikan, pengunjung tanpa login langsung diarahkan ke halaman Login saat membuka Forum.</div>
                </div>
                <label class="switch">
                  <input type="checkbox" id="sys-guest-forum" ${sys.guestForumPreview ? 'checked' : ''}>
                  <span class="switch__slider"></span>
                </label>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px;">
                <button type="button" class="btn btn--outline btn--sm" id="btn-reset-master">Reset ke Default</button>
                <button type="submit" class="btn btn--navy btn--sm">Simpan Pengaturan Sistem</button>
              </div>
            </form>`;
        }

        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
            <div>
              <h2 style="font-size:var(--text-lg);margin-bottom:4px;">Master Data &amp; Pengaturan Sistem</h2>
              <p class="text-secondary" style="font-size:var(--text-sm);">Kelola kategori Sub-Forum, Prefix, Kategori Artikel/Materi, Batch Program, &amp; konfigurasi platform secara terpusat.</p>
            </div>
            <a href="forum.html" class="btn btn--soft btn--sm">Cek Sinkronisasi di Forum →</a>
          </div>
          <div class="master-subtabs-desktop forum-cat-grid" style="margin-bottom:18px;">
            <button type="button" class="chip-btn ${masterSubTab === 'forum' ? 'is-active' : ''}" data-md-tab="forum">Sub-Forum &amp; Prefix</button>
            <button type="button" class="chip-btn ${masterSubTab === 'konten' ? 'is-active' : ''}" data-md-tab="konten">Artikel &amp; Materi</button>
            <button type="button" class="chip-btn ${masterSubTab === 'batch' ? 'is-active' : ''}" data-md-tab="batch">Batch Program</button>
            <button type="button" class="chip-btn ${masterSubTab === 'hero' ? 'is-active' : ''}" data-md-tab="hero">Carousel Hero</button>
            <button type="button" class="chip-btn ${masterSubTab === 'sistem' ? 'is-active' : ''}" data-md-tab="sistem">Pengaturan Sistem</button>
          </div>
          <div class="master-subtabs-dropdown" style="margin-bottom:16px;">
            <label class="profile-sidebar-label" for="admin-master-select" style="padding:0;margin-bottom:6px;display:block;">KATEGORI MASTER DATA</label>
            <select id="admin-master-select" class="form-select">
              <option value="forum" ${masterSubTab === 'forum' ? 'selected' : ''}>Sub-Forum &amp; Prefix</option>
              <option value="konten" ${masterSubTab === 'konten' ? 'selected' : ''}>Artikel &amp; Materi</option>
              <option value="batch" ${masterSubTab === 'batch' ? 'selected' : ''}>Batch Program</option>
              <option value="hero" ${masterSubTab === 'hero' ? 'selected' : ''}>Carousel Hero</option>
              <option value="sistem" ${masterSubTab === 'sistem' ? 'selected' : ''}>Pengaturan Sistem</option>
            </select>
          </div>
          ${bodyHtml}`;

        subpageEl.querySelectorAll('[data-md-tab]').forEach(b => b.addEventListener('click', () => {
          masterSubTab = b.dataset.mdTab;
          renderSubPage(role);
        }));
        const mdSelect = document.getElementById('admin-master-select');
        if (mdSelect) {
          mdSelect.addEventListener('change', () => {
            masterSubTab = mdSelect.value;
            renderSubPage(role);
          });
        }

        const bindSimpleAdd = (formId, inputId, listKey, adminChkId) => {
          const f = document.getElementById(formId);
          if (!f) return;
          f.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = document.getElementById(inputId).value.trim();
            if (!val) return;
            const cur = window.ICC_STATE.getMasterData();
            const item = { id: listKey.slice(0, 2) + Date.now(), name: val, active: true };
            if (adminChkId) item.adminOnly = Boolean(document.getElementById(adminChkId).checked);
            cur[listKey].push(item);
            window.ICC_STATE.saveMasterData(cur);
            window.ICC_STATE.showToast(`"${val}" ditambahkan & tersinkron ke platform`);
            renderSubPage(role);
          });
        };
        bindSimpleAdd('form-add-fcat', 'inp-add-fcat', 'forumCategories', 'chk-add-fcat-admin');
        bindSimpleAdd('form-add-fpre', 'inp-add-fpre', 'forumPrefixes', 'chk-add-fpre-admin');
        bindSimpleAdd('form-add-acat', 'inp-add-acat', 'articleCategories', null);
        bindSimpleAdd('form-add-mtop', 'inp-add-mtop', 'materiTopics', null);

        const batchForm = document.getElementById('form-add-batch');
        if (batchForm) {
          batchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('inp-add-bname').value.trim();
            const period = document.getElementById('inp-add-bperiod').value.trim();
            if (!name) return;
            const cur = window.ICC_STATE.getMasterData();
            cur.batches.push({ id: 'b' + Date.now(), name, period, status: 'Draft' });
            window.ICC_STATE.saveMasterData(cur);
            window.ICC_STATE.showToast(`Batch "${name}" ditambahkan`);
            renderSubPage(role);
          });
        }

        const slideForm = document.getElementById('form-add-slide');
        if (slideForm) {
          slideForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const caption = document.getElementById('inp-slide-caption').value.trim();
            const date = document.getElementById('inp-slide-date').value.trim();
            const image = document.getElementById('inp-slide-img').value;
            if (!caption) return;
            const cur = window.ICC_STATE.getMasterData();
            if (!Array.isArray(cur.heroSlides)) cur.heroSlides = [];
            cur.heroSlides.push({ id: 'hs' + Date.now(), image, caption, date, active: true });
            window.ICC_STATE.saveMasterData(cur);
            window.ICC_STATE.showToast('Slide dokumentasi ditambahkan ke Carousel Hero!');
            renderSubPage(role);
          });
        }

        const sysForm = document.getElementById('form-sys-settings');
        if (sysForm) {
          sysForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const cur = window.ICC_STATE.getMasterData();
            cur.systemSettings = {
              privacyBanner: document.getElementById('sys-privacy').value.trim(),
              coordinatorContact: document.getElementById('sys-contact').value.trim(),
              smtpSender: document.getElementById('sys-smtp').value.trim(),
              guestForumPreview: Boolean(document.getElementById('sys-guest-forum').checked)
            };
            window.ICC_STATE.saveMasterData(cur);
            window.ICC_STATE.showToast('Pengaturan sistem berhasil disimpan');
          });
        }
        const resetBtn = document.getElementById('btn-reset-master');
        if (resetBtn) resetBtn.addEventListener('click', () => { window.ICC_STATE.resetMasterData(); renderSubPage(role); });

        subpageEl.querySelectorAll('[data-md-toggle]').forEach(b => b.addEventListener('click', () => {
          const [key, id] = b.dataset.mdToggle.split(':');
          const cur = window.ICC_STATE.getMasterData();
          const target = cur[key].find(x => x.id === id);
          if (target) target.active = !target.active;
          window.ICC_STATE.saveMasterData(cur);
          renderSubPage(role);
        }));
        subpageEl.querySelectorAll('[data-md-admin]').forEach(b => b.addEventListener('click', () => {
          const [key, id] = b.dataset.mdAdmin.split(':');
          const cur = window.ICC_STATE.getMasterData();
          const target = cur[key].find(x => x.id === id);
          if (target) target.adminOnly = !target.adminOnly;
          window.ICC_STATE.saveMasterData(cur);
          renderSubPage(role);
        }));
        subpageEl.querySelectorAll('[data-md-cycle]').forEach(b => b.addEventListener('click', () => {
          const cur = window.ICC_STATE.getMasterData();
          const target = cur.batches.find(x => x.id === b.dataset.mdCycle);
          if (target) {
            const order = ['Draft', 'Aktif', 'Arsip'];
            target.status = order[(order.indexOf(target.status) + 1) % order.length];
          }
          window.ICC_STATE.saveMasterData(cur);
          renderSubPage(role);
        }));
        subpageEl.querySelectorAll('[data-md-del]').forEach(b => b.addEventListener('click', () => {
          const [key, id] = b.dataset.mdDel.split(':');
          const cur = window.ICC_STATE.getMasterData();
          cur[key] = cur[key].filter(x => x.id !== id);
          window.ICC_STATE.saveMasterData(cur);
          window.ICC_STATE.showToast('Item master data dihapus');
          renderSubPage(role);
        }));
      } else if (activeTab === 'mentor-kelas' || activeTab === 'guardian-kelas') {
        const classes = window.ICC_STATE.getClasses();
        subpageEl.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div><h2 style="font-size:var(--text-lg);">${activeTab === 'mentor-kelas' ? 'Kelas &amp; Materi Ampuan' : 'Kelas Dampingan Cyber Guardian'}</h2><p class="text-secondary" style="font-size:var(--text-sm);">Kelola PDF, video pembelajaran, kuis otomatis, dan pendampingan peserta UMKM.</p></div>
            <button type="button" class="btn btn--ocean btn--sm" data-open-modal="modal-add-material">+ Tambah Materi / Kuis</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${classes.filter(c => c.status === 'Aktif').map(cls => {
              const mods = (cls.chapters || []).flatMap(ch => ch.modules || []);
              const pdfC = mods.filter(m => m.type === 'PDF').length;
              const vidC = mods.filter(m => m.type === 'Video').length;
              const qzC = mods.filter(m => m.type === 'Kuis').length;
              const totalUmkm = (cls.enrolledIds ? cls.enrolledIds.length : 0) + (cls.extraEnrolledCount || 0);
              return `
                <div class="card" style="padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                  <div><strong>${cls.title}</strong><div class="text-muted" style="font-size:var(--text-xs);">${pdfC} PDF • ${vidC} Video • ${qzC} Kuis Otomatis • ${totalUmkm} Peserta UMKM</div></div>
                  <a href="kelas-detail.html?id=${cls.id}" class="btn btn--soft btn--sm">Kelola Materi →</a>
                </div>`;
            }).join('')}
          </div>`;
      } else if (activeTab === 'mentor-progres') {
        const participants = [
          { id: 'u1', ini: 'BS', nm: 'Budi Santoso', biz: 'Toko Batik Nusantara', p: '75%', sc: '90/100', st: 'Berjalan' },
          { id: 'u4', ini: 'SR', nm: 'Siti Rahmawati', biz: 'Kedai Kopi Lestari', p: '100%', sc: '95/100', st: 'Selesai' },
          { id: 'u6', ini: 'AK', nm: 'Andi Kurniawan', biz: 'Bengkel Maju Jaya', p: '40%', sc: '70/100', st: 'Perlu Pendampingan' }
        ];
        subpageEl.innerHTML = `
          <h2 style="font-size:var(--text-lg);margin-bottom:4px;">Pemantauan Progres &amp; Skor Kuis Peserta</h2>
          <p class="text-secondary" style="font-size:var(--text-sm);margin-bottom:16px;">Klik peserta untuk melihat log aktivitas membaca modul &amp; rincian skor kuis otomatis.</p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${participants.map(pt => `
              <button type="button" class="card card--hover" data-view-slog="${pt.id}" style="width:100%;text-align:left;padding:14px 16px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;cursor:pointer;">
                <div style="display:flex;align-items:center;gap:10px;"><span class="user-chip__avatar">${pt.ini}</span><div><strong style="color:var(--color-navy);">${pt.nm}</strong><div class="text-muted" style="font-size:var(--text-xs);">${pt.biz}</div></div></div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><span class="pill-badge pill-badge--blue">Modul ${pt.p}</span><span class="pill-badge pill-badge--teal">Kuis ${pt.sc}</span><span class="pill-badge ${pt.st.includes('Perlu') ? 'pill-badge--amber' : 'pill-badge--teal'}">${pt.st}</span><span style="font-size:var(--text-xs);font-weight:600;color:var(--color-ocean);">Detail Log →</span></div>
              </button>`).join('')}
          </div>`;
        subpageEl.querySelectorAll('[data-view-slog]').forEach(btn => {
          btn.addEventListener('click', () => openStudentLogModal(btn.dataset.viewSlog));
        });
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
              <div class="form-group"><label class="form-label">Kategori Artikel</label><select class="form-input">${window.ICC_STATE.getMasterData().articleCategories.filter(c => c.active).map(c => `<option>${c.name}</option>`).join('')}</select></div>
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

      // Render Tablet & Mobile Hybrid Tabs (3 Segmented Top Tabs + Compact Role Menu Dropdown + Logout)
      if (respTabsEl) {
        const isRoleSub = role.subTabs.some(st => st.id === activeTab);
        respTabsEl.innerHTML = `
          <div class="segmented-3">
            <button type="button" class="segmented-btn ${activeTab === 'dasar' ? 'is-active' : ''}" data-ptab="dasar">Profil Dasar</button>
            <button type="button" class="segmented-btn ${activeTab === 'keamanan' ? 'is-active' : ''}" data-ptab="keamanan">Keamanan</button>
            <button type="button" class="segmented-btn ${activeTab === 'notifikasi' ? 'is-active' : ''}" data-ptab="notifikasi">Notifikasi</button>
          </div>
          <div class="resp-role-dropdown-wrap">
            <label class="profile-sidebar-label" for="prof-resp-role-select" style="padding:0;">${role.menuHeading}</label>
            <select id="prof-resp-role-select" class="form-select ${isRoleSub ? 'resp-role-select--active' : ''}" aria-label="${role.menuHeading}">
              <option value="" ${!isRoleSub ? 'selected' : ''} disabled>Pilih menu ${role.shortLabel}...</option>
              ${role.subTabs.map(st => `<option value="${st.id}" ${activeTab === st.id ? 'selected' : ''}>${st.label}</option>`).join('')}
            </select>
          </div>
          <div class="profile-sidebar-div" style="margin:2px 0;"></div>
          <button type="button" class="btn btn--danger-soft btn--sm btn--full" data-prof-logout>↪ Keluar dari Akun</button>
        `;
        const roleSelect = document.getElementById('prof-resp-role-select');
        if (roleSelect) {
          roleSelect.addEventListener('change', () => {
            if (roleSelect.value) setTab(roleSelect.value);
          });
        }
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

    function openClassEnrollmentModal(classId) {
      const classes = window.ICC_STATE.getClasses();
      const cls = classes.find(c => c.id === classId);
      const modal = document.getElementById('modal-class-enrollment');
      if (!cls || !modal) return;
      document.getElementById('enroll-cls-id').value = cls.id;
      document.getElementById('enroll-cls-title').value = cls.title;
      document.getElementById('enroll-cls-status').value = cls.status;
      document.getElementById('enroll-cls-mentor').value = cls.mentor;
      document.getElementById('enroll-cls-guardians').value = (cls.guardians || []).join(', ');
      document.getElementById('enroll-open-room').href = `kelas-detail.html?id=${cls.id}`;

      const umkmAccs = window.ICC_STATE.getAccounts().filter(a => a.role === 'umkm');
      const listEl = document.getElementById('enroll-umkm-list');
      listEl.innerHTML = umkmAccs.map(u => {
        const checked = (cls.enrolledIds || []).includes(u.id);
        return `
          <label class="pref-row" style="padding:10px 12px;cursor:pointer;">
            <div>
              <strong style="font-size:var(--text-sm);color:var(--color-navy);">${u.name}</strong>
              <div class="text-muted" style="font-size:var(--text-xs);">${u.phone || '-'} • ${u.unit}</div>
            </div>
            <input type="checkbox" value="${u.id}" data-enroll-umkm ${checked ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--color-ocean);">
          </label>`;
      }).join('');
      modal.classList.add('is-open');
    }

    function openStudentLogModal(accountId) {
      const acc = window.ICC_STATE.getAccounts().find(a => a.id === accountId) || { id: accountId, name: 'Peserta UMKM', unit: 'UMKM Binaan', phone: '-' };
      const logs = (accountId === 'u1' ? window.ICC_STATE.getProgress().logs : null) ||
        (window.ICC_DATA.studentLogs && window.ICC_DATA.studentLogs[accountId]) || [];
      const body = document.getElementById('modal-slog-body');
      const modal = document.getElementById('modal-student-log');
      if (!body || !modal) return;
      body.innerHTML = `
        <div class="card" style="padding:12px 14px;background:var(--color-bg);display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <strong style="color:var(--color-navy);">${acc.name}</strong>
            <div class="text-muted" style="font-size:var(--text-xs);">${acc.unit} • ${acc.phone || '-'}</div>
          </div>
          <span class="role-badge role-badge--umkm">UMKM</span>
        </div>
        ${logs.length
          ? logs.map(l => `
            <div class="card" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div>
                <div style="font-weight:600;font-size:var(--text-sm);color:var(--color-navy);">[${l.type}] ${l.title}</div>
                <div class="text-muted" style="font-size:var(--text-xs);">${l.time}</div>
              </div>
              <span class="pill-badge ${l.status.includes('Perlu') ? 'pill-badge--amber' : 'pill-badge--teal'}">${l.status}</span>
            </div>`).join('')
          : '<p class="text-muted" style="font-size:var(--text-sm);text-align:center;padding:12px 0;">Belum ada catatan aktivitas.</p>'
        }`;
      modal.classList.add('is-open');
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
        const ph = document.getElementById('add-acc-phone').value.trim();
        const rl = document.getElementById('add-acc-role').value;
        const un = document.getElementById('add-acc-unit').value.trim();
        const initials = nm.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'US';
        const newAcc = { id: 'u' + Date.now(), initials, name: nm, phone: ph, email: '', unit: un, role: rl, status: 'Menunggu Aktivasi' };
        const list = window.ICC_STATE.getAccounts();
        list.unshift(newAcc);
        window.ICC_STATE.saveAccounts(list);

        lastWaText = window.ICC_STATE.buildWaInviteMessage(newAcc);
        const waUrl = window.ICC_STATE.formatWaUrl(ph, lastWaText);
        const roleObj = window.ICC_DATA.roles[rl] || window.ICC_DATA.roles.umkm;

        document.getElementById('add-acc-res-avatar').textContent = initials;
        document.getElementById('add-acc-res-name').textContent = nm;
        const resRole = document.getElementById('add-acc-res-role');
        resRole.className = `role-badge ${roleObj.badgeClass}`;
        resRole.textContent = roleObj.shortLabel;
        document.getElementById('add-acc-res-meta').textContent = `${ph} • ${un}`;
        document.getElementById('add-acc-wa-preview').textContent = lastWaText;
        document.getElementById('btn-add-acc-wa').href = waUrl;
        document.getElementById('add-acc-modal-sub').textContent = 'Akun tersimpan! Klik tombol WhatsApp di bawah untuk membuka tab WhatsApp dan mengirim pesan ke pengguna.';

        formAddAcc.classList.add('is-hidden');
        document.getElementById('add-acc-success-view').classList.remove('is-hidden');

        activeTab = 'admin-akun';
        renderAll();
        window.ICC_STATE.showToast(`Akun ${nm} berhasil ditambahkan — siap kirim via WhatsApp`);
      });
    }

    const copyWaBtn = document.getElementById('btn-add-acc-copy');
    if (copyWaBtn) {
      copyWaBtn.addEventListener('click', () => {
        if (navigator.clipboard && lastWaText) navigator.clipboard.writeText(lastWaText).catch(() => {});
        window.ICC_STATE.showToast('Pesan undangan WhatsApp disalin');
      });
    }
    const addAnotherBtn = document.getElementById('btn-add-acc-another');
    if (addAnotherBtn) addAnotherBtn.addEventListener('click', resetAddAccountModalView);
    const doneAddBtn = document.getElementById('btn-add-acc-done');
    if (doneAddBtn) doneAddBtn.addEventListener('click', closeAddAccountModal);

    // ---- Batch Account Upload (CSV / JSON / XLSX fallback) ----
    const modalBatch = document.getElementById('modal-import-batch');
    let parsedBatchRows = [];
    let importedBatchAccounts = [];

    function setBatchStep(step) {
      const s1 = document.getElementById('batch-step-1');
      const s2 = document.getElementById('batch-step-2');
      const s3 = document.getElementById('batch-step-3');
      const badge = document.getElementById('batch-step-badge');
      if (!s1 || !s2 || !s3) return;
      s1.classList.toggle('is-hidden', step !== 1);
      s2.classList.toggle('is-hidden', step !== 2);
      s3.classList.toggle('is-hidden', step !== 3);
      if (badge) {
        badge.textContent = step === 1
          ? 'STEP 1 / 3 — UPLOAD & TEMPLATE'
          : (step === 2 ? 'STEP 2 / 3 — PREVIEW & VALIDASI DRY-RUN' : 'STEP 3 / 3 — SELESAI & DISTRIBUSI WA');
      }
    }

    function openImportBatchModal() {
      if (!modalBatch) return;
      parsedBatchRows = [];
      importedBatchAccounts = [];
      const sel = document.getElementById('batch-enroll-class');
      if (sel) {
        const clsList = window.ICC_STATE.getClasses();
        sel.innerHTML = '<option value="">— Hanya buat akun (tanpa auto-enroll kelas) —</option>' +
          clsList.map(c => `<option value="${c.id}">${c.title} (${c.batch})</option>`).join('');
      }
      const finp = document.getElementById('batch-file-input');
      if (finp) finp.value = '';
      setBatchStep(1);
      modalBatch.classList.add('is-open');
    }

    function downloadTextFile(filename, content, mime) {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }

    function validateBatchRows(rawRows) {
      const existingPhones = new Set(window.ICC_STATE.getAccounts().map(a => (a.phone || '').replace(/\D/g, '')));
      const seenInFile = new Set();
      const validRoles = new Set(['umkm', 'mentor', 'guardian', 'creator', 'admin']);
      return rawRows.map((r, idx) => {
        const name = String(r.nama_lengkap || r.name || '').trim();
        const phoneRaw = String(r.nomor_hp || r.phone || '').trim();
        const digits = phoneRaw.replace(/\D/g, '');
        const roleKey = String(r.role || 'umkm').trim().toLowerCase();
        const unit = String(r.nama_usaha_unit || r.unit || '').trim();
        let status = 'valid';
        let reason = 'Siap diimpor';
        if (!name || name.length < 2) { status = 'error'; reason = 'Nama terlalu pendek'; }
        else if (digits.length < 10 || digits.length > 15) { status = 'error'; reason = 'Nomor HP harus 10–15 digit'; }
        else if (!validRoles.has(roleKey)) { status = 'error'; reason = `Role "${roleKey}" tidak valid`; }
        else if (!unit) { status = 'error'; reason = 'Nama usaha/unit kosong'; }
        else if (existingPhones.has(digits) || seenInFile.has(digits)) { status = 'duplicate'; reason = 'Nomor HP duplikat (dilewati)'; }
        seenInFile.add(digits);
        return { rowNo: idx + 1, name, phone: phoneRaw, role: roleKey, unit, status, reason };
      });
    }

    function renderBatchPreview(rows) {
      parsedBatchRows = rows;
      const validCnt = rows.filter(r => r.status === 'valid').length;
      const dupCnt = rows.filter(r => r.status === 'duplicate').length;
      const errCnt = rows.filter(r => r.status === 'error').length;
      const pillsEl = document.getElementById('batch-summary-pills');
      if (pillsEl) {
        pillsEl.innerHTML = `
          <span class="pill-badge pill-badge--teal">✓ ${validCnt} Valid</span>
          <span class="pill-badge pill-badge--amber">⚠ ${dupCnt} Duplikat HP</span>
          <span class="pill-badge" style="background:var(--color-red-soft);color:var(--color-red-text);">✕ ${errCnt} Error</span>`;
      }
      const listEl = document.getElementById('batch-preview-list');
      if (listEl) {
        listEl.innerHTML = rows.map(r => {
          const cls = r.status === 'duplicate' ? 'batch-preview-row--warn' : (r.status === 'error' ? 'batch-preview-row--err' : '');
          const icon = r.status === 'valid' ? '✓' : (r.status === 'duplicate' ? '⚠' : '✕');
          return `<div class="batch-preview-row ${cls}">
            <div><strong style="color:var(--color-navy);">${icon} ${r.name || '(Kosong)'}</strong> <span class="text-muted">(${r.phone || '-'})</span><div class="text-secondary" style="font-size:var(--text-xs);">${r.unit || '-'} • ${r.reason}</div></div>
            <div>${roleBadgeHtml(r.role)}</div>
          </div>`;
        }).join('');
      }
      const confirmBtn = document.getElementById('btn-batch-confirm');
      if (confirmBtn) {
        confirmBtn.textContent = `Impor ${validCnt} Akun Valid →`;
        confirmBtn.disabled = validCnt === 0;
      }
      setBatchStep(2);
    }

    function parseCsvText(text) {
      const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      if (lines.length < 2) return [];
      const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, '').toLowerCase());
      return lines.slice(1).map(line => {
        const vals = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''));
        const obj = {};
        headers.forEach((h, i) => { obj[h] = vals[i] || ''; });
        return obj;
      });
    }

    const dlCsvBtn = document.getElementById('btn-dl-tpl-csv');
    if (dlCsvBtn) {
      dlCsvBtn.addEventListener('click', () => {
        const csv = 'nama_lengkap,nomor_hp,role,nama_usaha_unit\nDewi Lestari,0813-2200-4455,umkm,Warung Kopi Nusantara\nFajar Pratama,0812-8899-1122,guardian,18222099 — STI STEI ITB\n';
        downloadTextFile('template-import-akun-itb-cyber-clinic.csv', csv, 'text/csv;charset=utf-8;');
        window.ICC_STATE.showToast('Template .CSV berhasil diunduh');
      });
    }
    const dlJsonBtn = document.getElementById('btn-dl-tpl-json');
    if (dlJsonBtn) {
      dlJsonBtn.addEventListener('click', () => {
        const sample = [
          { nama_lengkap: 'Dewi Lestari', nomor_hp: '0813-2200-4455', role: 'umkm', nama_usaha_unit: 'Warung Kopi Nusantara' },
          { nama_lengkap: 'Fajar Pratama', nomor_hp: '0812-8899-1122', role: 'guardian', nama_usaha_unit: '18222099 — STI STEI ITB' }
        ];
        downloadTextFile('template-import-akun-itb-cyber-clinic.json', JSON.stringify(sample, null, 2), 'application/json');
        window.ICC_STATE.showToast('Template .JSON berhasil diunduh');
      });
    }
    const sampleBtn = document.getElementById('btn-load-sample-batch');
    if (sampleBtn) {
      sampleBtn.addEventListener('click', () => {
        const demoRows = [
          { nama_lengkap: 'Dewi Lestari', nomor_hp: '0813-2200-4455', role: 'umkm', nama_usaha_unit: 'Warung Kopi Nusantara' },
          { nama_lengkap: 'Hendra Wijaya', nomor_hp: '0815-7766-3322', role: 'umkm', nama_usaha_unit: 'Konveksi Bandung Jaya' },
          { nama_lengkap: 'Fajar Pratama', nomor_hp: '0812-8899-1122', role: 'guardian', nama_usaha_unit: '18222099 — STI STEI ITB' },
          { nama_lengkap: 'Budi Santoso', nomor_hp: '0812-3456-7890', role: 'umkm', nama_usaha_unit: 'Toko Batik Nusantara' },
          { nama_lengkap: 'Rina', nomor_hp: '0812', role: 'umkm', nama_usaha_unit: 'Toko Roti' }
        ];
        renderBatchPreview(validateBatchRows(demoRows));
      });
    }

    const batchFileInp = document.getElementById('batch-file-input');
    if (batchFileInp) {
      batchFileInp.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const ext = file.name.split('.').pop().toLowerCase();
        if (ext === 'xlsx' || ext === 'xls') {
          window.ICC_STATE.showToast('Mode Preview: file .XLSX terdeteksi — memuat simulasi validasi (simpan sebagai .CSV untuk parsing langsung di browser)');
          document.getElementById('btn-load-sample-batch')?.click();
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const text = String(reader.result || '');
            const raw = ext === 'json' ? JSON.parse(text) : parseCsvText(text);
            if (!Array.isArray(raw) || raw.length === 0) {
              window.ICC_STATE.showToast('File kosong atau format tidak sesuai template');
              return;
            }
            renderBatchPreview(validateBatchRows(raw));
          } catch (_) {
            window.ICC_STATE.showToast('Gagal membaca file — pastikan format CSV/JSON valid');
          }
        };
        reader.readAsText(file);
      });
    }

    document.getElementById('btn-batch-back')?.addEventListener('click', () => setBatchStep(1));
    document.getElementById('btn-batch-another')?.addEventListener('click', openImportBatchModal);
    document.getElementById('btn-batch-confirm')?.addEventListener('click', () => {
      const validRows = parsedBatchRows.filter(r => r.status === 'valid');
      if (!validRows.length) return;
      const list = window.ICC_STATE.getAccounts();
      const targetClsId = document.getElementById('batch-enroll-class')?.value || '';
      const classes = window.ICC_STATE.getClasses();
      const targetCls = classes.find(c => c.id === targetClsId);
      importedBatchAccounts = [];

      validRows.forEach((r, idx) => {
        const initials = r.name.split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'US';
        const acc = {
          id: 'acc-b-' + Date.now() + '-' + idx,
          initials,
          name: r.name,
          phone: r.phone,
          role: r.role,
          unit: r.unit,
          status: 'Menunggu Aktivasi'
        };
        list.unshift(acc);
        importedBatchAccounts.push(acc);
        if (targetCls && r.role === 'umkm') {
          targetCls.enrolledIds = targetCls.enrolledIds || [];
          targetCls.enrolledIds.push(acc.id);
        }
      });
      window.ICC_STATE.saveAccounts(list);
      if (targetCls) window.ICC_STATE.saveClasses(classes);

      document.getElementById('batch-done-title').textContent = `✓ ${importedBatchAccounts.length} Akun Berhasil Didaftarkan`;
      document.getElementById('batch-done-meta').textContent = targetCls
        ? `Status: Menunggu Aktivasi • Peserta UMKM otomatis di-enroll ke "${targetCls.title}".`
        : 'Status: Menunggu Aktivasi • Siap kirim undangan WhatsApp.';

      const waListEl = document.getElementById('batch-result-wa-list');
      if (waListEl) {
        waListEl.innerHTML = importedBatchAccounts.map(a => {
          const waUrl = window.ICC_STATE.formatWaUrl(a.phone, window.ICC_STATE.buildWaInviteMessage(a));
          return `<div class="batch-preview-row">
            <div><strong style="color:var(--color-navy);">${a.name}</strong> <span class="text-muted">(${a.phone})</span></div>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="wa-action-link">Kirim WA ↗</a>
          </div>`;
        }).join('');
      }
      setBatchStep(3);
      activeTab = 'admin-akun';
      renderAll();
      window.ICC_STATE.showToast(`${importedBatchAccounts.length} akun batch berhasil diimpor!`);
    });

    document.getElementById('btn-batch-dl-rekap')?.addEventListener('click', () => {
      if (!importedBatchAccounts.length) return;
      const rows = ['nama_lengkap,nomor_hp,role,nama_usaha_unit,link_aktivasi,link_whatsapp'];
      importedBatchAccounts.forEach(a => {
        const cleanPh = encodeURIComponent(a.phone);
        const actLink = `https://cyberclinic.itb.ac.id/aktivasi?phone=${cleanPh}`;
        const waUrl = window.ICC_STATE.formatWaUrl(a.phone, window.ICC_STATE.buildWaInviteMessage(a));
        rows.push(`"${a.name}","${a.phone}","${a.role}","${a.unit}","${actLink}","${waUrl}"`);
      });
      downloadTextFile('rekap-tautan-aktivasi-whatsapp.csv', rows.join('\n'), 'text/csv;charset=utf-8;');
      window.ICC_STATE.showToast('Rekap CSV tautan aktivasi WhatsApp berhasil diunduh');
    });

    document.querySelectorAll('[data-close-modal]').forEach(b => {
      b.addEventListener('click', () => {
        const m = document.getElementById(b.dataset.closeModal);
        if (m) m.classList.remove('is-open');
      });
    });

    const formCreateCls = document.getElementById('form-create-class');
    if (formCreateCls) {
      formCreateCls.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = formCreateCls.querySelectorAll('input, select, textarea');
        const title = inputs[0]?.value.trim() || 'Kelas Baru';
        const batch = document.getElementById('cls-batch-select')?.value || 'Batch 2 — 2026';
        const mentor = inputs[2]?.value || 'Dr. Rina Wijaya, S.T., M.T.';
        const guardians = (inputs[3]?.value || 'Raka Adi Pratama').split(',').map(s => s.trim()).filter(Boolean);
        const description = inputs[4]?.value.trim() || 'Kelas pelatihan keamanan siber UMKM.';
        const classes = window.ICC_STATE.getClasses();
        classes.unshift({
          id: 'cls-' + Date.now(),
          title,
          batch,
          status: 'Aktif',
          mentor,
          guardians,
          enrolledIds: [],
          extraEnrolledCount: 0,
          description,
          chapters: [{ id: 'ch-' + Date.now(), title: 'Bab 1: Materi Pengantar', modules: [] }]
        });
        window.ICC_STATE.saveClasses(classes);
        formCreateCls.closest('.modal-backdrop').classList.remove('is-open');
        formCreateCls.reset();
        renderAll();
        window.ICC_STATE.showToast(`Kelas "${title}" berhasil dibuat!`);
      });
    }

    const formAddMat = document.getElementById('form-add-material');
    if (formAddMat) {
      formAddMat.addEventListener('submit', (e) => {
        e.preventDefault();
        const sels = formAddMat.querySelectorAll('select');
        const typeLabel = sels[0]?.value || 'Dokumen PDF';
        const type = typeLabel.includes('Video') ? 'Video' : (typeLabel.includes('Kuis') ? 'Kuis' : 'PDF');
        const title = formAddMat.querySelector('input[type="text"]')?.value.trim() || 'Modul Baru';
        const classes = window.ICC_STATE.getClasses();
        if (classes[0] && classes[0].chapters && classes[0].chapters[0]) {
          classes[0].chapters[0].modules.push({
            id: (type === 'Kuis' ? 'q' : 'm') + Date.now(),
            type,
            title,
            meta: type === 'Video' ? '07:00 Menit • Video Tutorial' : (type === 'Kuis' ? '5 Soal Pilihan Ganda • KKM 75' : '10 Halaman PDF • Cloud Storage')
          });
          window.ICC_STATE.saveClasses(classes);
        }
        formAddMat.closest('.modal-backdrop').classList.remove('is-open');
        formAddMat.reset();
        renderAll();
        window.ICC_STATE.showToast('Materi / Kuis berhasil dialokasikan ke kelas!');
      });
    }

    const formEnroll = document.getElementById('form-class-enrollment');
    if (formEnroll) {
      formEnroll.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('enroll-cls-id').value;
        const classes = window.ICC_STATE.getClasses();
        const cls = classes.find(c => c.id === id);
        if (cls) {
          cls.title = document.getElementById('enroll-cls-title').value.trim() || cls.title;
          cls.status = document.getElementById('enroll-cls-status').value;
          cls.mentor = document.getElementById('enroll-cls-mentor').value.trim() || cls.mentor;
          cls.guardians = document.getElementById('enroll-cls-guardians').value.split(',').map(s => s.trim()).filter(Boolean);
          cls.enrolledIds = Array.from(document.querySelectorAll('[data-enroll-umkm]:checked')).map(c => c.value);
          window.ICC_STATE.saveClasses(classes);
        }
        document.getElementById('modal-class-enrollment').classList.remove('is-open');
        renderSubPage(getActiveRole());
        window.ICC_STATE.showToast('Detail kelas & enrollment UMKM berhasil disimpan!');
      });
    }

    function syncProfileMasterDropdowns() {
      const md = window.ICC_STATE.getMasterData();
      const batchSel = document.getElementById('cls-batch-select');
      if (batchSel) {
        batchSel.innerHTML = md.batches.map(b => `<option value="${b.name}">${b.name} (${b.status})</option>`).join('');
      }
      const matTopicSel = document.getElementById('mat-topic-select');
      if (matTopicSel) {
        matTopicSel.innerHTML = md.materiTopics.filter(t => t.active).map(t => `<option value="${t.name}">${t.name}</option>`).join('');
      }
    }

    const formEditAcc = document.getElementById('form-edit-account');
    if (formEditAcc) {
      formEditAcc.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('edit-acc-id').value;
        const list = window.ICC_STATE.getAccounts();
        const acc = list.find(x => x.id === id);
        if (acc) {
          acc.name = document.getElementById('edit-acc-name').value.trim() || acc.name;
          acc.phone = document.getElementById('edit-acc-phone').value.trim() || acc.phone;
          acc.role = document.getElementById('edit-acc-role').value;
          acc.unit = document.getElementById('edit-acc-unit').value.trim() || acc.unit;
          acc.status = document.getElementById('edit-acc-active').checked ? 'Aktif' : 'Nonaktif';
          window.ICC_STATE.saveAccounts(list);
        }
        const m = document.getElementById('modal-edit-account');
        if (m) m.classList.remove('is-open');
        renderSubPage(getActiveRole());
        window.ICC_STATE.showToast('Perubahan akun & role berhasil disimpan');
      });
    }

    syncProfileMasterDropdowns();
    renderAll();
    window.addEventListener('icc:statechange', renderAll);
    window.addEventListener('icc:masterchange', () => { syncProfileMasterDropdowns(); });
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
        const matchSort = activeSort === 'belum'
          ? t.status === 'waiting'
          : (activeSort === 'mine' ? t.authorRole === (role.id || 'umkm') : true);
        return matchCat && matchQ && matchSort;
      });

      if (activeSort === 'terpopuler') {
        items = items.slice().sort((a, b) => (b.sticky ? 1 : 0) - (a.sticky ? 1 : 0) || b.votes - a.votes);
      } else {
        items = items.slice().sort((a, b) => (b.sticky ? 1 : 0) - (a.sticky ? 1 : 0));
      }

      const countAll = document.getElementById('forum-count-all');
      const countMine = document.getElementById('forum-count-mine');
      const countWait = document.getElementById('forum-count-wait');
      if (countAll) countAll.textContent = String(threads.length);
      if (countMine) countMine.textContent = String(threads.filter(t => t.authorRole === (role.id || 'umkm')).length);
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
        const q = btn.dataset.forumQuick;
        activeSort = q === 'waiting' ? 'belum' : (q === 'mine' ? 'mine' : 'terbaru');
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

    function syncForumMasterUI() {
      const md = window.ICC_STATE.getMasterData();
      const role = window.ICC_STATE.getRole();
      const isAdmin = role.id === 'admin';

      const privacyEl = document.getElementById('forum-privacy-text');
      if (privacyEl && md.systemSettings && md.systemSettings.privacyBanner) {
        privacyEl.textContent = md.systemSettings.privacyBanner;
      }

      const catBar = document.getElementById('forum-cat-bar');
      if (catBar) {
        const activeCats = md.forumCategories.filter(c => c.active);
        catBar.innerHTML = `
          <button type="button" class="chip-btn ${activeCat === 'Semua' ? 'is-active-ocean' : ''}" data-forum-cat="Semua">Semua Topik</button>
          ${activeCats.map(c => `<button type="button" class="chip-btn ${activeCat === c.name ? 'is-active-ocean' : ''}" data-forum-cat="${c.name}">${c.name}</button>`).join('')}
        `;
        catBar.querySelectorAll('[data-forum-cat]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeCat = btn.dataset.forumCat;
            catBar.querySelectorAll('[data-forum-cat]').forEach(b => b.classList.remove('is-active-ocean'));
            btn.classList.add('is-active-ocean');
            render();
          });
        });
      }

      const prefixSel = document.getElementById('new-thread-prefix');
      if (prefixSel) {
        const allowedPrefixes = md.forumPrefixes.filter(p => p.active && (!p.adminOnly || isAdmin));
        prefixSel.innerHTML = allowedPrefixes.map(p => `<option value="${p.name}">[${p.name}]${p.adminOnly ? ' (Admin)' : ''}</option>`).join('');
      }

      const catSel = document.getElementById('new-thread-cat');
      if (catSel) {
        const allowedCats = md.forumCategories.filter(c => c.active && (!c.adminOnly || isAdmin));
        catSel.innerHTML = allowedCats.map(c => `<option value="${c.name}">${c.name}${c.adminOnly ? ' (Admin)' : ''}</option>`).join('');
      }
    }

    syncForumMasterUI();
    render();
    window.addEventListener('icc:statechange', () => { syncForumMasterUI(); render(); });
    window.addEventListener('icc:masterchange', () => { syncForumMasterUI(); render(); });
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
    let replySort = 'verified';

    function render() {
      const role = window.ICC_STATE.getRole();
      const opRole = window.ICC_DATA.roles[thread.authorRole] || window.ICC_DATA.roles.umkm;
      const verified = thread.replies.find(r => r.verified);
      const jumpLink = document.getElementById('jump-verified-link');
      if (jumpLink) jumpLink.classList.toggle('is-hidden', !verified);

      const sortedReplies = thread.replies.slice().sort((a, b) => {
        if (replySort === 'terbaru') return b.num - a.num;
        if (replySort === 'terlama') return a.num - b.num;
        return (b.verified ? 1 : 0) - (a.verified ? 1 : 0) || a.num - b.num;
      });

      root.innerHTML = `
        <article class="card" style="padding:24px;display:flex;flex-direction:column;gap:14px;">
          <div class="op-tags-bar">
            <div class="op-tags-bar__primary">
              <span class="prefix-chip prefix-chip--${thread.prefix.toLowerCase()}">[${thread.prefix}]</span>
              <span class="pill-badge pill-badge--muted">${thread.category}</span>
            </div>
            <div class="op-tags-bar__status">
              <span class="pill-badge ${thread.status === 'waiting' ? 'pill-badge--amber' : 'pill-badge--teal'}">${thread.statusLabel}</span>
              ${isLocked ? '<span class="pill-badge" style="background:var(--color-red-soft);color:var(--color-red);">Terkunci</span>' : ''}
            </div>
            <div class="op-tags-bar__meta">
              <span class="pill-badge pill-badge--muted">#1</span>
              ${role.id === 'admin' ? `<button type="button" class="btn btn--outline btn--sm op-mod-btn" id="btn-mod-lock" title="${isLocked ? 'Buka Kunci Diskusi (Admin)' : 'Kunci Diskusi (Admin)'}" aria-label="${isLocked ? 'Buka Kunci Diskusi' : 'Moderasi Admin'}"><span class="op-mod-btn__dots">···</span><span class="op-mod-btn__label">${isLocked ? 'Buka Kunci' : 'Moderasi'}</span></button>` : ''}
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
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn--outline btn--sm" id="btn-copy-thread">Salin Tautan</button>
              <button type="button" class="btn btn--outline btn--sm" data-open-report>Laporkan</button>
              ${role.id === 'admin' ? '<button type="button" class="btn btn--danger-soft btn--sm" id="btn-open-del-forum">Hapus (Moderasi)</button>' : ''}
            </div>
          </div>
        </article>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:4px;">
          <h2 style="font-size:var(--text-base);color:var(--color-navy);">${thread.replies.length} Balasan</h2>
          <select id="forum-reply-sort" class="form-input" aria-label="Urutkan balasan" style="width:auto;height:34px;padding:0 12px;font-size:var(--text-xs);border-radius:var(--radius-pill);">
            <option value="verified" ${replySort === 'verified' ? 'selected' : ''}>Urutkan: Terverifikasi</option>
            <option value="terbaru" ${replySort === 'terbaru' ? 'selected' : ''}>Urutkan: Terbaru</option>
            <option value="terlama" ${replySort === 'terlama' ? 'selected' : ''}>Urutkan: Terlama</option>
          </select>
        </div>

        ${sortedReplies.map(rep => {
          const rr = window.ICC_DATA.roles[rep.role] || window.ICC_DATA.roles.umkm;
          return `
            <article class="${rep.verified ? 'verified-answer' : 'card'}" ${rep.verified ? 'id="verified-section"' : 'style="padding:20px 24px;display:flex;flex-direction:column;gap:12px;"'}>
              ${rep.verified ? `<div class="verified-answer__head"><span class="pill-badge" style="background:var(--color-teal);color:var(--color-white);">${rep.verifiedLabel}</span><strong style="font-size:var(--text-xs);color:var(--color-teal-text);flex-shrink:0;">#${rep.num}</strong></div>` : ''}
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
                <button type="button" class="btn btn--outline btn--sm" data-open-report>Laporkan</button>
              </div>
            </article>`;
        }).join('')}

        ${!role.loggedIn ? `
          <div class="card" style="padding:20px 24px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;background:var(--color-bg);">
            <div><strong style="color:var(--color-navy);">Masuk untuk ikut berdiskusi</strong><div class="text-secondary" style="font-size:0.84rem;">Gunakan akun ITB Cyber Clinic untuk membalas atau berkonsultasi dengan Mentor &amp; Cyber Guardian.</div></div>
            <a href="login.html" class="btn btn--navy btn--sm">Masuk ke Platform</a>
          </div>` : (isLocked ? `
          <div class="card" style="padding:16px 20px;background:var(--color-red-soft);border-color:var(--color-red-border);color:var(--color-red);font-weight:600;font-size:var(--text-md);">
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
      const sortSel = document.getElementById('forum-reply-sort');
      if (sortSel) sortSel.addEventListener('change', () => { replySort = sortSel.value; render(); });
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
      const repModal = document.getElementById('modal-report-forum');
      root.querySelectorAll('[data-open-report]').forEach(b => b.addEventListener('click', () => repModal && repModal.classList.add('is-open')));
      const delModal = document.getElementById('modal-delete-forum');
      const openDel = document.getElementById('btn-open-del-forum');
      if (openDel && delModal) openDel.addEventListener('click', () => delModal.classList.add('is-open'));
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

    // Bind Report & Delete Moderation modals once
    const repModal = document.getElementById('modal-report-forum');
    const closeRep = () => repModal && repModal.classList.remove('is-open');
    ['close-report-forum', 'cancel-report-forum'].forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener('click', closeRep); });
    const repForm = document.getElementById('form-report-forum');
    if (repForm) repForm.addEventListener('submit', (e) => { e.preventDefault(); closeRep(); repForm.reset(); window.ICC_STATE.showToast('Laporan dikirim ke antrean Moderasi Super Admin'); });

    const delModal = document.getElementById('modal-delete-forum');
    const closeDel = () => delModal && delModal.classList.remove('is-open');
    ['close-delete-forum', 'cancel-delete-forum'].forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener('click', closeDel); });
    const delForm = document.getElementById('form-delete-forum');
    if (delForm) delForm.addEventListener('submit', (e) => { e.preventDefault(); closeDel(); window.ICC_STATE.showToast('Konten dihapus oleh Moderasi Super Admin (tercatat di log)'); });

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
