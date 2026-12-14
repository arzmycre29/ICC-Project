/* ==========================================================================
   ITB Cyber Clinic — Client-Side Prototype State (localStorage)
   Manages active role (Guest + 5 Roles), notifications, and preview dock state
   ========================================================================== */

(function () {
  const ROLE_KEY = 'icc_preview_role';
  const NOTIF_KEY = 'icc_preview_notifs';
  const DOCK_KEY = 'icc_preview_dock_minimized';
  const MASTER_KEY = 'icc_preview_master_data';
  const ACCOUNTS_KEY = 'icc_preview_accounts';
  const CLASSES_KEY = 'icc_preview_classes';
  const QUIZZES_KEY = 'icc_preview_quizzes';
  const PROGRESS_KEY = 'icc_preview_learning_progress';
  const MATERI_KEY = 'icc_preview_materi';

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

  function getMasterData() {
    try {
      const raw = localStorage.getItem(MASTER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.forumCategories)) {
          if (!Array.isArray(parsed.heroSlides)) {
            parsed.heroSlides = JSON.parse(JSON.stringify(window.ICC_DATA.defaultMasterData.heroSlides));
          }
          return parsed;
        }
      }
    } catch (_) {
      // fallback to default
    }
    return JSON.parse(JSON.stringify(window.ICC_DATA.defaultMasterData));
  }

  function saveMasterData(data) {
    localStorage.setItem(MASTER_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('icc:masterchange', { detail: { data } }));
  }

  function resetMasterData() {
    const fresh = JSON.parse(JSON.stringify(window.ICC_DATA.defaultMasterData));
    saveMasterData(fresh);
    showToast('Master data dikembalikan ke pengaturan awal');
    return fresh;
  }

  function getAccounts() {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(window.ICC_DATA.accounts || []));
  }

  function saveAccounts(list) {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('icc:accountschange', { detail: { list } }));
  }

  function getMateriList() {
    try {
      const raw = localStorage.getItem(MATERI_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(window.ICC_DATA.materi || []));
  }

  function saveMateriList(list) {
    localStorage.setItem(MATERI_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('icc:learningchange', { detail: { materi: list } }));
  }

  function getClasses() {
    try {
      const raw = localStorage.getItem(CLASSES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(window.ICC_DATA.classes || []));
  }

  function saveClasses(list) {
    localStorage.setItem(CLASSES_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('icc:learningchange', { detail: { classes: list } }));
  }

  function getQuizzes() {
    try {
      const raw = localStorage.getItem(QUIZZES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(window.ICC_DATA.quizzes || {}));
  }

  function saveQuizzes(map) {
    localStorage.setItem(QUIZZES_KEY, JSON.stringify(map));
    window.dispatchEvent(new CustomEvent('icc:learningchange', { detail: { quizzes: map } }));
  }

  function getDefaultProgress() {
    return {
      completedModules: {
        'cls-1': ['m1', 'm4', 'm2'],
        'cls-2': ['m3', 'm5', 'm6']
      },
      quizScores: {
        q1: { score: 90, passed: true, date: 'Kemarin, 15:40', correct: 4, total: 4 },
        q3: { score: 95, passed: true, date: '2 hari lalu, 16:10', correct: 4, total: 4 }
      },
      logs: JSON.parse(JSON.stringify((window.ICC_DATA.studentLogs && window.ICC_DATA.studentLogs.u1) || []))
    };
  }

  function getProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.completedModules) return parsed;
      }
    } catch (_) {}
    return getDefaultProgress();
  }

  function saveProgress(prog) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(prog));
    window.dispatchEvent(new CustomEvent('icc:learningchange', { detail: { progress: prog } }));
  }

  function isModuleCompleted(classId, moduleId, type) {
    const prog = getProgress();
    if (type === 'Kuis') return Boolean(prog.quizScores && prog.quizScores[moduleId]);
    const list = (prog.completedModules && prog.completedModules[classId]) || [];
    return list.includes(moduleId);
  }

  function toggleModuleComplete(classId, moduleId, moduleTitle, format) {
    const prog = getProgress();
    if (!prog.completedModules[classId]) prog.completedModules[classId] = [];
    const idx = prog.completedModules[classId].indexOf(moduleId);
    let completed = false;
    if (idx === -1) {
      prog.completedModules[classId].push(moduleId);
      completed = true;
      prog.logs.unshift({
        time: 'Baru saja',
        type: format || 'Materi',
        title: moduleTitle || moduleId,
        status: format === 'Video' ? 'Selesai Ditonton' : 'Diunduh & Selesai'
      });
    } else {
      prog.completedModules[classId].splice(idx, 1);
      completed = false;
    }
    saveProgress(prog);
    return completed;
  }

  function recordQuizResult(classId, quizId, quizTitle, score, passed, correct, total) {
    const prog = getProgress();
    if (!prog.quizScores) prog.quizScores = {};
    prog.quizScores[quizId] = {
      score,
      passed,
      correct,
      total,
      date: 'Baru saja'
    };
    prog.logs.unshift({
      time: 'Baru saja',
      type: 'Kuis',
      title: quizTitle || quizId,
      status: `${passed ? 'Lulus' : 'Perlu Mengulang'} • Skor ${score}/100`
    });
    saveProgress(prog);
    return prog;
  }

  function computeClassProgress(cls) {
    const allModules = (cls.chapters || []).reduce((acc, ch) => acc.concat(ch.modules || []), []);
    if (!allModules.length) return { percent: 0, done: 0, total: 0 };
    const done = allModules.filter(m => isModuleCompleted(cls.id, m.quizId || m.id, m.type)).length;
    return {
      percent: Math.round((done / allModules.length) * 100),
      done,
      total: allModules.length
    };
  }

  function normalizeWaDigits(phone) {
    const digits = String(phone || '').replace(/\D+/g, '');
    if (!digits) return '';
    if (digits.startsWith('0')) return '62' + digits.slice(1);
    if (digits.startsWith('62')) return digits;
    if (digits.startsWith('8')) return '62' + digits;
    return digits;
  }

  function formatWaUrl(phone, message) {
    const digits = normalizeWaDigits(phone);
    if (!digits) return 'https://wa.me/';
    return `https://wa.me/${digits}?text=${encodeURIComponent(message || '')}`;
  }

  function buildWaInviteMessage(acc) {
    const roleObj = window.ICC_DATA.roles[acc.role] || window.ICC_DATA.roles.umkm;
    const baseUrl = window.location.href.replace(/[^/]*$/, '');
    const activateLink = `${baseUrl}aktivasi.html?phone=${encodeURIComponent(acc.phone || '')}&role=${encodeURIComponent(acc.role || 'umkm')}`;
    const isReset = acc.status === 'Aktif';
    if (isReset) {
      return `Halo ${acc.name},\nAdmin ITB Cyber Clinic (STEI ITB) mengirimkan tautan bantuan akses/reset password untuk akun ${roleObj.shortLabel} (${acc.unit}) dengan nomor HP ${acc.phone}.\n\nSilakan atur ulang password Anda melalui tautan berikut:\n${activateLink}\n\nTerima kasih,\nTim ITB Cyber Clinic`;
    }
    return `Halo ${acc.name},\nAkun ITB Cyber Clinic Anda sebagai ${roleObj.shortLabel} (${acc.unit}) telah dibuatkan oleh Admin STEI ITB.\n\nNomor HP Terdaftar: ${acc.phone}\nSilakan aktivasi akun & buat password awal melalui tautan berikut:\n${activateLink}\n\nTerima kasih,\nTim ITB Cyber Clinic`;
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
    getMasterData,
    saveMasterData,
    resetMasterData,
    getAccounts,
    saveAccounts,
    getMateriList,
    saveMateriList,
    getClasses,
    saveClasses,
    getQuizzes,
    saveQuizzes,
    getProgress,
    saveProgress,
    isModuleCompleted,
    toggleModuleComplete,
    recordQuizResult,
    computeClassProgress,
    normalizeWaDigits,
    formatWaUrl,
    buildWaInviteMessage,
    showToast
  };
})();
