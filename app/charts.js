// Hand-drawn SVG charts for NusaStat. No library, no network: every chart is
// plain SVG built from the data arrays in data.js.

const INK = '#16302a';
const TEAL = '#0e6b5c';
const TEAL_LIGHT = '#3aa08d';
const AMBER = '#e8a317';
const RED = '#c0392b';
const GRID = '#e3ddd0';
const MUTED = '#6b7280';

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const nice = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return nice * p;
}

function fmt(v) {
  if (Math.abs(v) >= 1000) return Math.round(v).toLocaleString('id-ID');
  if (Number.isInteger(v)) return String(v);
  return v.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

// Vertical bar chart. items: [{label, value}], valueLabel shows the number on top.
export function barChart(items, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 46, padR = 10, padT = 26, padB = 30;
  const max = niceMax(Math.max(...items.map((d) => d.value), 0));
  const min = Math.min(0, ...items.map((d) => d.value));
  const floor = min < 0 ? min : 0;
  const span = max - floor;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const bw = Math.min(44, (iw / items.length) * 0.62);
  const step = iw / items.length;
  const y = (v) => padT + ih - ((v - floor) / span) * ih;
  let s = svgOpen(w, h, opts.label || 'Diagram batang');
  // gridlines
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = floor + (span * i) / ticks;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v)}</text>`;
  }
  if (floor < 0) {
    s += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${INK}" stroke-width="1"/>`;
  }
  items.forEach((d, i) => {
    const x = padL + step * i + (step - bw) / 2;
    const top = y(Math.max(d.value, 0));
    const bot = y(Math.min(d.value, 0));
    const color = d.value < 0 ? RED : d.color || TEAL;
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bot - top).toFixed(1)}" rx="3" fill="${color}"/>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${fmt(d.value)}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${d.label}</text>`;
  });
  s += '</svg>';
  return s;
}

// Line chart with dots and value labels. items: [{label, value}]
export function lineChart(items, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 46, padR = 16, padT = 26, padB = 30;
  const vals = items.map((d) => d.value);
  let max = niceMax(Math.max(...vals));
  let min = Math.min(...vals);
  if (max - min < Math.abs(max) * 0.2) min = Math.max(0, min - (max - min));
  const span = max - min || 1;
  const iw = w - padL - padR;
  const ih = h - padT - padB;
  const x = (i) => padL + (iw * i) / Math.max(1, items.length - 1);
  const y = (v) => padT + ih - ((v - min) / span) * ih;
  let s = svgOpen(w, h, opts.label || 'Diagram garis');
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + (span * i) / ticks;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v)}</text>`;
  }
  const pts = items.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  s += `<polyline points="${pts}" fill="none" stroke="${opts.color || TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  items.forEach((d, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4" fill="#fff" stroke="${opts.color || TEAL}" stroke-width="2.5"/>`;
    if (opts.showValues !== false) {
      // A label above a dot that sits near the bottom would collide with the
      // axis tick at the same height, so put that label to the dot's right —
      // unless it is the first point, whose value the axis tick already shows.
      if (y(d.value) > h - padB - 20) {
        if (i !== 0) {
          s += `<text x="${(x(i) + 9).toFixed(1)}" y="${(y(d.value) + 4).toFixed(1)}" text-anchor="start" font-size="11" font-weight="700" fill="${INK}">${fmt(d.value)}</text>`;
        }
      } else {
        s += `<text x="${x(i).toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${fmt(d.value)}</text>`;
      }
    }
    s += `<text x="${x(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${d.label}</text>`;
  });
  s += '</svg>';
  return s;
}

// Horizontal bar list, best for ranked categories. items: [{label, value, suffix}]
export function hbarList(items, opts = {}) {
  const max = Math.max(...items.map((d) => d.value), 1);
  let s = `<div class="hbars" role="img" aria-label="${opts.label || 'Daftar batang'}">`;
  for (const d of items) {
    const pct = Math.max(2, (d.value / max) * 100);
    s += `<div class="hbar-row"><span class="hbar-label">${d.label}</span>`
      + `<span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%;background:${d.color || TEAL}"></span></span>`
      + `<span class="hbar-value">${fmt(d.value)}${d.suffix || ''}</span></div>`;
  }
  s += '</div>';
  return s;
}

// Simple donut for one share figure.
export function donut(share, label, sub) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const filled = (share / 100) * c;
  return `<svg viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="${label} ${share} persen">
    <circle cx="70" cy="70" r="${r}" fill="none" stroke="${GRID}" stroke-width="16"/>
    <circle cx="70" cy="70" r="${r}" fill="none" stroke="${TEAL}" stroke-width="16" stroke-dasharray="${filled.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 70 70)" stroke-linecap="round"/>
    <text x="70" y="66" text-anchor="middle" font-size="22" font-weight="800" fill="${INK}">${share}%</text>
    <text x="70" y="86" text-anchor="middle" font-size="11" fill="${MUTED}">${sub || ''}</text>
  </svg>`;
}

export { TEAL, AMBER };
