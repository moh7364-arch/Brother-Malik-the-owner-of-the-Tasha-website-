function qs(selector){ return document.querySelector(selector); }
function qsa(selector){ return [...document.querySelectorAll(selector)]; }
function setupMobileNav(){
  const btn = qs('#mobileToggle');
  const nav = qs('#mainNav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => nav.classList.toggle('open'));
}
function updateCounters(){
  qsa('[data-favorites-count]').forEach(node => node.textContent = getFavorites().length);
  qsa('[data-bookings-count]').forEach(node => node.textContent = getBookings().length);
}
function highlightCurrentNav(){
  const path = location.pathname.split('/').pop() || 'index.html';
  qsa('[data-nav]').forEach(link => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });
}
function renderAiResult(container, prompt){
  const result = runAiRecommendation(prompt);
  container.innerHTML = `
    <h3>${result.title}</h3>
    <p>${result.summary}</p>
    <div style="display:grid;gap:12px;margin-top:16px;">
      ${result.matches.map(item => `
        <div class="panel" style="padding:16px;border-radius:18px;">
          <div class="row-between"><strong>${item.name}</strong><span class="price">${formatCurrency(item.price)}</span></div>
          <div class="meta-list" style="margin:10px 0 0"><span class="meta-item">${item.city}</span></div>
          <ul>
            ${item.reason.map(reason => `<li>${reason}</li>`).join('')}
          </ul>
          <a class="btn btn-small btn-secondary" href="property.html?id=${item.id}">عرض التفاصيل</a>
        </div>
      `).join('')}
    </div>
  `;
}
window.addEventListener('DOMContentLoaded', () => {
  setupMobileNav();
  updateCounters();
  highlightCurrentNav();
});
