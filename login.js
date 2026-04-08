window.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const msg = document.getElementById('loginMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    const role = fd.get('role');
    setRole(role);
    msg.innerHTML = `<div class="notice">تم حفظ نوع الحساب: <strong>${role === 'owner' ? 'مالك عقار' : 'عميل'}</strong>. سيتم توجيهك الآن.</div>`;
    setTimeout(() => {
      location.href = role === 'owner' ? 'owner-dashboard.html' : 'properties.html';
    }, 900);
  });
});
