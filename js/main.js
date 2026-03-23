/* ─────────────────────────────────────────────
   main.js  —  Shared UI interactions for PawFarm
   ───────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Sidebar toggle (mobile) ── */
  const sidebar        = document.getElementById('sidebar');
  const sidebarClose   = document.getElementById('sidebarClose');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const hamburger      = document.getElementById('hamburger');

  let _scrollY = 0; // remember scroll position when sidebar opens

  function openSidebar() {
    _scrollY = window.scrollY;
    sidebar?.classList.add('open');
    sidebarOverlay?.classList.add('open');
    // position:fixed is the only reliable scroll-lock for iOS Safari
    document.body.style.position   = 'fixed';
    document.body.style.top        = `-${_scrollY}px`;
    document.body.style.left       = '0';
    document.body.style.right      = '0';
    document.body.style.overflow   = 'hidden';
  }

  function closeSidebar() {
    sidebar?.classList.remove('open');
    sidebarOverlay?.classList.remove('open');
    // remove the lock and restore the exact scroll position
    document.body.style.position = '';
    document.body.style.top      = '';
    document.body.style.left     = '';
    document.body.style.right    = '';
    document.body.style.overflow = '';
    window.scrollTo(0, _scrollY);
  }

  hamburger?.addEventListener('click', openSidebar);
  sidebarClose?.addEventListener('click', closeSidebar);
  sidebarOverlay?.addEventListener('click', closeSidebar);

  /* ── Notification dropdown ── */
  const notifBtn      = document.getElementById('notifBtn');
  const notifDropdown = document.getElementById('notifDropdown');
  const profileBtn    = document.getElementById('profileBtn');
  const profileDropdown = document.getElementById('profileDropdown');

  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown?.classList.toggle('open');
    profileDropdown?.classList.remove('open');
  });

  profileBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    profileDropdown?.classList.toggle('open');
    notifDropdown?.classList.remove('open');
  });

  document.addEventListener('click', () => {
    notifDropdown?.classList.remove('open');
    profileDropdown?.classList.remove('open');
  });

  /* ── Active nav link ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  /* ── Fade-up animation on stat cards ── */
  document.querySelectorAll('.stat-card').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.07}s`;
    el.classList.add('fade-up');
  });

});
