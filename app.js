(() => {
  const leads = Array.isArray(window.MUSHROOM_LEADS) ? window.MUSHROOM_LEADS : [];
  const list = document.getElementById('leadsList');
  const locationFilter = document.getElementById('locationFilter');
  const resultCount = document.getElementById('resultCount');
  const emptyState = document.getElementById('emptyState');
  const resetButton = document.getElementById('resetFilters');

  const value = (item) => String(item ?? '');
  const escapeHtml = (item) => value(item).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const safeUrl = (item) => {
    const url = value(item).trim();
    return /^https?:\/\//i.test(url) ? escapeHtml(url) : '';
  };
  const display = (item) => value(item).trim() || '—';
  const isExcluded = (lead) => /فروشنده|حق‌العمل|عمومی|نامرتبط|کهنه|اطلاعیه|بدون آگهی/i.test(value(lead.classification));

  function fillFilter(select, values) {
    const unique = [...new Set(values.map(value).map((item) => item.trim()).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, 'fa'));
    unique.forEach((item) => {
      const option = document.createElement('option');
      option.value = item;
      option.textContent = item;
      select.appendChild(option);
    });
  }

  function leadCard(lead) {
    const sourceUrl = safeUrl(lead.source_url);
    const source = sourceUrl
      ? `<a class="source-link" href="${sourceUrl}" target="_blank" rel="noopener"><span>مشاهده منبع</span><span class="source-icon" aria-hidden="true">↗</span></a>`
      : '';
    const verified = value(lead.current_direct_buyer_verified).trim().toLowerCase() === 'yes';
    const fields = [
      ['محل', lead.location],
      ['نوع قارچ', lead.mushroom_type],
      ['حجم / دفعات', lead.volume_or_frequency],
      ['تاریخ', lead.date],
      ['قیمت', lead.price],
      ['شرایط', lead.terms],
      ['تماس', lead.contact],
      ['منبع', lead.source]
    ];
    const grid = fields.map(([label, field]) => `
      <div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(display(field))}</dd></div>
    `).join('');
    return `
      <article class="lead-card">
        <div class="lead-head">
          <div>
            <span class="badge ${isExcluded(lead) ? 'exclude' : ''}">${escapeHtml(display(lead.classification))}</span>
            <h3>${escapeHtml(display(lead.name))}</h3>
          </div>
          ${source}
        </div>
        <dl class="lead-grid">${grid}</dl>
        ${lead.notes ? `<p class="lead-notes"><strong>یادداشت:</strong> ${escapeHtml(lead.notes)}</p>` : ''}
        <p class="verification ${verified ? 'yes' : ''}">${verified ? '✓ خریدار مستقیم تأییدشده' : '× خریدار مستقیم فعلی تأیید نشده است'}</p>
      </article>
    `;
  }

  function render() {
    const location = locationFilter && locationFilter.value ? locationFilter.value : 'all';
    const filtered = location === 'all'
      ? leads
      : leads.filter((lead) => value(lead.location) === location);
    list.innerHTML = filtered.map(leadCard).join('');
    resultCount.textContent = `${filtered.length} از ${leads.length} رکورد`;
    emptyState.hidden = filtered.length !== 0;
  }

  document.getElementById('totalRecords').textContent = leads.length;
  document.getElementById('verifiedRecords').textContent = leads.filter((lead) =>
    value(lead.current_direct_buyer_verified).trim().toLowerCase() === 'yes'
  ).length;
  if (locationFilter) {
    fillFilter(locationFilter, leads.map((lead) => lead.location));
    locationFilter.value = 'all';
    locationFilter.addEventListener('change', render);
  }
  if (resetButton) {
    resetButton.addEventListener('click', () => {
      if (locationFilter) locationFilter.value = 'all';
      render();
    });
  }
  render();
})();
