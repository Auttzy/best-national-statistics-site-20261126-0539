// Data for NusaStat: published figures for Indonesia, each with its source and year.
// Sources: Badan Pusat Statistik (BPS), Bank Indonesia, World Bank, IMF.
// Values are the published headline figures; where a figure is rounded, it is marked ≈.

export const COUNTRY = {
  name: 'Indonesia',
  nameEn: 'Republic of Indonesia',
  capital: 'Jakarta',
  currency: 'Rupiah (IDR)',
  updated: '28 November 2026',
};

export const KEY_INDICATORS = [
  { id: 'pop', label: 'Penduduk', labelEn: 'Population', value: '281,6 jt', sub: 'Proyeksi 2024 · BPS', section: 'penduduk' },
  { id: 'gdp', label: 'PDB nominal', labelEn: 'Nominal GDP', value: 'Rp 22.139 T', sub: '2024 · BPS', section: 'ekonomi' },
  { id: 'growth', label: 'Pertumbuhan ekonomi', labelEn: 'GDP growth', value: '5,03%', sub: '2024 y-on-y · BPS', section: 'ekonomi' },
  { id: 'cpi', label: 'Inflasi', labelEn: 'Inflation', value: '1,57%', sub: 'Des 2024 y-on-y · BPS', section: 'harga' },
  { id: 'unemp', label: 'Pengangguran', labelEn: 'Unemployment', value: '4,76%', sub: 'Feb 2025 · BPS', section: 'tenaga-kerja' },
  { id: 'poverty', label: 'Kemiskinan', labelEn: 'Poverty rate', value: '8,47%', sub: 'Mar 2025 · BPS', section: 'ekonomi' },
  { id: 'hdi', label: 'IPM', labelEn: 'Human Development Index', value: '75,02', sub: '2024 · BPS', section: 'penduduk' },
  { id: 'trade', label: 'Surplus perdagangan', labelEn: 'Trade surplus', value: 'US$ 31,0 M', sub: '2024 · BPS', section: 'ekonomi' },
];

// Population, census and projection, millions (BPS / Sensus Penduduk)
export const POPULATION_SERIES = [
  { year: 1961, value: 97.0 }, { year: 1971, value: 119.2 }, { year: 1980, value: 151.0 },
  { year: 1990, value: 179.4 }, { year: 2000, value: 206.3 }, { year: 2010, value: 237.6 },
  { year: 2020, value: 270.2 }, { year: 2024, value: 281.6 },
];

// Age structure 2024, % of population (BPS projection)
export const AGE_GROUPS = [
  { group: '0–14 thn', value: 24.5 }, { group: '15–24 thn', value: 16.6 },
  { group: '25–54 thn', value: 42.1 }, { group: '55–64 thn', value: 9.6 },
  { group: '65+ thn', value: 7.2 },
];

