// Sortable, filterable data table for NusaStat.
// Columns: [{key, label, numeric, format}]. Rows: plain objects.
// The table renders once; clicking a header sorts, typing in the filter narrows rows.

export function renderTable(host, columns, rows, opts = {}) {
  let sortKey = opts.defaultSort || columns[0].key;
  let sortDir = opts.defaultDir || 1;
  let query = '';
  let region = 'Semua';

  const regions = ['Semua', ...new Set(rows.map((r) => r.region))];

  host.innerHTML = `
    <div class="table-tools">
      <label class="table-search">Cari
        <input type="search" id="tbl-q" placeholder="Ketik nama provinsi…" autocomplete="off">
      </label>
      <label class="table-filter">Wilayah
        <select id="tbl-region">${regions.map((r) => `<option value="${r}">${r}</option>`).join('')}</select>
      </label>
      <span class="table-count" id="tbl-count"></span>
    </div>
    <div class="table-wrap"><table class="data-table">
      <thead><tr>${columns.map((c) => `<th data-key="${c.key}" class="${c.numeric ? 'num' : ''}">${c.label} <span class="sort-arrow"></span></th>`).join('')}</tr></thead>
      <tbody id="tbl-body"></tbody>
    </table></div>`;

  const body = host.querySelector('#tbl-body');
  const count = host.querySelector('#tbl-count');
  const qInput = host.querySelector('#tbl-q');
  const regionSel = host.querySelector('#tbl-region');

  function visibleRows() {
    let list = rows.slice();
    if (region !== 'Semua') list = list.filter((r) => r.region === region);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((r) => String(r.name).toLowerCase().includes(q));
    }
    const col = columns.find((c) => c.key === sortKey);
    list.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv), 'id');
      return cmp * sortDir;
    });
    return list;
  }

  function draw() {
    const list = visibleRows();
    body.innerHTML = list.map((r) => `<tr>${columns.map((c) => {
      const v = c.format ? c.format(r[c.key], r) : r[c.key];
      return `<td class="${c.numeric ? 'num' : ''}">${v}</td>`;
    }).join('')}</tr>`).join('') || `<tr><td colspan="${columns.length}" class="empty">Tidak ada provinsi yang cocok dengan filter.</td></tr>`;
    count.textContent = `${list.length} dari ${rows.length} provinsi`;
    host.querySelectorAll('th').forEach((th) => {
      const arrow = th.querySelector('.sort-arrow');
      arrow.textContent = th.dataset.key === sortKey ? (sortDir === 1 ? ' ▲' : ' ▼') : '';
      th.classList.toggle('sorted', th.dataset.key === sortKey);
    });
  }

  host.querySelectorAll('th').forEach((th) => {
    th.addEventListener('click', () => {
      if (th.dataset.key === sortKey) sortDir *= -1;
      else { sortKey = th.dataset.key; sortDir = 1; }
      draw();
    });
  });
  qInput.addEventListener('input', () => { query = qInput.value.trim(); draw(); });
  regionSel.addEventListener('change', () => { region = regionSel.value; draw(); });
  draw();
  return { draw };
}
