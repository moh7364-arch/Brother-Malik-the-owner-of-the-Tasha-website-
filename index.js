window.addEventListener('DOMContentLoaded', () => {
  const featuredGrid = document.getElementById('featuredGrid');
  const featured = getProperties().filter(item => item.featured).slice(0,6);
  featuredGrid.innerHTML = featured.map(item => `
    <article class="card">
      <div class="card-image-wrap">
        <img class="card-image" src="${item.image}" alt="${item.name}">
        <div class="badge-row"><span class="badge">${item.type}</span>${item.offer ? '<span class="badge accent">عرض</span>' : ''}</div>
      </div>
      <div class="card-body">
        <div class="card-title-row"><div><h3>${item.name}</h3><div class="card-city">${item.city}</div></div><div class="price">${formatCurrency(item.price)}</div></div>
        <div class="meta-list"><span class="meta-item">${item.guests} أشخاص</span><span class="meta-item">⭐ ${item.rating}</span><span class="meta-item">${item.pool ? 'مسبح خاص' : 'بدون مسبح'}</span></div>
        <p class="card-desc">${item.description}</p>
        <div class="card-actions">
          <a class="btn btn-primary" href="property.html?id=${item.id}">عرض التفاصيل</a>
          <button class="btn btn-secondary" data-favorite-home="${item.id}">${getFavorites().includes(item.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}</button>
        </div>
      </div>
    </article>
  `).join('');

  document.getElementById('quickSearchForm').addEventListener('submit', e => {
    e.preventDefault();
    const city = document.getElementById('quickCity').value;
    const budget = document.getElementById('quickBudget').value;
    const guests = document.getElementById('quickGuests').value;
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (budget) params.set('budget', budget);
    if (guests) params.set('guests', guests);
    location.href = `properties.html?${params.toString()}`;
  });

  document.querySelectorAll('[data-favorite-home]').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleFavorite(Number(btn.dataset.favoriteHome));
      updateCounters();
      location.reload();
    });
  });

  const aiPrompt = document.getElementById('aiPrompt');
  const aiResult = document.getElementById('aiResult');
  document.querySelectorAll('.sample-chip').forEach(btn => btn.addEventListener('click', () => aiPrompt.value = btn.textContent.trim()));
  document.getElementById('runAiBtn').addEventListener('click', () => {
    const prompt = aiPrompt.value.trim();
    if (!prompt) {
      aiResult.innerHTML = '<div class="empty-state">اكتب طلبك أولًا ليتم تحليل الاحتياج.</div>';
      return;
    }
    renderAiResult(aiResult, prompt);
  });
});