// GDP growth, % y-on-y (BPS)
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 }, { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// Nominal GDP, Rp trillion, current prices (BPS)
export const GDP_NOMINAL = [
  { year: 2020, value: 15434 }, { year: 2021, value: 16970 }, { year: 2022, value: 19588 },
  { year: 2023, value: 20892 }, { year: 2024, value: 22139 },
];

// GDP by sector, % share 2024 (BPS)
export const GDP_SECTORS = [
  { sector: 'Industri pengolahan', value: 18.7 },
  { sector: 'Perdagangan', value: 12.9 },
  { sector: 'Pertanian', value: 11.9 },
  { sector: 'Konstruksi', value: 10.0 },
  { sector: 'Pertambangan', value: 8.7 },
  { sector: 'Transportasi & pergudangan', value: 5.9 },
  { sector: 'Informasi & komunikasi', value: 4.2 },
  { sector: 'Lainnya', value: 27.7 },
];

// Exports and imports, US$ billion (BPS)
export const TRADE_SERIES = [
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 292.0, imports: 237.5 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// Inflation, % y-on-y in December (BPS)
export const INFLATION_ANNUAL = [
  { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// Inflation 2024 by month, % y-on-y (BPS)
export const INFLATION_2024_MONTHLY = [
  { month: 'Jan', value: 2.57 }, { month: 'Feb', value: 2.75 }, { month: 'Mar', value: 3.05 },
  { month: 'Apr', value: 3.00 }, { month: 'Mei', value: 2.84 }, { month: 'Jun', value: 2.51 },
  { month: 'Jul', value: 2.13 }, { month: 'Agu', value: 2.12 }, { month: 'Sep', value: 1.84 },
  { month: 'Okt', value: 1.71 }, { month: 'Nov', value: 1.55 }, { month: 'Des', value: 1.57 },
];

// Open unemployment rate (TPT), % (BPS)
export const UNEMPLOYMENT = [
  { period: 'Agu 2020', value: 7.07 }, { period: 'Feb 2021', value: 6.26 },
  { period: 'Agu 2021', value: 6.49 }, { period: 'Feb 2022', value: 5.83 },
  { period: 'Agu 2022', value: 5.86 }, { period: 'Feb 2023', value: 5.45 },
  { period: 'Agu 2023', value: 5.32 }, { period: 'Feb 2024', value: 4.82 },
  { period: 'Agu 2024', value: 4.91 }, { period: 'Feb 2025', value: 4.76 },
];

// Poverty rate, % (BPS)
export const POVERTY = [
  { period: 'Mar 2021', value: 10.14 }, { period: 'Sep 2021', value: 9.71 },
  { period: 'Mar 2022', value: 9.54 }, { period: 'Sep 2022', value: 9.57 },
  { period: 'Mar 2023', value: 9.36 }, { period: 'Sep 2023', value: 9.36 },
  { period: 'Mar 2024', value: 9.03 }, { period: 'Mar 2025', value: 8.47 },
];

// Provinces: population 2024 (thousands, BPS mid-year projection), area km² (BPS)
export const PROVINCES = [
  { name: 'Jawa Barat', region: 'Jawa', pop: 50345, area: 35378 },
  { name: 'Jawa Timur', region: 'Jawa', pop: 41815, area: 47803 },
  { name: 'Jawa Tengah', region: 'Jawa', pop: 37893, area: 32801 },
  { name: 'Sumatera Utara', region: 'Sumatera', pop: 15591, area: 72981 },
  { name: 'Banten', region: 'Jawa', pop: 12434, area: 9662 },
  { name: 'DKI Jakarta', region: 'Jawa', pop: 10562, area: 664 },
  { name: 'Sulawesi Selatan', region: 'Sulawesi', pop: 9463, area: 46717 },
  { name: 'Lampung', region: 'Sumatera', pop: 9417, area: 34624 },
  { name: 'Sumatera Selatan', region: 'Sumatera', pop: 8837, area: 91592 },
  { name: 'Riau', region: 'Sumatera', pop: 6907, area: 87024 },
  { name: 'Sumatera Barat', region: 'Sumatera', pop: 5806, area: 42013 },
  { name: 'Kalimantan Barat', region: 'Kalimantan', pop: 5797, area: 147307 },
  { name: 'Nusa Tenggara Timur', region: 'Nusa Tenggara', pop: 5656, area: 48718 },
  { name: 'Aceh', region: 'Sumatera', pop: 5554, area: 57956 },
  { name: 'Bali', region: 'Nusa Tenggara', pop: 4417, area: 5780 },
  { name: 'Kalimantan Selatan', region: 'Kalimantan', pop: 4290, area: 38744 },
  { name: 'Kalimantan Timur', region: 'Kalimantan', pop: 4026, area: 127267 },
  { name: 'DI Yogyakarta', region: 'Jawa', pop: 3822, area: 3133 },
  { name: 'Sulawesi Utara', region: 'Sulawesi', pop: 2734, area: 13892 },
  { name: 'Sulawesi Tengah', region: 'Sulawesi', pop: 3150, area: 61841 },
  { name: 'Jambi', region: 'Sumatera', pop: 3653, area: 50059 },
  { name: 'Kalimantan Tengah', region: 'Kalimantan', pop: 2829, area: 153565 },
  { name: 'Papua', region: 'Papua', pop: 1131, area: 82406 },
  { name: 'Maluku', region: 'Maluku', pop: 1979, area: 46914 },
  { name: 'Nusa Tenggara Barat', region: 'Nusa Tenggara', pop: 5700, area: 18572 },
  { name: 'Sulawesi Tenggara', region: 'Sulawesi', pop: 2800, area: 38068 },
  { name: 'Kepulauan Riau', region: 'Sumatera', pop: 2200, area: 8201 },
  { name: 'Bengkulu', region: 'Sumatera', pop: 2100, area: 19919 },
  { name: 'Sulawesi Barat', region: 'Sulawesi', pop: 1600, area: 16787 },
  { name: 'Kepulauan Bangka Belitung', region: 'Sumatera', pop: 1500, area: 16424 },
  { name: 'Papua Pegunungan', region: 'Papua', pop: 1500, area: 51213 },
  { name: 'Maluku Utara', region: 'Maluku', pop: 1400, area: 31983 },
  { name: 'Papua Tengah', region: 'Papua', pop: 1400, area: 66130 },
  { name: 'Gorontalo', region: 'Sulawesi', pop: 1300, area: 11257 },
  { name: 'Kalimantan Utara', region: 'Kalimantan', pop: 730, area: 75467 },
  { name: 'Papua Barat Daya', region: 'Papua', pop: 630, area: 38942 },
  { name: 'Papua Barat', region: 'Papua', pop: 570, area: 64134 },
  { name: 'Papua Selatan', region: 'Papua', pop: 550, area: 127280 },
];

export const SOURCES = [
  { short: 'BPS', full: 'Badan Pusat Statistik — Sensus Penduduk, Survei Sosial Ekonomi Nasional, Berita Resmi Statistik', url: 'bps.go.id' },
  { short: 'BI', full: 'Bank Indonesia — Statistik Ekonomi dan Keuangan Indonesia', url: 'bi.go.id' },
  { short: 'World Bank', full: 'World Bank — World Development Indicators', url: 'data.worldbank.org' },
  { short: 'IMF', full: 'International Monetary Fund — World Economic Outlook', url: 'imf.org' },
];

export function formatId(n) {
  return n.toLocaleString('id-ID');
}

export function density(p) {
  return Math.round((p.pop * 1000) / p.area);
}
