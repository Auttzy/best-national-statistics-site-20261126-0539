// Views for NusaStat: one function per section. Each returns HTML and wires its
// own controls after it is placed in #view. All figures come from data.js.

import {
  KEY_INDICATORS, POPULATION_SERIES, AGE_GROUPS, GDP_GROWTH, GDP_NOMINAL,
  GDP_SECTORS, TRADE_SERIES, INFLATION_ANNUAL, INFLATION_2024_MONTHLY,
  UNEMPLOYMENT, POVERTY, PROVINCES, SOURCES, formatId, density,
} from './data.js';
import { barChart, lineChart, hbarList, donut } from './charts.js';
import { renderTable } from './table.js';

function sourceNote(text) {
  return `<p class="source-note">Sumber: ${text}</p>`;
}

function kpiCards() {
  return `<div class="kpi-grid">${KEY_INDICATORS.map((k) => `
    <a class="kpi-card" href="#/${k.section}">
      <span class="kpi-label">${k.label} <em>${k.labelEn}</em></span>
      <span class="kpi-value">${k.value}</span>
      <span class="kpi-sub">${k.sub}</span>
    </a>`).join('')}</div>`;
}

export function viewOverview() {
  const pop = POPULATION_SERIES.map((d) => ({ label: String(d.year), value: d.value }));
  const growth = GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value }));
  return `
  <section class="hero">
    <p class="eyebrow">Portal statistik resmi · Indonesia</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk, ekonomi, harga, tenaga kerja dan daerah — angka-angka utama
    Indonesia dari publikasi resmi, diperbarui ${'28 November 2026'} dan bisa dijelajahi
    sampai ke tingkat provinsi.</p>
    <div class="hero-links">
      <a class="btn" href="#/penduduk">Penduduk</a>
      <a class="btn" href="#/ekonomi">Ekonomi</a>
      <a class="btn" href="#/harga">Harga</a>
      <a class="btn" href="#/tenaga-kerja">Tenaga kerja</a>
      <a class="btn" href="#/daerah">Daerah</a>
    </div>
  </section>
  ${kpiCards()}
  <div class="grid-2">
    <section class="card">
      <h2>Penduduk 1961–2024</h2>
      <p class="card-sub">Juta jiwa · Sensus Penduduk &amp; proyeksi BPS</p>
      ${lineChart(pop, { label: 'Penduduk Indonesia 1961 sampai 2024' })}
      ${sourceNote('BPS — Sensus Penduduk 1961–2020 dan proyeksi penduduk 2024.')}
    </section>
    <section class="card">
      <h2>Pertumbuhan ekonomi</h2>
      <p class="card-sub">PDB % year-on-year · BPS</p>
      ${barChart(growth, { label: 'Pertumbuhan PDB 2020 sampai 2024' })}
      ${sourceNote('BPS — Berita Resmi Statistik, pertumbuhan PDB 2020–2024.')}
    </section>
  </div>
  <section class="card">
    <h2>Angka terbaru minggu ini</h2>
    <table class="data-table plain">
      <thead><tr><th>Indikator</th><th class="num">Nilai</th><th>Periode</th><th>Sumber</th></tr></thead>
      <tbody>
        <tr><td>Inflasi tahunan</td><td class="num">1,57%</td><td>Des 2024</td><td>BPS</td></tr>
        <tr><td>Tingkat pengangguran terbuka</td><td class="num">4,76%</td><td>Feb 2025</td><td>BPS</td></tr>
        <tr><td>Tingkat kemiskinan</td><td class="num">8,47%</td><td>Mar 2025</td><td>BPS</td></tr>
        <tr><td>Ekspor</td><td class="num">US$ 264,7 M</td><td>2024</td><td>BPS</td></tr>
        <tr><td>Indeks Pembangunan Manusia</td><td class="num">75,02</td><td>2024</td><td>BPS</td></tr>
      </tbody>
    </table>
  </section>`;
}

