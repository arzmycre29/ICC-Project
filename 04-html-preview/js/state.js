/* ==========================================================================
   ITB Cyber Clinic — Client-Side Prototype State (localStorage)
   Manages active role (Guest + 5 Roles), notifications, and preview dock state
   ========================================================================== */

(function () {
  const ROLE_KEY = 'icc_preview_role';
  const NOTIF_KEY = 'icc_preview_notifs';
  const DOCK_KEY = 'icc_preview_dock_minimized';

  function getRoleId() {
    const saved = localStorage.getItem(ROLE_KEY);
    if (saved && window.ICC_DATA.roles[saved]) return saved;
    // Default logged-in on profil/notifikasi pages so reviewer sees the page immediately
    const page = document.body.dataset.page;
    if (page === 'profil' || page === 'notifikasi') return 'umkm';
    return 'guest';
  }

  function setRoleId(roleId) {
    if (!window.ICC_DATA.roles[roleId]) return;
    localStorage.setItem(ROLE_KEY, roleId);
    window.dispatchEvent(new CustomEvent('icc:statechange', { detail: { roleId } }));
  }

  function getRole() {
    return window.ICC_DATA.roles[getRoleId()];
  }

  function getNotifications() {
    try {
      const raw = localStorage.getItem(NOTIF_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {
      // fallback to default
    }
    return window.ICC_DATA.defaultNotifications.map(n => ({ ...n }));
  }

  function saveNotifications(list) {
    localStorage.setItem(NOTIF_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('icc:notifchange', { detail: { list } }));
  }

  function markAllRead() {
    const updated = getNotifications().map(n => ({ ...n, unread: false }));
    saveNotifications(updated);
    showToast('Semua notifikasi ditandai sudah dibaca');
  }

  function markOneRead(id) {
    const updated = getNotifications().map(n => n.id === id ? { ...n, unread: false } : n);
    saveNotifications(updated);
  }

  function resetNotifications() {
    saveNotifications(window.ICC_DATA.defaultNotifications.map(n => ({ ...n })));
  }

  function getUnreadCount() {
    return getNotifications().filter(n => n.unread).length;
  }

  function isDockMinimized() {
    const saved = localStorage.getItem(DOCK_KEY);
    return saved === null ? true : saved === 'true';
  }

  function setDockMinimized(val) {
    localStorage.setItem(DOCK_KEY, String(Boolean(val)));
  }

  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById('icc-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'icc-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.innerHTML = `<span class="toast__dot"></span><span>${message}</span>`;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2800);
  }

  window.ICC_STATE = {
    getRoleId,
    setRoleId,
    getRole,
    getNotifications,
    markAllRead,
    markOneRead,
    resetNotifications,
    getUnreadCount,
    isDockMinimized,
    setDockMinimized,
    showToast
  };
})();
