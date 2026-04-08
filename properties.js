function createCard(item){
  const isFavorite = getFavorites().includes(item.id);
  return `
    <article class="card">
      <div class="card-image-wrap">
        <img class="card-image" src="${item.image}" alt="${item.name}">
        <div class="badge-row"><span class="badge">${item.type}</span>${item.offer ? '<span class="badge accent">خصم</span>' : ''}</div>
        <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-favorite="${item.id}">${isFavorite ? '♥' : '♡'}</button>
      </div>
      <div class="card-body">
        <div class="card-title-row"><div><h3>${item.name}</h3><div class="card-city">${item.city}</div></div><div class="price">${formatCurrency(item.price)}${item.oldPrice ? `<small>${formatCurrency(item.oldPrice)}</small>` : ''}</div></div>
        <div class="meta-list"><span class="meta-item">${item.guests} أشخاص</span><span class="meta-item">⭐ ${item.rating}</span><span class="meta-item">${item.area}</span></div>
        <p class="card-desc">${item.description}</p>
        <div class="tag-row">${item.categoryTags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
        <div class="card-actions" style="margin-top:12px;">
          <a class="btn btn-primary" href="property.html?id=${item.id}">عرض التفاصيل</a>
          <a class="btn btn-secondary" href="property.html?id=${item.id}#bookingBox">احجز الآن</a>
        </div>
      </div>
    </article>
  `;
}
function renderList(){
  const search = document.getElementById('searchInput').value.trim();
  const city = document.getElementById('cityFilter').value;
  const type = document.getElementById('typeFilter').value;
  const maxPrice = Number(document.getElementById('priceFilter').value || 9999);
  const guests = document.getElementById('guestsFilter').value;
  const sort = document.getElementById('sortFilter').value;
  const poolOnly = document.getElementById('poolFilter').checked;
  const offerOnly = document.getElementById('offerFilter').checked;
  const favoritesOnly = document.getElementById('favoritesOnly').checked;
  const favorites = getFavorites();

  let list = getProperties().filter(item => {
    if (search && !`${item.name} ${item.city} ${item.type}`.includes(search)) return false;
    if (city !== 'all' && item.city !== city) return false;
    if (type !== 'all' && item.type !== type) return false;
    if (item.price > maxPrice) return false;
    if (guests !== 'all' && item.guests < Number(guests)) return false;
    if (poolOnly && !item.pool) return false;
    if (offerOnly && !item.offer) return false;
    if (favoritesOnly && !favorites.includes(item.id)) return false;
    return true;
  });

  if (sort === 'price-asc') list.sort((a,b)=>a.price-b.price);
  if (sort === 'price-desc') list.sort((a,b)=>b.price-a.price);
  if (sort === 'rating') list.sort((a,b)=>b.rating-a.rating);

  const grid = document.getElementById('propertiesGrid');
  const summary = document.getElementById('resultsSummary');
  if (!list.length) {
    grid.innerHTML = '<div class="empty-state">لا توجد نتائج مطابقة. غيّر الفلاتر أو استخدم المساعد الذكي.</div>';
    summary.textContent = '0 نتائج.';
  } else {
    grid.innerHTML = list.map(createCard).join('');
    summary.textContent = `تم العثور على ${list.length} عقار.`;
    document.querySelectorAll('[data-favorite]').forEach(btn => btn.addEventListener('click', () => {
      toggleFavorite(Number(btn.dataset.favorite));
      renderList();
      updateCounters();
    }));
  }
}
window.addEventListener('DOMContentLoaded', () => {
  const cityFilter = document.getElementById('cityFilter');
  [...new Set(getProperties().map(item => item.city))].forEach(city => {
    const option = document.createElement('option');
    option.value = city; option.textContent = city; cityFilter.appendChild(option);
  });
  const params = new URLSearchParams(location.search);
  if (params.get('city')) cityFilter.value = params.get('city');
  if (params.get('budget')) document.getElementById('priceFilter').value = params.get('budget');
  if (params.get('guests')) document.getElementById('guestsFilter').value = params.get('guests');
  ['searchInput','cityFilter','typeFilter','priceFilter','guestsFilter','sortFilter','poolFilter','offerFilter','favoritesOnly'].forEach(id => document.getElementById(id).addEventListener('input', renderList));
  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    location.href = 'properties.html';
  });
  document.getElementById('runAiBtn').addEventListener('click', () => {
    const prompt = document.getElementById('aiPrompt').value.trim();
    const container = document.getElementById('aiResult');
    if (!prompt) { container.innerHTML = '<div class="empty-state">اكتب وصفًا لاحتياجك أولًا.</div>'; return; }
    renderAiResult(container, prompt);
  });
  renderList();
});