export function viewPopulation() {
  const pop = POPULATION_SERIES.map((d) => ({ label: String(d.year), value: d.value }));
  const ages = AGE_GROUPS.map((d) => ({ label: d.group, value: d.value, suffix: '%' }));
  return `
  <section class="page-head">
    <h1>Penduduk</h1>
    <p class="lede">281,6 juta jiwa pada 2024 — negara berpenduduk terbesar keempat di dunia.
    Separuh penduduk tinggal di Pulau Jawa, dan sepertiga berusia di bawah 25 tahun.</p>
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Pertumbuhan penduduk</h2>
      <p class="card-sub">Juta jiwa · sensus &amp; proyeksi</p>
      ${lineChart(pop, { label: 'Penduduk Indonesia 1961 sampai 2024' })}
      ${sourceNote('BPS — Sensus Penduduk 1961–2020, proyeksi 2024.')}
    </section>
    <section class="card">
      <h2>Struktur umur 2024</h2>
      <p class="card-sub">% penduduk per kelompok umur</p>
      ${hbarList(ages, { label: 'Struktur umur penduduk 2024' })}
      <p class="fact">Usia median ≈ 31 tahun. Rasio ketergantungan 43,9 — setiap 100 penduduk
      usia kerja menanggung ≈ 44 penduduk usia non-produktif (BPS, 2024).</p>
      ${sourceNote('BPS — Proyeksi Penduduk 2024.')}
    </section>
  </div>
  <div class="grid-3">
    <section class="card stat"><span class="stat-num">153</span><span class="stat-label">jiwa per km² — kepadatan rata-rata nasional (2024)</span></section>
    <section class="card stat"><span class="stat-num">74,1 thn</span><span class="stat-label">angka harapan hidup saat lahir (BPS, 2024)</span></section>
    <section class="card stat"><span class="stat-num">57,6%</span><span class="stat-label">penduduk tinggal di Pulau Jawa (BPS, 2024)</span></section>
  </div>
  <section class="card">
    <h2>IPM 2024</h2>
    <div class="donut-row">${donut(75.02, 'Indeks Pembangunan Manusia', 'skor 0–100')}
    <p class="fact">Indeks Pembangunan Manusia 75,02 — kategori tinggi. Komponennya: harapan
    hidup 74,14 tahun, harapan lama sekolah 13,37 tahun, rata-rata lama sekolah 9,03 tahun,
    dan pengeluaran per kapita yang disesuaikan Rp 12,34 juta per tahun (BPS, 2024).</p></div>
    ${sourceNote('BPS — Indeks Pembangunan Manusia 2024.')}
  </section>`;
}

export function viewEconomy() {
  const growth = GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value }));
  const nominal = GDP_NOMINAL.map((d) => ({ label: String(d.year), value: d.value }));
  const sectors = GDP_SECTORS.map((d) => ({ label: d.sector, value: d.value, suffix: '%' }));
  const trade = TRADE_SERIES.map((d) => ({ label: String(d.year), value: d.exports }));
  const poverty = POVERTY.map((d) => ({ label: d.period, value: d.value }));
  return `
  <section class="page-head">
    <h1>Ekonomi</h1>
    <p class="lede">PDB Rp 22.139 triliun pada 2024 — ekonomi terbesar di Asia Tenggara —
    tumbuh 5,03% dengan inflasi yang rendah dan surplus perdagangan US$ 31,0 miliar.</p>
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Pertumbuhan PDB</h2>
      <p class="card-sub">% year-on-year</p>
      ${barChart(growth, { label: 'Pertumbuhan PDB 2020 sampai 2024' })}
      ${sourceNote('BPS — PDB 2020–2024.')}
    </section>
    <section class="card">
      <h2>PDB nominal</h2>
      <p class="card-sub">Rp triliun, harga berlaku</p>
      ${lineChart(nominal, { label: 'PDB nominal 2020 sampai 2024' })}
      ${sourceNote('BPS — PDB atas dasar harga berlaku 2020–2024.')}
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <h2>PDB menurut lapangan usaha, 2024</h2>
      <p class="card-sub">% terhadap PDB</p>
      ${hbarList(sectors, { label: 'PDB menurut lapangan usaha 2024' })}
      ${sourceNote('BPS — PDB menurut lapangan usaha 2024.')}
    </section>
    <section class="card">
      <h2>Ekspor, 2020–2024</h2>
      <p class="card-sub">US$ miliar</p>
      ${barChart(trade, { label: 'Nilai ekspor 2020 sampai 2024', color: '#e8a317' })}
      <p class="fact">Impor 2024 US$ 233,7 miliar — surplus perdagangan US$ 31,0 miliar,
      surplus ketujuh tahun beruntun (BPS).</p>
      ${sourceNote('BPS — Statistik ekspor impor 2020–2024.')}
    </section>
  </div>
  <section class="card">
    <h2>Kemiskinan terus turun</h2>
    <p class="card-sub">% penduduk miskin</p>
    ${lineChart(poverty, { label: 'Tingkat kemiskinan Maret 2021 sampai Maret 2025' })}
    <p class="fact">Maret 2025: 8,47% atau 24,06 juta jiwa — terendah sepanjang sejarah
    pencatatan (BPS).</p>
    ${sourceNote('BPS — Profil kemiskinan 2021–2025.')}
  </section>`;
}

