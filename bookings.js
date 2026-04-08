function renderBookings(){
  const wrap = document.getElementById('bookingsWrap');
  const bookings = getBookings();
  if (!bookings.length) {
    wrap.innerHTML = '<div class="empty-state">لا توجد أي حجوزات حتى الآن. ابدأ من صفحة العقارات.</div>';
    return;
  }
  wrap.innerHTML = bookings.map(item => `
    <article class="booking-card panel" style="padding:22px;margin-bottom:16px;">
      <div class="row-between"><div><h3>${item.propertyName}</h3><p>${item.city}</p></div><span class="status ${item.status === 'pending' ? 'pending' : item.status === 'cancelled' ? 'cancelled' : 'approved'}">${item.status === 'pending' ? 'قيد المراجعة' : item.status === 'cancelled' ? 'ملغي' : 'مؤكد'}</span></div>
      <div class="summary-list">
        <div class="summary-item"><span>الضيف</span><strong>${item.guestName}</strong></div>
        <div class="summary-item"><span>المدة</span><strong>${item.nights} ليلة</strong></div>
        <div class="summary-item"><span>الدفع</span><strong>${item.paymentType === 'deposit' ? 'عربون' : 'كامل'}</strong></div>
        <div class="summary-item"><span>المبلغ الحالي</span><strong>${formatCurrency(item.amount)}</strong></div>
        <div class="summary-item"><span>إجمالي الحجز</span><strong>${formatCurrency(item.total)}</strong></div>
        <div class="summary-item"><span>التواريخ</span><strong>${item.startDate} إلى ${item.endDate}</strong></div>
      </div>
      <div class="card-actions">
        <a class="btn btn-secondary" href="property.html?id=${item.propertyId}">فتح العقار</a>
        ${item.status !== 'cancelled' ? `<button class="btn btn-light" data-cancel="${item.id}">إلغاء تجريبي</button>` : ''}
      </div>
    </article>
  `).join('');
  document.querySelectorAll('[data-cancel]').forEach(btn => btn.addEventListener('click', () => {
    cancelBooking(Number(btn.dataset.cancel));
    renderBookings();
  }));
}
window.addEventListener('DOMContentLoaded', renderBookings);
