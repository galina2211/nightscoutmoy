export const $ = i => document.getElementById(i);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
export const pl = (n, a, b, c) => { const d = n % 10, h = n % 100; return n + ' ' + (d === 1 && h !== 11 ? a : d > 1 && d < 5 && (h < 12 || h > 14) ? b : c); };
const mid = t => new Date(t).setHours(0, 0, 0, 0);
export const ago = t => { const d = Math.round((mid(Date.now()) - mid(t)) / 864e5); return d < 1 ? 'сьогодні' : d === 1 ? 'вчора' : pl(d, 'день', 'дні', 'днів') + ' тому'; };
export const visits = n => pl(n, 'візит', 'візити', 'візитів');
export const guests = n => pl(n, 'гість', 'гості', 'гостей');
export const CUP = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 8h13v1h1.500a3.500 3.500 0 0 1 0 7H16.300a5 5 0 0 1-4.300 3H9a5 5 0 0 1-5-5zm13 3v3h1.500a1.500 1.500 0 0 0 0-3zM7.500 2.500c1.500 1.500-1 2.300.3 4M12 2.500c1.500 1.500-1 2.300.3 4" stroke="currentColor" stroke-width=".6"/><path d="M4 20.500h13v1.300H4z"/></svg>';
const line = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
export const GIFT = line('<path d="M3 8h18v4H3zM5 12h14v9H5zM12 8v13M12 8C9 8 6.500 7 7 4.500S11 3 12 8c1-5 4.500-6 5-3.500S15 8 12 8z"/>');
export const QRI = line('<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1"/>');
export const CLK = line('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>');
export const USR = line('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>');
export const av = n => `<span class="av">${esc([...(n || '?')][0].toUpperCase())}</span>`;
export const level = c => c.level ? `<span class="level">${esc(c.level)} −${c.pct}%</span>` : '';
export const left = (c, need) => need - c.stamps ? `Ще ${need - c.stamps} до подарунка` : 'Подарунок чекає!';
export const stamps = (n, need) => `<div class="stamps" role="img" aria-label="Штампів: ${n} з ${need}">` + Array.from({ length: need }, (_, i) => `<i class="${i < n ? 'on' : ''} ${i === need - 1 ? 'gift' : ''}">${i === need - 1 ? GIFT : CUP}</i>`).join('') + '</div>';
export function qrSvg(t) {
  const q = qrcode(0, 'M'); q.addData(t); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="QR-код"><path fill="#fff" d="M-2-2h${n + 4}v${n + 4}h-${n + 4}z"/><path fill="#2b1013" d="${d}"/></svg>`;
}
export async function api(path, body) {
  let r, j;
  try {
    r = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {});
    j = await r.json();
  } catch { throw Object.assign(new Error('Немає зв\'язку. Перевірте інтернет'), { status: 0 }); }
  if (!r.ok) throw Object.assign(new Error(j.error), j, { status: r.status });
  return j;
}
let timer;
export function toast(t, undo) {
  const b = $('toast');
  b.firstChild.textContent = t; b.lastChild.hidden = !undo;
  b.lastChild.onclick = () => { b.hidden = true; undo?.(); };
  b.hidden = false; clearTimeout(timer); timer = setTimeout(() => { b.hidden = true; }, undo ? 7000 : 4000);
}
// Одна дія за раз: кнопка блокується, помилка показується людськими словами.
let busy = false;
export async function run(fn, btn) {
  if (busy) return;
  busy = true; if (btn) btn.disabled = true;
  try { return await fn(); } catch (e) { if (e.status === undefined) console.error(e); toast(e.message); }
  finally { busy = false; if (btn) btn.disabled = false; }
}