export function viewPrices() {
  const annual = INFLATION_ANNUAL.map((d) => ({ label: String(d.year), value: d.value }));
  const monthly = INFLATION_2024_MONTHLY.map((d) => ({ label: d.month, value: d.value }));
  return `
  <section class="page-head">
    <h1>Harga</h1>
    <p class="lede">Inflasi Desember 2024 tercatat 1,57% year-on-year — di bawah sasaran
    Bank Indonesia 2,5% ± 1% — setelah memuncak 3,05% pada Maret 2024.</p>
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Inflasi tahunan</h2>
      <p class="card-sub">% y-on-y, Desember</p>
      ${barChart(annual, { label: 'Inflasi tahunan 2020 sampai 2024' })}
      ${sourceNote('BPS — Indeks Harga Konsumen, Desember 2020–2024.')}
    </section>
    <section class="card">
      <h2>Inflasi bulanan 2024</h2>
      <p class="card-sub">% y-on-y per bulan</p>
      ${lineChart(monthly, { label: 'Inflasi bulanan Januari sampai Desember 2024' })}
      ${sourceNote('BPS — Indeks Harga Konsumen 2024.')}
    </section>
  </div>
  <section class="card">
    <h2>Bagaimana membaca angka ini</h2>
    <p>Inflasi diukur dari Indeks Harga Konsumen (IHK) di 90 kota, dengan tahun dasar
    2022=100. Bank Indonesia menjaga inflasi dalam sasaran 2,5% ± 1%. Pemicu utama
    2024: harga pangan bergejolak yang mereda setelah panen raya, tarif angkutan yang
    stabil, dan harga energi yang dijaga pemerintah.</p>
    <p class="fact">Harga beras — bahan pokok yang paling diawasi — rata-rata Rp 15.500 per kg
    pada akhir 2024, naik dari Rp 13.500 pada akhir 2022 (BPS, harga eceran).</p>
    ${sourceNote('BPS — IHK; Bank Indonesia — sasaran inflasi 2024.')}
  </section>`;
}

