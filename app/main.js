// NusaStat boot: hash router, navigation, and the indicator search box.

import { VIEWS, NAV } from './views.js';
import { KEY_INDICATORS } from './data.js';

const viewEl = document.getElementById('view');
const navEl = document.getElementById('nav');
const searchInput = document.getElementById('site-search');
const searchResults = document.getElementById('search-results');

navEl.innerHTML = NAV.map((n) => `<a href="#/${n.route}" data-route="${n.route}">${n.label}</a>`).join('');

function currentRoute() {
  const h = window.location.hash.replace(/^#\/?/, '');
  return h in VIEWS ? h : '';
}

function render() {
  const route = currentRoute();
  const fn = VIEWS[route];
  if (route === 'daerah') {
    viewEl.innerHTML = '';
    fn(viewEl);
  } else {
    viewEl.innerHTML = fn();
  }
  navEl.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
    if (a.dataset.route === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  document.title = route
    ? `${NAV.find((n) => n.route === route).label} — NusaStat`
    : 'NusaStat — Statistik Indonesia';
}

const SEARCH_INDEX = [
  ...KEY_INDICATORS.map((k) => ({ text: `${k.label} — ${k.value} (${k.sub})`, route: k.section })),
  ...NAV.filter((n) => n.route).map((n) => ({ text: `Bagian: ${n.label}`, route: n.route })),
  { text: 'Inflasi bulanan 2024', route: 'harga' },
  { text: 'Ekspor dan impor', route: 'ekonomi' },
  { text: 'Bandingkan provinsi', route: 'daerah' },
  { text: 'IPM dan harapan hidup', route: 'penduduk' },
];

function runSearch() {
  const q = searchInput.value.trim().toLowerCase();
  if (q.length < 2) {
    searchResults.hidden = true;
    searchResults.innerHTML = '';
    return;
  }
  const hits = SEARCH_INDEX.filter((item) => item.text.toLowerCase().includes(q)).slice(0, 6);
  if (!hits.length) {
    searchResults.innerHTML = '<li class="no-hit">Tidak ditemukan. Coba “inflasi”, “penduduk”, atau “ekspor”.</li>';
  } else {
    searchResults.innerHTML = hits.map((h) => `<li><a href="#/${h.route}">${h.text}</a></li>`).join('');
  }
  searchResults.hidden = false;
}

searchInput.addEventListener('input', runSearch);
searchInput.addEventListener('focus', runSearch);
searchResults.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    searchResults.hidden = true;
    searchInput.value = '';
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-box')) searchResults.hidden = true;
});
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    searchResults.hidden = true;
    searchInput.value = '';
    searchInput.blur();
  }
});

window.addEventListener('hashchange', render);
render();
