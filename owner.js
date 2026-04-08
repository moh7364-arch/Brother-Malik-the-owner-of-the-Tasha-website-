function renderOwnerStats(){
  const requests = getOwnerRequests();
  const listings = getOwnerListings();
  const kpiGrid = document.getElementById('kpiGrid');
  kpiGrid.innerHTML = `
    <div class="kpi-card"><strong>${requests.length}</strong><span>إجمالي الطلبات</span></div>
    <div class="kpi-card"><strong>${requests.filter(r => r.status === 'pending').length}</strong><span>طلبات قيد المراجعة</span></div>
    <div class="kpi-card"><strong>${listings.length}</strong><span>عقارات مضافة من المالك</span></div>
    <div class="kpi-card"><strong>${formatCurrency(requests.reduce((sum,item)=>sum+item.amount,0))}</strong><span>قيمة الطلبات الحالية</span></div>
  `;
}
function renderRequests(){
  const requestsTab = document.getElementById('requestsTab');
  const list = getOwnerRequests();
  requestsTab.innerHTML = `
    <div class="owner-list">
      ${list.map(req => {
        const property = getPropertyById(req.propertyId);
        return `
          <article class="owner-item">
            <div class="row-between"><div><h4>${property?.name || 'عقار غير معروف'}</h4><p>${req.guest} — ${req.dates}</p></div><span class="status ${req.status === 'pending' ? 'pending' : req.status === 'approved' ? 'approved' : 'cancelled'}">${req.status === 'pending' ? 'قيد المراجعة' : req.status === 'approved' ? 'مقبول' : 'مرفوض'}</span></div>
            <div class="meta-list"><span class="meta-item">${formatCurrency(req.amount)}</span><span class="meta-item">رقم الطلب ${req.id}</span></div>
            <div class="owner-actions">
              <button class="btn btn-primary btn-small" data-approve="${req.id}">قبول</button>
              <button class="btn btn-light btn-small" data-reject="${req.id}">رفض</button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
  document.querySelectorAll('[data-approve]').forEach(btn => btn.addEventListener('click', () => { updateOwnerRequestStatus(Number(btn.dataset.approve), 'approved'); renderOwnerStats(); renderRequests(); }));
  document.querySelectorAll('[data-reject]').forEach(btn => btn.addEventListener('click', () => { updateOwnerRequestStatus(Number(btn.dataset.reject), 'cancelled'); renderOwnerStats(); renderRequests(); }));
}
function renderOwnerListings(){
  const listingsTab = document.getElementById('listingsTab');
  const list = getOwnerListings();
  if (!list.length) {
    listingsTab.innerHTML = '<div class="empty-state">لا توجد عقارات مضافة من المالك حتى الآن.</div>';
    return;
  }
  listingsTab.innerHTML = `
    <div class="cards-grid">
      ${list.map(item => `
        <article class="card">
          <div class="card-image-wrap"><img class="card-image" src="${item.image}" alt="${item.name}"></div>
          <div class="card-body"><h3>${item.name}</h3><div class="meta-list"><span class="meta-item">${item.city}</span><span class="meta-item">${formatCurrency(item.price)}</span></div><p class="card-desc">${item.description}</p><a class="btn btn-secondary" href="property.html?id=${item.id}">فتح التفاصيل</a></div>
        </article>
      `).join('')}
    </div>
  `;
}
window.addEventListener('DOMContentLoaded', () => {
  renderOwnerStats();
  renderRequests();
  renderOwnerListings();

  document.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('requestsTab').classList.toggle('hidden', btn.dataset.tab !== 'requests');
    document.getElementById('listingsTab').classList.toggle('hidden', btn.dataset.tab !== 'listings');
  }));

  document.getElementById('ownerForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    addOwnerListing({
      name: fd.get('name'), city: fd.get('city'), type: fd.get('type'), price: Number(fd.get('price')),
      guests: Number(fd.get('guests')), area: fd.get('area') || 'غير محدد', location: fd.get('location') || fd.get('city'),
      description: fd.get('description') || 'عقار مضاف من لوحة المالك داخل النسخة التجريبية.',
      amenities: String(fd.get('amenities') || '').split(',').map(s => s.trim()).filter(Boolean),
      image: fd.get('image'), pool: fd.get('pool') === 'on', offer: fd.get('offer') === 'on'
    });
    document.getElementById('ownerFormMsg').innerHTML = '<div class="notice">تمت إضافة العقار بنجاح داخل النسخة التجريبية.</div>';
    e.target.reset();
    renderOwnerStats(); renderOwnerListings();
  });
});