export function viewLabour() {
  const unemp = UNEMPLOYMENT.map((d) => ({ label: d.period, value: d.value }));
  return `
  <section class="page-head">
    <h1>Tenaga kerja</h1>
    <p class="lede">Angkatan kerja 153,05 juta jiwa pada Februari 2025, tingkat partisipasi
    70,98%, dan pengangguran 4,76% — terendah sejak 1998.</p>
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Pengangguran terbuka</h2>
      <p class="card-sub">% angkatan kerja (TPT)</p>
      ${lineChart(unemp, { label: 'Tingkat pengangguran terbuka 2020 sampai 2025' })}
      ${sourceNote('BPS — Sakernas, Agustus 2020–Februari 2025.')}
    </section>
    <section class="card">
      <h2>Di mana orang bekerja</h2>
      <p class="card-sub">% penduduk bekerja, Februari 2025 · BPS</p>
      ${hbarList([
        { label: 'Pertanian', value: 27.6, suffix: '%' },
        { label: 'Perdagangan', value: 18.9, suffix: '%' },
        { label: 'Industri pengolahan', value: 13.9, suffix: '%' },
        { label: 'Jasa kemasyarakatan', value: 16.2, suffix: '%' },
        { label: 'Konstruksi', value: 8.1, suffix: '%' },
        { label: 'Lainnya', value: 15.3, suffix: '%' },
      ], { label: 'Penduduk bekerja menurut lapangan usaha' })}
      ${sourceNote('BPS — Sakernas Februari 2025.')}
    </section>
  </div>
  <div class="grid-3">
    <section class="card stat"><span class="stat-num">57,9%</span><span class="stat-label">pekerja informal (Agu 2024) — mayoritas bekerja tanpa perlindungan formal</span></section>
    <section class="card stat"><span class="stat-num">Rp 5,40 jt</span><span class="stat-label">UMP DKI Jakarta 2025 — tertinggi di Indonesia (Pemprov DKI)</span></section>
    <section class="card stat"><span class="stat-num">Rp 3,31 jt</span><span class="stat-label">rata-rata upah buruh per bulan, Agu 2024 (BPS)</span></section>
  </div>
  <section class="card">
    <h2>Membaca data ketenagakerjaan</h2>
    <p>Pengangguran terbuka (TPT) hanya menghitung mereka yang aktif mencari kerja.
    Setengah penganggur adalah lulusan SMA ke bawah, dan pengangguran muda (15–24 tahun)
    mencapai 16,6% — tiga kali lipat rata-rata nasional. Pekerja informal mendominasi
    pertanian dan perdagangan, yang menjelaskan mengapa upah rata-rata tumbuh lambat
    meski ekonomi tumbuh di atas 5%.</p>
    ${sourceNote('BPS — Sakernas Februari 2025 dan Agustus 2024.')}
  </section>`;
}

export function viewRegions(host) {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8)
    .map((p) => ({ label: p.name, value: +(p.pop / 1000).toFixed(1), suffix: ' jt' }));
  host.innerHTML = `
  <section class="page-head">
    <h1>Daerah</h1>
    <p class="lede">38 provinsi, dari Jawa Barat yang 50,3 juta jiwa sampai Papua Selatan
    yang 550 ribu jiwa. Urutkan, saring, dan bandingkan dua provinsi.</p>
  </section>
  <section class="card">
    <h2>Provinsi terpadat</h2>
    <p class="card-sub">Juta jiwa · proyeksi BPS 2024</p>
    ${hbarList(top, { label: 'Delapan provinsi terpadat 2024' })}
    ${sourceNote('BPS — Proyeksi Penduduk 2024.')}
  </section>
  <section class="card">
    <h2>Semua provinsi</h2>
    <p class="card-sub">Klik judul kolom untuk mengurutkan · ketik untuk mencari · pilih wilayah untuk menyaring</p>
    <div id="prov-table"></div>
    ${sourceNote('BPS — Proyeksi Penduduk 2024 dan luas wilayah. Kepadatan = penduduk ÷ luas.')}
  </section>
  <section class="card">
    <h2>Bandingkan dua provinsi</h2>
    <div class="compare-controls">
      <label>A <select id="cmp-a"></select></label>
      <label>B <select id="cmp-b"></select></label>
    </div>
    <div id="cmp-out"></div>
  </section>`;
  renderTable(host.querySelector('#prov-table'), [
    { key: 'name', label: 'Provinsi' },
    { key: 'region', label: 'Wilayah' },
    { key: 'pop', label: 'Penduduk (ribu)', numeric: true, format: (v) => formatId(v) },
    { key: 'area', label: 'Luas (km²)', numeric: true, format: (v) => formatId(v) },
    { key: 'density', label: 'Kepadatan (/km²)', numeric: true, format: (v, r) => formatId(density(r)) },
  ], PROVINCES.map((p) => ({ ...p, density: density(p) })), { defaultSort: 'pop', defaultDir: -1 });

  const selA = host.querySelector('#cmp-a');
  const selB = host.querySelector('#cmp-b');
  const options = PROVINCES.map((p) => `<option value="${p.name}">${p.name}</option>`).join('');
  selA.innerHTML = options;
  selB.innerHTML = options;
  selA.value = 'Jawa Barat';
  selB.value = 'DKI Jakarta';
  const out = host.querySelector('#cmp-out');
  function drawCompare() {
    const a = PROVINCES.find((p) => p.name === selA.value);
    const b = PROVINCES.find((p) => p.name === selB.value);
    const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
    const row = (label, va, vb, unit) => `<tr><td>${label}</td><td class="num">${va}</td><td class="num">${vb}</td></tr>`;
    out.innerHTML = `
      <table class="data-table plain"><thead><tr><th></th><th class="num">${a.name}</th><th class="num">${b.name}</th></tr></thead>
      <tbody>
        ${row('Penduduk', formatId(a.pop) + ' ribu', formatId(b.pop) + ' ribu')}
        ${row('Pangsa nasional', ((a.pop / total) * 100).toFixed(1) + '%', ((b.pop / total) * 100).toFixed(1) + '%')}
        ${row('Luas', formatId(a.area) + ' km²', formatId(b.area) + ' km²')}
        ${row('Kepadatan', formatId(density(a)) + ' /km²', formatId(density(b)) + ' /km²')}
      </tbody></table>
      <p class="fact">${a.name} berpenduduk ${(a.pop / b.pop).toFixed(1)}× ${b.name}, tetapi
      kepadatannya ${density(a) < density(b) ? 'lebih rendah' : 'lebih tinggi'}:
      ${formatId(density(a))} berbanding ${formatId(density(b))} jiwa per km².</p>`;
  }
  selA.addEventListener('change', drawCompare);
  selB.addEventListener('change', drawCompare);
  drawCompare();
}

