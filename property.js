window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const property = getPropertyById(id);
  const container = document.getElementById('propertyContainer');
  if (!property) {
    container.innerHTML = '<div class="empty-state">العقار غير موجود.</div>';
    return;
  }
  const nightsDefault = 1;
  const deposit = Math.round(property.price * .3);
  container.innerHTML = `
    <div class="breadcrumb"><a href="index.html">الرئيسية</a><span>/</span><a href="properties.html">العقارات</a><span>/</span><span>${property.name}</span></div>
    <div class="property-layout">
      <div>
        <div class="property-gallery">
          <img class="main-image" src="${property.gallery[0]}" alt="${property.name}">
          ${(property.gallery.slice(1,4)).map(img => `<img src="${img}" alt="${property.name}">`).join('')}
        </div>
        <div class="property-box panel" style="margin-top:16px;">
          <div class="row-between"><div><span class="section-kicker">${property.type}</span><h1 style="font-size:2.1rem;margin-top:10px;">${property.name}</h1><p>${property.location}</p></div><button id="favBtn" class="btn btn-secondary btn-small">${getFavorites().includes(property.id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}</button></div>
          <div class="meta-list"><span class="meta-item">⭐ ${property.rating}</span><span class="meta-item">${property.guests} أشخاص</span><span class="meta-item">${property.area}</span><span class="meta-item">${property.pool ? 'مسبح خاص' : 'بدون مسبح'}</span></div>
          <p style="margin-top:10px;">${property.description}</p>
          <div class="amenities">${property.amenities.map(item => `<div class="amenity">${item}</div>`).join('')}</div>
          <div class="notice">مناسب لـ: ${property.categoryTags.join('، ')}. يمكن الحجز الكامل أو دفع عربون تجريبي بنسبة 30%.</div>
        </div>
      </div>
      <aside class="sticky-box">
        <div class="price-box panel" id="bookingBox">
          <div class="row-between"><strong style="font-size:1.5rem;">${formatCurrency(property.price)}</strong><span class="badge">لليلة الواحدة</span></div>
          ${property.oldPrice ? `<p style="margin-top:8px;">السعر السابق: <span style="text-decoration:line-through;">${formatCurrency(property.oldPrice)}</span></p>` : ''}
          <div class="summary-list">
            <div class="summary-item"><span>العربون المقترح</span><strong>${formatCurrency(deposit)}</strong></div>
            <div class="summary-item"><span>المدينة</span><strong>${property.city}</strong></div>
            <div class="summary-item"><span>السعة</span><strong>${property.guests} أشخاص</strong></div>
          </div>
          <form id="bookingForm" class="form-grid" style="grid-template-columns:1fr;">
            <label>الاسم الكامل<input name="guestName" required placeholder="مثال: أحمد علي"></label>
            <label>رقم الهاتف<input name="phone" required placeholder="07xxxxxxxx"></label>
            <label>تاريخ الدخول<input type="date" name="startDate" required></label>
            <label>تاريخ الخروج<input type="date" name="endDate" required></label>
            <label>نوع الدفع<select name="paymentType"><option value="full">دفع كامل</option><option value="deposit">عربون فقط</option></select></label>
            <button class="btn btn-primary btn-block" type="submit">تأكيد الحجز التجريبي</button>
          </form>
          <div id="bookingMessage" style="margin-top:12px;"></div>
        </div>
      </aside>
    </div>
  `;

  document.getElementById('favBtn').addEventListener('click', () => {
    toggleFavorite(property.id); updateCounters(); location.reload();
  });

  document.getElementById('bookingForm').addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const startDate = formData.get('startDate');
    const endDate = formData.get('endDate');
    const nights = nightsBetween(startDate, endDate) || nightsDefault;
    const total = property.price * nights;
    const paymentType = formData.get('paymentType');
    const amount = paymentType === 'deposit' ? Math.round(total * .3) : total;
    saveBooking({
      propertyId: property.id,
      propertyName: property.name,
      city: property.city,
      guestName: formData.get('guestName'),
      phone: formData.get('phone'),
      startDate, endDate, nights, paymentType, amount, total
    });
    updateCounters();
    document.getElementById('bookingMessage').innerHTML = `<div class="notice">تم حفظ الحجز التجريبي بنجاح. المبلغ الحالي: <strong>${formatCurrency(amount)}</strong>. يمكنك مراجعته من صفحة الحجوزات.</div>`;
    e.target.reset();
  });
});
