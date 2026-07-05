// Poojaghar UI/UX Prototype — simple screen router
document.addEventListener('DOMContentLoaded', () => {
  const navButtons = document.querySelectorAll('[data-nav]');
  const bottomNavItems = document.querySelectorAll('.nav-item');

  function goTo(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(`screen-${screenId}`);
    if (target) target.classList.add('active');

    bottomNavItems.forEach(item => {
      item.classList.toggle('active', item.dataset.nav === screenId);
    });
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => goTo(btn.dataset.nav));
  });

  // Demo interactivity: booking button feedback
  document.querySelectorAll('.book-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = 'Requested ✓';
      btn.disabled = true;
      btn.style.opacity = '0.6';
    });
  });

  // Demo interactivity: samagri checklist persistence within session
  document.querySelectorAll('.samagri-list input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', (e) => {
      e.target.parentElement.style.opacity = e.target.checked ? '0.5' : '1';
      e.target.parentElement.style.textDecoration = e.target.checked ? 'line-through' : 'none';
    });
  });
});