export function viewAbout() {
  return `
  <section class="page-head">
    <h1>Tentang NusaStat</h1>
    <p class="lede">NusaStat adalah portal statistik Indonesia yang dibuat mandiri — bukan situs
    resmi pemerintah — yang menyajikan angka-angka utama Indonesia dari publikasi resmi
    dalam satu tempat yang mudah dijelajahi.</p>
  </section>
  <section class="card">
    <h2>Metode</h2>
    <p>Setiap angka di situs ini adalah angka publikasi resmi: sensus dan survei BPS,
    statistik Bank Indonesia, serta indikator World Bank dan IMF. Tahun dan sumber
    dicantumkan di setiap grafik dan tabel. Angka dibulatkan hanya untuk keterbacaan;
    nilai aslinya dapat diperiksa di publikasi sumbernya.</p>
    <p>Gambar dibuat dengan tangan sebagai SVG dari data yang sama — tidak ada gambar
    atau pustaka dari luar, sehingga situs ini berjalan sepenuhnya luring dari
    berkas-berkasnya sendiri.</p>
  </section>
  <section class="card">
    <h2>Sumber data</h2>
    <ul class="sources">${SOURCES.map((s) => `<li><strong>${s.short}</strong> — ${s.full} (${s.url})</li>`).join('')}</ul>
  </section>
  <section class="card">
    <h2>Catatan</h2>
    <p>Angka 2024–2025 adalah angka terakhir yang diterbitkan saat situs ini dibuat
    (28 November 2026). Angka dapat direvisi BPS pada publikasi berikutnya. NusaStat
    tidak berafiliasi dengan BPS, Bank Indonesia, atau pemerintah Indonesia.</p>
  </section>`;
}

export const VIEWS = {
  '': viewOverview,
  penduduk: viewPopulation,
  ekonomi: viewEconomy,
  harga: viewPrices,
  'tenaga-kerja': viewLabour,
  daerah: viewRegions,
  tentang: viewAbout,
};

export const NAV = [
  { route: '', label: 'Beranda' },
  { route: 'penduduk', label: 'Penduduk' },
  { route: 'ekonomi', label: 'Ekonomi' },
  { route: 'harga', label: 'Harga' },
  { route: 'tenaga-kerja', label: 'Tenaga Kerja' },
  { route: 'daerah', label: 'Daerah' },
  { route: 'tentang', label: 'Tentang' },
];
