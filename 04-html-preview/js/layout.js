/* ==========================================================================
   ITB Cyber Clinic — Shared Layout Renderer
   Navbar (Guest / Logged-In), Notification Popover, Mobile Drawer, Footer,
   and Minimizable Floating Role Switcher Dock
   ========================================================================== */

(function () {
  const NAV_ITEMS = [
    { id: 'home', label: 'HOME', href: 'index.html' },
    { id: 'materi', label: 'MATERI', href: 'materi.html' },
    { id: 'kelas', label: 'KELAS', href: 'kelas.html' },
    { id: 'forum', label: 'FORUM', href: 'forum.html' },
    { id: 'artikel', label: 'ARTIKEL', href: 'artikel.html' }
  ];

  const PREVIEW_PAGES = [
    { id: 'home', label: 'Landing', href: 'index.html' },
    { id: 'login', label: 'Login', href: 'login.html' },
    { id: 'aktivasi', label: 'Aktivasi', href: 'aktivasi.html' },
    { id: 'lupa-password', label: 'Reset PW', href: 'lupa-password.html' },
    { id: 'materi', label: 'Materi', href: 'materi.html' },
    { id: 'materi-detail', label: 'Viewer Materi', href: 'materi-detail.html' },
    { id: 'kelas', label: 'Kelas', href: 'kelas.html' },
    { id: 'kelas-detail', label: 'Ruang Kelas', href: 'kelas-detail.html' },
    { id: 'kuis', label: 'Kuis', href: 'kuis.html' },
    { id: 'forum', label: 'Forum', href: 'forum.html' },
    { id: 'forum-detail', label: 'Detail Forum', href: 'forum-detail.html' },
    { id: 'artikel', label: 'Artikel', href: 'artikel.html' },
    { id: 'artikel-detail', label: 'Detail Artikel', href: 'artikel-detail.html' },
    { id: 'profil', label: 'Profil (5 Role)', href: 'profil.html' },
    { id: 'notifikasi', label: 'Notifikasi', href: 'notifikasi.html' }
  ];

  let popoverTab = 'all';

  function renderNavbar() {
    const mount = document.getElementById('icc-navbar');
    if (!mount) return;

    const activeNav = document.body.dataset.nav || '';
    const role = window.ICC_STATE.getRole();
    const unread = window.ICC_STATE.getUnreadCount();

    const navLinksHtml = NAV_ITEMS.map(item => `
      <a href="${item.href}" class="navbar__link ${activeNav === item.id ? 'is-active' : ''}">${item.label}</a>
    `).join('');

    const actionsHtml = role.loggedIn
      ? `
        <div class="notif-wrapper">
          <button type="button" class="icon-btn" id="icc-bell-btn" aria-label="Notifikasi" aria-expanded="false">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            ${unread > 0 ? `<span class="notif-count" id="icc-bell-count">${unread}</span>` : ''}
          </button>
          <div class="notif-popover" id="icc-notif-popover" role="dialog" aria-label="Daftar Notifikasi">
            ${buildPopoverInner()}
          </div>
        </div>
        <div class="user-menu-wrapper">
          <button type="button" class="user-chip" id="icc-user-btn" aria-haspopup="menu" aria-expanded="false" title="Menu Akun &amp; Profil">
            <span class="user-chip__avatar">${role.user.initials}</span>
            <span class="user-chip__meta">
              <span class="user-chip__name">${role.user.name}</span>
              <span class="user-chip__role">${role.shortLabel}</span>
            </span>
            <span class="user-chip__caret" aria-hidden="true">▾</span>
          </button>
          <div class="user-dropdown" id="icc-user-dropdown" role="menu">
            <div class="user-dropdown__head">
              <span class="user-chip__avatar">${role.user.initials}</span>
              <div>
                <div class="user-dropdown__name">${role.user.name}</div>
                <div class="user-dropdown__email">${role.user.email}</div>
              </div>
            </div>
            <div class="user-dropdown__divider"></div>
            <a href="profil.html" class="user-dropdown__item" role="menuitem">Profil &amp; Pengaturan Akun</a>
            <a href="profil.html?tab=${encodeURIComponent(role.primarySubTab || 'dasar')}" class="user-dropdown__item" role="menuitem">${role.primarySubLabel || 'Aktivitas Saya'}</a>
            ${role.id === 'admin' ? '<a href="profil.html?tab=admin-master" class="user-dropdown__item" role="menuitem">Master Data &amp; Pengaturan</a>' : ''}
            <a href="notifikasi.html" class="user-dropdown__item" role="menuitem">Pusat Notifikasi ${unread > 0 ? `(${unread} Baru)` : ''}</a>
            <div class="user-dropdown__divider"></div>
            <button type="button" class="user-dropdown__item user-dropdown__item--danger" id="icc-desktop-logout" role="menuitem">↪ Keluar dari Akun (Logout)</button>
          </div>
        </div>
      `
      : `
        <a href="login.html" class="btn btn--navy btn--sm">Masuk</a>
      `;

    mount.innerHTML = `
      <header class="navbar">
        <div class="container navbar__inner">
          <a href="index.html" class="navbar__brand" aria-label="ITB Cyber Clinic Beranda">
            <img src="assets/BrandLogo.png" alt="ITB Cyber Clinic">
          </a>
          <nav class="navbar__nav" aria-label="Navigasi Utama">
            ${navLinksHtml}
          </nav>
          <div class="navbar__actions">
            ${actionsHtml}
            <button type="button" class="navbar__burger" id="icc-burger-btn" aria-label="Buka Menu" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div class="mobile-drawer" id="icc-mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer__panel">
          ${NAV_ITEMS.map(item => `
            <a href="${item.href}" class="mobile-drawer__link ${activeNav === item.id ? 'is-active' : ''}">${item.label}</a>
          `).join('')}
          <div class="mobile-drawer__divider"></div>
          ${role.loggedIn
            ? `
              <a href="profil.html" class="mobile-drawer__link">Profil Saya <span class="role-badge ${role.badgeClass}">${role.shortLabel}</span></a>
              <a href="notifikasi.html" class="mobile-drawer__link">Pusat Notifikasi ${unread > 0 ? `<span class="pill-badge pill-badge--blue">${unread} Baru</span>` : ''}</a>
              <button type="button" class="btn btn--outline btn--full" id="icc-mobile-logout">Keluar (Mode Guest)</button>
            `
            : `
              <a href="login.html" class="btn btn--navy btn--full">Masuk ke Platform</a>
            `
          }
        </div>
      </div>
    `;

    bindNavbarEvents();
  }

  function buildPopoverInner() {
    const all = window.ICC_STATE.getNotifications();
    const unread = all.filter(n => n.unread);
    const visible = (popoverTab === 'unread' ? unread : all).slice(0, 4);

    return `
      <div class="notif-popover__head">
        <span class="notif-popover__title">Notifikasi ${unread.length > 0 ? `(${unread.length} Baru)` : ''}</span>
        <button type="button" class="link-btn" id="icc-pop-mark-all">Tandai semua dibaca</button>
      </div>
      <div class="notif-popover__tabs">
        <button type="button" class="filter-pill ${popoverTab === 'all' ? 'is-active' : ''}" data-pop-tab="all">Semua (${all.length})</button>
        <button type="button" class="filter-pill ${popoverTab === 'unread' ? 'is-active' : ''}" data-pop-tab="unread">Belum Dibaca (${unread.length})</button>
      </div>
      <div class="notif-popover__list">
        ${visible.length === 0
          ? `<p class="text-muted" style="font-size:0.82rem;text-align:center;padding:18px 8px;">Semua notifikasi sudah dibaca.</p>`
          : visible.map(n => `
            <div class="notif-item ${n.unread ? 'is-unread' : ''}" data-notif-id="${n.id}" data-href="${n.actionHref}">
              <span class="notif-item__dot"></span>
              <div class="notif-item__body">
                <div class="notif-item__meta">
                  <span class="notif-item__cat">${n.tag}</span>
                  <span class="notif-item__time">${n.time}</span>
                </div>
                <div class="notif-item__text">${n.text}</div>
              </div>
            </div>
          `).join('')
        }
      </div>
      <div class="notif-popover__foot">
        <a href="notifikasi.html">Lihat Semua Notifikasi →</a>
      </div>
    `;
  }

  function bindNavbarEvents() {
    const bellBtn = document.getElementById('icc-bell-btn');
    const popover = document.getElementById('icc-notif-popover');
    const userBtn = document.getElementById('icc-user-btn');
    const userDropdown = document.getElementById('icc-user-dropdown');
    const desktopLogout = document.getElementById('icc-desktop-logout');
    const burgerBtn = document.getElementById('icc-burger-btn');
    const drawer = document.getElementById('icc-mobile-drawer');
    const mobileLogout = document.getElementById('icc-mobile-logout');

    if (userBtn && userDropdown) {
      userBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (popover) popover.classList.remove('is-open');
        const isOpen = userDropdown.classList.toggle('is-open');
        userBtn.setAttribute('aria-expanded', String(isOpen));
      });
      userDropdown.addEventListener('click', (e) => e.stopPropagation());
    }

    if (desktopLogout) {
      desktopLogout.addEventListener('click', () => {
        window.ICC_STATE.setRoleId('guest');
        window.ICC_STATE.showToast('Berhasil keluar — beralih ke mode Guest (Umum)');
      });
    }

    if (bellBtn && popover) {
      bellBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = popover.classList.toggle('is-open');
        bellBtn.setAttribute('aria-expanded', String(isOpen));
      });

      popover.addEventListener('click', (e) => {
        e.stopPropagation();
        const tabBtn = e.target.closest('[data-pop-tab]');
        if (tabBtn) {
          popoverTab = tabBtn.dataset.popTab;
          popover.innerHTML = buildPopoverInner();
          return;
        }
        if (e.target.id === 'icc-pop-mark-all') {
          window.ICC_STATE.markAllRead();
          return;
        }
        const item = e.target.closest('.notif-item');
        if (item) {
          window.ICC_STATE.markOneRead(item.dataset.notifId);
          window.location.href = item.dataset.href;
        }
      });
    }

    if (burgerBtn && drawer) {
      burgerBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('is-open');
        burgerBtn.setAttribute('aria-expanded', String(isOpen));
        drawer.setAttribute('aria-hidden', String(!isOpen));
      });
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer || e.target.closest('a')) {
          drawer.classList.remove('is-open');
          burgerBtn.setAttribute('aria-expanded', 'false');
          drawer.setAttribute('aria-hidden', 'true');
        }
      });
    }

    if (mobileLogout) {
      mobileLogout.addEventListener('click', () => {
        window.ICC_STATE.setRoleId('guest');
        window.ICC_STATE.showToast('Beralih ke mode Guest (Umum)');
      });
    }
  }

  document.addEventListener('click', () => {
    const popover = document.getElementById('icc-notif-popover');
    const bellBtn = document.getElementById('icc-bell-btn');
    const userDropdown = document.getElementById('icc-user-dropdown');
    const userBtn = document.getElementById('icc-user-btn');
    if (popover && popover.classList.contains('is-open')) {
      popover.classList.remove('is-open');
      if (bellBtn) bellBtn.setAttribute('aria-expanded', 'false');
    }
    if (userDropdown && userDropdown.classList.contains('is-open')) {
      userDropdown.classList.remove('is-open');
      if (userBtn) userBtn.setAttribute('aria-expanded', 'false');
    }
  });

  function renderFooter() {
    const mount = document.getElementById('icc-footer');
    if (!mount) return;

    mount.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer__grid">
            <div>
              <img src="assets/logo-footer-white.png" alt="ITB Cyber Clinic" class="footer__logo">
              <p class="footer__desc">
                Platform pembelajaran, konsultasi, dan assessment keamanan siber bagi pelaku UMKM Indonesia bersama Cyber Guardian STEI ITB &amp; The Asia Foundation.
              </p>
            </div>
            <div>
              <h3 class="footer__heading">Platform</h3>
              <ul class="footer__links">
                <li><a href="materi.html">Pusat Materi (PDF &amp; Video)</a></li>
                <li><a href="kelas.html">Kelas &amp; Assessment</a></li>
                <li><a href="forum.html">Forum Diskusi Mentor</a></li>
                <li><a href="artikel.html">Artikel &amp; Berita</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer__heading">Program &amp; Aktor</h3>
              <ul class="footer__links">
                <li><a href="login.html">Pelaku UMKM</a></li>
                <li><a href="kelas.html">Mentor &amp; Cyber Guardian</a></li>
                <li><a href="artikel.html">Content Creator</a></li>
                <li><a href="index.html">STEI ITB × The Asia Foundation</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer__heading">Bantuan &amp; Kebijakan</h3>
              <ul class="footer__links">
                <li><a href="aktivasi.html">Panduan Akses &amp; Aktivasi Akun</a></li>
                <li><a href="lupa-password.html">Reset Password (WhatsApp)</a></li>
                <li><a href="profil.html">Pengaturan Profil &amp; Notifikasi</a></li>
                <li><a href="login.html">Hubungi Admin Klinik</a></li>
              </ul>
            </div>
          </div>
          <div class="footer__bottom">
            <span>© 2026 ITB Cyber Clinic — STEI ITB × The Asia Foundation. Seluruh hak cipta dilindungi.</span>
            <div class="footer__socials">
              <a href="#top" class="footer__social-pill">YouTube</a>
              <a href="#top" class="footer__social-pill">Instagram</a>
              <a href="#top" class="footer__social-pill">STEI ITB</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  function renderPreviewDock() {
    let mount = document.getElementById('icc-preview-dock');
    if (!mount) {
      mount = document.createElement('aside');
      mount.id = 'icc-preview-dock';
      mount.className = 'preview-dock';
      mount.setAttribute('aria-label', 'Kontrol Preview Demo');
      document.body.appendChild(mount);
    }

    const minimized = window.ICC_STATE.isDockMinimized();
    const activeRole = window.ICC_STATE.getRole();
    const activePage = document.body.dataset.page || 'home';

    const buildFeedbackUrl = () => {
      const pageMeta = PREVIEW_PAGES.find(p => p.id === activePage);
      const pageLabel = pageMeta ? pageMeta.label : activePage;
      const w = window.innerWidth;
      const vpLabel = w >= 1024 ? 'Desktop' : (w >= 640 ? 'Tablet' : 'Mobile');
      const params = new URLSearchParams({
        template: 'revisi-ui.yml',
        title: `[Revisi UI] ${pageLabel} (${activeRole.shortLabel}) — `,
        halaman: `${pageLabel} — ${window.location.href}`,
        role: activeRole.label,
        viewport: `${vpLabel} (${w}x${window.innerHeight}px)`
      });
      return `https://github.com/arzmycre29/ICC-Project/issues/new?${params.toString()}`;
    };

    if (minimized) {
      mount.innerHTML = `
        <div class="preview-dock__fab-group">
          <a href="${buildFeedbackUrl()}" target="_blank" rel="noopener noreferrer" class="preview-dock__fab preview-dock__fab--revisi" id="icc-feedback-fab" title="Ajukan Revisi / Komen Halaman Ini">
            <span>+ Revisi</span>
          </a>
          <button type="button" class="preview-dock__fab" id="icc-dock-expand" title="Buka Preview Role Switcher">
            <span class="preview-dock__pulse"></span>
            <span>Preview: ${activeRole.shortLabel}</span>
          </button>
        </div>
      `;
      const feedbackFab = document.getElementById('icc-feedback-fab');
      if (feedbackFab) {
        feedbackFab.addEventListener('click', () => {
          feedbackFab.href = buildFeedbackUrl();
        });
      }
      document.getElementById('icc-dock-expand').addEventListener('click', () => {
        window.ICC_STATE.setDockMinimized(false);
        renderPreviewDock();
      });
      return;
    }

    const roleButtons = Object.values(window.ICC_DATA.roles).map(r => `
      <button type="button" class="preview-role-btn ${r.id === activeRole.id ? 'is-active' : ''}" data-switch-role="${r.id}">
        ${r.shortLabel}
      </button>
    `).join('');

    const pageLinks = PREVIEW_PAGES.map(p => `
      <a href="${p.href}" class="preview-page-link ${p.id === activePage ? 'is-active' : ''}">${p.label}</a>
    `).join('');

    mount.innerHTML = `
      <div class="preview-dock__panel">
        <div class="preview-dock__header">
          <span class="preview-dock__title">
            <span class="preview-dock__pulse"></span>
            Preview Mode (6 Roles)
          </span>
          <button type="button" class="preview-dock__min" id="icc-dock-minimize" title="Minimize Preview Bar" aria-label="Minimize Preview Bar">−</button>
        </div>
        <div class="preview-dock__body">
          <div>
            <div class="preview-dock__label">Simulasi Role Aktif</div>
            <div class="preview-dock__roles" style="margin-top:6px;">
              ${roleButtons}
            </div>
          </div>
          <div>
            <div class="preview-dock__label">Pindah Halaman Cepat</div>
            <div class="preview-dock__pages" style="margin-top:6px;">
              ${pageLinks}
            </div>
          </div>
          <div class="preview-dock__feedback">
            <a href="${buildFeedbackUrl()}" target="_blank" rel="noopener noreferrer" class="preview-feedback-btn" id="icc-feedback-link" title="Catat penyesuaian untuk halaman dan role aktif di GitHub Issues">
              + Ajukan Revisi Halaman Ini
            </a>
            <a href="https://github.com/arzmycre29/ICC-Project/issues" target="_blank" rel="noopener noreferrer" class="preview-issues-link" title="Lihat seluruh daftar revisi">
              Issues
            </a>
          </div>
        </div>
      </div>
    `;

    const feedbackLink = document.getElementById('icc-feedback-link');
    if (feedbackLink) {
      feedbackLink.addEventListener('click', () => {
        feedbackLink.href = buildFeedbackUrl();
      });
    }

    document.getElementById('icc-dock-minimize').addEventListener('click', () => {
      window.ICC_STATE.setDockMinimized(true);
      renderPreviewDock();
    });

    mount.querySelectorAll('[data-switch-role]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextRole = btn.dataset.switchRole;
        window.ICC_STATE.setRoleId(nextRole);
        const roleObj = window.ICC_DATA.roles[nextRole];
        window.ICC_STATE.showToast(`Mode preview: ${roleObj.label}`);
      });
    });
  }

  function initLayout() {
    renderNavbar();
    renderFooter();
    renderPreviewDock();
  }

  window.addEventListener('DOMContentLoaded', initLayout);
  window.addEventListener('icc:statechange', () => {
    renderNavbar();
    renderPreviewDock();
  });
  window.addEventListener('icc:notifchange', () => {
    renderNavbar();
  });
})();
