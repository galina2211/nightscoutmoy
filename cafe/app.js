"use strict";
{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const N = (n, f = 0) => n.toLocaleString("uk-UA", { maximumFractionDigits: f });
const G = (n, f = 0) => n == null ? "—" : N(n, f) + " ₴";
const P = n => N(n * 100, 1) + " %";
const short = n => Math.abs(n) >= 1e6 ? N(n / 1e6, 1) + " млн" : Math.abs(n) >= 1e4 ? N(n / 1e3) + " тис." : N(n);
const MON = ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"];
const MS = ["Січ", "Лют", "Бер", "Кві", "Тра", "Чер", "Лип", "Сер", "Вер", "Жов", "Лис", "Гру"];
const dm = d => { const x = D.toDate(d); return x.getDate() + " " + MON[x.getMonth()]; };
const span = ds => ds.length === 1 ? dm(ds[0]) : ds[0].slice(0, 7) === ds.at(-1).slice(0, 7) ? `${+ds[0].slice(8)}–${dm(ds.at(-1))}` : `${dm(ds[0])} – ${dm(ds.at(-1))}`;
const I = { tips: "M9 18h6M10 21h4M12 3a6 6 0 00-4 10.500c.8.8 1 1.500 1 2.500h6c0-1 .2-1.700 1-2.500A6 6 0 0012 3z", home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z", menu: "M7 3v18M4 3v5a3 3 0 006 0V3M17 3c-2 2-3 5-3 8h3v10", guests: "M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z", finance: "M3 6h18v13H3zM3 10h18M15 15h3", connect: "M9 7V3M15 7V3M6 7h12v5a6 6 0 01-12 0zM12 18v3", rev: "M8 7.500c1-2 2.500-3 4.500-3 3 0 4.500 2 3.500 4.500-1.200 3-8 3.500-8 7 0 2 1.500 3.500 4 3.500 2 0 3.500-1 4.500-3M6 10.500h12M6 14h12", clock: "M12 3a9 9 0 100 18 9 9 0 000-18M12 7v5l3 2", bill: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6", user: "M12 4a4 4 0 100 8 4 4 0 000-8M4 21c0-4 4-6 8-6s8 2 8 6", tag: "M3 12V4h8l10 10-8 7zM8 8v.1", pct: "M6 18L18 6M7 6v.1M17 18v.1", box: "M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9" };
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const VIEWS = { home: "Головна", menu: "Меню", guests: "Гості", finance: "Фінанси", tips: "Поради", connect: "Каса" };
const CATS = ["Оплата праці", "Оренда", "Бухгалтер і податки", "Єдиний податок", "Військовий збір", "ЄСВ", "Комунальні", "Еквайринг", "Маркетинг", "Господарські", "Ремонт", "Зв'язок і ПЗ", "Списання", "Інше"];

/* ---------- стан ---------- */
const S = { view: "home", per: "day", end: null, q: "", f: "all", sort: "a", seg: "top", gq: "", gsort: "a", art: null, fin: "exp", imp: null, busy: false, adv: "new" };
let db = null, dbState = "wait", real = [], realExp = [], meta = { name: "", costs: [], open: [8, 20, 9, 20], tips: {} }, isDemo = true, base = null;
let dem = null;

function rebuild() {
  isDemo = !real.length;
  if (isDemo) dem ||= D.demo(D.iso(new Date()));
  const costs = new Map(isDemo ? [] : meta.costs), { sales: rows, staff } = D.split(isDemo ? dem.rows : real, costs);
  const exp = isDemo ? dem.exp : [...realExp, ...[...staff].filter(([, x]) => x.k > 0).map(([d, x]) => ({ d, cat: "Харчування персоналу", sup: "Продукти за собівартістю", a: x.k }))];
  const by = new Map();
  for (const r of rows) { let a = by.get(r.d); if (!a) by.set(r.d, a = []); a.push(r); }
  const ds = [...by.keys()].sort();
  const wasLast = base && (S.end === base.last || base.demo !== isDemo);
  base = { rows, exp, by, first: ds[0], last: ds.at(-1), costs, staff, saved: new Set(isDemo ? [] : real.map(r => r.d)), demo: isDemo };
  if (!S.end || wasLast || S.end > base.last || S.end < base.first) S.end = base.last;
  base.guests = guests();
}
function periods() {
  const e = S.end, one = { day: 1, week: 7, m30: 30 }[S.per];
  if (one) { const a = D.add(e, 1 - one), sh = one === 1 ? 7 : one; return { days: D.range(a, e), prev: D.range(D.add(a, -sh), D.add(e, -sh)) }; }
  const a = e.slice(0, 8) + "01", k = D.diff(a, e), pa = D.add(a, -1).slice(0, 8) + "01", pe = D.add(pa, k);
  return { days: D.range(a, e), prev: D.range(pa, pe < a ? pe : D.add(a, -1)) };
}
let cur, prv, per, ex, exP, tillAt = null;
// остання година каси ще неповна: дані надійшли на її початку, тому рахуємо лише завершені години
function limitOf(d) {
  if (isDemo || d !== D.iso(new Date())) return 24;
  if (tillAt && D.iso(tillAt) === d) return tillAt.getHours();
  return Math.max(-1, ...(base.by.get(d) || []).map(r => r.h ?? -1)) + 1;
}
function calc() {
  per = periods(); cur = D.agg(base.by, per.days, base.costs);
  // сьогодні ще триває: порівнюємо з тими самими годинами тиждень тому, а не з повним днем
  const to = limitOf(S.end); per.till = S.per === "day" && to < 20 && to > 0 ? to - 1 : null;
  prv = D.agg(per.till == null ? base.by : new Map(per.prev.map(d => [d, (base.by.get(d) || []).filter(r => (r.h ?? -1) <= per.till)])), per.prev, base.costs);
  per.has = per.prev[0] >= base.first;
  ex = D.spend(base.exp, per.days, base.by); exP = D.spend(base.exp, per.prev, base.by);
}
const chg = (a, b) => !per.has || !b ? null : (a - b) / Math.abs(b);
function delta(a, b, bad) { const c = chg(a, b); if (c == null) return ""; if (Math.abs(c) < .0005) return `<span>без змін</span>`; const up = c >= 0; return `<span class="${Math.abs(c) < .0005 ? "" : up !== !!bad ? "up" : "dn"}">${up ? "+" : "−"}${N(Math.abs(c) * 100, 1)} %</span>`; }

/* ---------- графіки ---------- */
const tip = $("#tip");
const showTip = (e, t) => { tip.textContent = t; tip.style.opacity = 1; const w = tip.offsetWidth, h = tip.offsetHeight; tip.style.transform = `translate(${Math.min(innerWidth - w - 8, Math.max(8, e.clientX - w / 2))}px,${e.clientY - h - 16 < 6 ? e.clientY + 18 : e.clientY - h - 16}px)`; };
const hideTip = () => tip.style.opacity = 0;
addEventListener("scroll", hideTip, true);
const nice = m => { if (m <= 0) return 1; const p = 10 ** Math.floor(Math.log10(m)); return [1, 2, 2.5, 5, 10].map(x => x * p).find(x => x >= m); };
let charts = [];
const draw = () => charts.forEach(f => f());
let rw = innerWidth; addEventListener("resize", () => { if (innerWidth !== rw) { rw = innerWidth; draw(); } });
// o: {x:[підписи], full:[для підказки], a:[], b:[]|null, na, nb, fmt, type, colA}
function chart(svg, o) {
  const f = () => {
    const w = svg.clientWidth, h = svg.clientHeight; if (!w) return;
    const n = o.x.length, L = 58, B = 26, T = 10, top = nice(Math.max(1e-9, ...o.a, ...(o.b || []))), low = Math.min(0, ...o.a, ...(o.b || [])), lo = low < 0 ? -nice(-low) : 0;
    const y = v => T + (h - B - T) * (1 - (v - lo) / (top - lo)), bw = (w - L - 6) / n, cx = i => L + bw * (i + .5), A = o.col || "var(--bar)", C = "var(--prev)";
    let s = [...new Set([lo, 0, top / 2, top])].map(v => `<path d="M${L} ${y(v)}H${w}" stroke="currentColor" opacity=".16"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" opacity=".75">${short(v)}</text>`).join("");
    const every = Math.ceil(n / Math.max(1, Math.floor((w - L) / (o.wide || 38))));
    s += o.x.map((t, i) => (n - 1 - i) % every ? "" : `<text x="${Math.min(cx(i), w - 12)}" y="${h - 6}" text-anchor="middle" opacity=".8">${esc(t)}</text>`).join("");
    s += `<rect class="hl" y="${T}" width="${bw}" height="${h - B - T}" fill="currentColor" opacity="0"/>`;
    if (o.type === "line") {
      const ln = (v, c, d) => `<path d="M${v.map((q, i) => cx(i).toFixed(1) + " " + y(q).toFixed(1)).join("L")}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" ${d ? 'stroke-dasharray="5 5"' : ""}/>`;
      s += `<path d="M${cx(0)} ${y(0)}L${o.a.map((q, i) => cx(i) + " " + y(q)).join("L")}L${cx(n - 1)} ${y(0)}Z" fill="${A}" opacity=".14"/>`;
      if (o.b) s += ln(o.b, C, 1); s += ln(o.a, A);
      s += `<circle cx="${cx(n - 1)}" cy="${y(o.a[n - 1])}" r="4.500" fill="${A}"/>`;
    } else {
      const k = o.b ? 2 : 1, t = Math.max(1.5, Math.min(22, (bw * .78 - (k - 1) * 2) / k));
      const bar = (x, v, c) => { if (!v) return ""; const p = y(Math.max(v, 0)), q = y(Math.min(v, 0)), r = Math.min(4, t / 2, q - p); return v > 0 ? `<path d="M${x} ${q}V${p + r}q0 ${-r} ${r} ${-r}h${t - 2 * r}q${r} 0 ${r} ${r}V${q}z" fill="${c}"/>` : `<rect x="${x}" y="${p}" width="${t}" height="${q - p}" fill="${c}"/>`; };
      s += o.a.map((v, i) => k === 2 ? bar(cx(i) - t - 1, v, A) + bar(cx(i) + 1, o.b[i] || 0, C) : bar(cx(i) - t / 2, v, A)).join("");
    }
    svg.innerHTML = s; svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const hl = svg.querySelector(".hl");
    svg.onpointermove = svg.onpointerdown = e => { const i = Math.max(0, Math.min(n - 1, Math.floor((e.clientX - svg.getBoundingClientRect().left - L) / bw))); hl.setAttribute("x", L + bw * i); hl.setAttribute("opacity", .09); showTip(e, `${(o.full || o.x)[i]}\n${o.b ? o.na + ": " : ""}${o.fmt(o.a[i])}${o.b ? `\n${o.nb}: ${o.fmt(o.b[i] || 0)}` : ""}`); };
    svg.onpointerleave = () => { hl.setAttribute("opacity", 0); hideTip(); };
  };
  charts.push(f); f();
}
const svg = (id, label, cls = "ch") => `<svg class="${cls}" id="${id}" role="img" aria-label="${esc(label)}"></svg>`;
const key = (a, b, col) => `<div class="key"><span><i style="background:${col || "var(--bar)"}"></i>${esc(a)}</span>${b ? `<span><i style="background:var(--prev)"></i>${esc(b)}</span>` : ""}</div>`;
function spark(id, v) { const f = () => { const el = document.getElementById(id); if (!el) return; const w = el.clientWidth, h = 44, mx = Math.max(...v), mn = Math.min(...v), k = mx - mn || 1, p = v.map((q, i) => [6 + (w - 12) * i / Math.max(1, v.length - 1), 38 - 32 * (q - mn) / k]); el.innerHTML = `<path d="M${p.map(q => q.map(z => z.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="currentColor" stroke-width="1.800" opacity=".7" stroke-linejoin="round"/><circle cx="${p.at(-1)[0]}" cy="${p.at(-1)[1]}" r="4" fill="currentColor"/>`; }; charts.push(f); f(); }
const RED = "#e8506a";

/* ---------- картинки страв ---------- */
function dish(name, cat) {
  const t = (name + " " + cat).toLowerCase(), wrap = b => `<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="25" cy="27" rx="21" ry="20" fill="#000" opacity=".12"/><circle cx="24" cy="24" r="21" fill="#fff"/><circle cx="24" cy="24" r="16" fill="#efe4d3"/>${b}</svg>`;
  const cup = (c, art) => wrap(`<rect x="36" y="21" width="10" height="6" rx="3" fill="#fff"/><circle cx="24" cy="24" r="13.500" fill="#fff"/><circle cx="24" cy="24" r="11.500" fill="${c}"/>${art ? `<path d="M24 32c-6-4-8-8-5-11 2-2 4 0 5 2 1-2 3-4 5-2 3 3 1 7-5 11z" fill="#fbeeda"/>` : `<path d="M16 20a9 9 0 016-5" stroke="#fff" opacity=".4" stroke-width="1.500" fill="none"/>`}`);
  if (/матч|matcha/.test(t)) return cup("#8fa552", 1);
  if (/какао|шоколад|cocoa/.test(t)) return cup("#6b3a22", 1);
  if (/американ|еспрес|эспрес|фільтр|фильтр|чорн/.test(t)) return cup("#2e1a12");
  if (/лимонад|сік|сок|фреш|смузі|вода/.test(t)) return cup("#f0c04a");
  if (/чай|tea/.test(t)) return cup("#b5651d");
  if (/круасан|булк|випіч|выпеч|пиріг|слойк|равлик/.test(t)) return wrap(`<path d="M9 28c2-11 9-15 15-15s13 4 15 15c-4 1-6-1-7-4-2-2-4-3-8-3s-6 1-8 3c-1 3-3 5-7 4z" fill="#d38b3e"/><path d="M17 16l2 6M24 13v8M31 16l-2 6" stroke="#9c5a1f" stroke-width="1.600"/>`);
  if (/тост|сендв|бутер|панін|бургер/.test(t)) return wrap(`<rect x="12" y="13" width="24" height="22" rx="6" fill="#c98544"/><rect x="14.500" y="15.500" width="19" height="17" rx="4" fill="${/лосос/.test(t) ? "#f08c62" : "#a9bd62"}"/><circle cx="21" cy="23" r="2.500" fill="#fff4dd"/><circle cx="28" cy="26" r="2" fill="#c33"/>`);
  if (/десерт|торт|чізк|тіст|cake|морозив/.test(t)) return wrap(`<path d="M12 31l22-15 3 12-3 4z" fill="#f6dc9f"/><path d="M12 31l22 1v3l-21-1z" fill="#a8652d"/><circle cx="29" cy="21" r="3" fill="#b3223a"/>`);
  if (/снідан|сирник|гранол|шакшу|омлет|яєч|каш|завтрак|салат|суп/.test(t)) return wrap(/шакш|омлет|яєч/.test(t) ? `<circle cx="24" cy="24" r="13" fill="#c8452e"/><circle cx="20" cy="22" r="5.500" fill="#fff"/><circle cx="20" cy="22" r="2.500" fill="#f4b22c"/><circle cx="29" cy="28" r="5" fill="#fff"/><circle cx="29" cy="28" r="2.300" fill="#f4b22c"/>` : `<circle cx="19" cy="20" r="6" fill="#e0a04e"/><circle cx="29" cy="20" r="6" fill="#d8923d"/><circle cx="24" cy="29" r="6" fill="#e6ad60"/><circle cx="24" cy="23" r="4" fill="#fff"/><circle cx="25" cy="22" r="1.800" fill="#b3223a"/>`);
  if (/кав|кофе|лат|капуч|вайт|раф|coffee/.test(t)) return cup("#b06a2f", 1);
  return wrap(`<circle cx="24" cy="24" r="10" fill="#d7a35c"/>`);
}

/* ---------- екрани ---------- */
const last14 = () => D.range(D.add(S.end, -13), S.end);
const prevName = () => S.per === "day" ? "Тиждень тому" + (per.till == null ? "" : ` до ${per.till + 1}:00`) : "Минулий період";
const costNote = x => x.rev && x.known / x.rev < .995 ? `собівартість є для ${P(x.known / x.rev)} виручки` : "";
function attention() {
  const a = [];
  if (!cur.lines) a.push(["Немає продажів", `За ${span(per.days)} нічого не завантажено`, "connect"]);
  if (per.has && prv.rev && chg(cur.rev, prv.rev) < -.05) a.push([`Виручка впала на ${P(-chg(cur.rev, prv.rev))}`, `${G(cur.rev)} проти ${G(prv.rev)} за ${span(per.prev)}`, "home"]);
  if (per.has) for (const it of drift().filter(x => x.c < -.25).slice(0, 2)) a.push([`«${it.i}» купують рідше`, `За 7 днів ${N(it.now)} порц., тижнем раніше ${N(it.was)}`, "menu"]);
  if (cur.known) for (const it of [...cur.items.values()].filter(x => x.kr > 0 && x.k / x.kr > .4 && x.a / cur.rev > .02).sort((x, y) => y.a - x.a).slice(0, 2)) a.push([`«${it.i}»: висока собівартість`, `${P(it.k / it.kr)} від ціни продажу`, "menu"]);
  const lost = base.guests.filter(g => g.ago > 14 && g.ago <= 60 && g.n >= 4).length;
  if (lost) a.push([`Постійні гості зникають: ${N(lost)}`, "Мали від 4 візитів, не були 15–60 днів", "guests"]);
  if (cur.rev && !cur.known) a.push(["Не вказана собівартість", "Додайте її в картці товару, щоб бачити прибуток", "menu"]);
  return a;
}
function drift() {
  const w = D.agg(base.by, D.range(D.add(S.end, -6), S.end), base.costs), p = D.agg(base.by, D.range(D.add(S.end, -13), D.add(S.end, -7)), base.costs), r = [];
  if (D.add(S.end, -13) < base.first) return r;
  for (const k of new Set([...w.items.keys(), ...p.items.keys()])) { const now = w.items.get(k)?.q || 0, was = p.items.get(k)?.q || 0; if (was >= 10) r.push({ i: k, now, was, c: (now - was) / was }); }
  return r.sort((a, b) => a.c - b.c);
}
const cashOf = x => x.paid - x.card;
const staffOf = days => days.reduce((s, d) => { const x = base.staff.get(d); if (x) { s.a += x.a; s.k += x.k; s.n += x.orders.size; } return s; }, { a: 0, k: 0, n: 0 });
const staffNote = days => { const x = staffOf(days); return x.a ? `<p class="s" style="margin-top:12px"><b>Персонал: ${G(x.a)}</b> за цінами меню, чеків: ${N(x.n)}. У виручку не входить; продукти на ${G(x.k)} за собівартістю враховано у витратах.</p>` : ""; };
function payBlock() {
  if (isDemo) return "";
  if (!cur.paid) return `<div class="c" style="margin-bottom:14px"><h2>Готівка і картка</h2><p class="s" style="margin-top:6px">За ці дні каса ще не передала спосіб оплати. Запустіть на касі Uvimknuty-avto з нового архіву.</p>${staffNote(per.days)}</div>`;
  const l = [["Готівка", cashOf(cur), cashOf(prv), "var(--redtx)"], ["Картка", cur.card, prv.card, "var(--bar)"]];
  return `<div class="c" style="margin-bottom:14px"><h2>Готівка і картка</h2><div style="display:flex;gap:2px;height:16px;margin:14px 0" aria-hidden="true">${l.filter(x => x[1] > 0).map(x => `<i style="flex:${x[1]} 0 0;background:${x[3]};border-radius:4px"></i>`).join("")}</div>
  <div class="g g3" style="margin:0">${l.map(x => `<div><div class="l"><i style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${x[3]}"></i>${x[0]}</div><div class="v">${G(x[1])}</div><div class="s">${P(x[1] / cur.paid)} від виручки${prv.paid ? `, ${prevName().toLowerCase()} ${G(x[2])} ${delta(x[1], x[2])}` : ""}</div></div>`).join("")}</div>${cur.paid < cur.rev - 1 ? `<p class="s" style="margin-top:10px">Спосіб оплати відомий для ${P(cur.paid / cur.rev)} виручки.</p>` : ""}${staffNote(per.days)}</div>`;
}
function payTable(days, a) {
  const l = days.filter(d => a.day[d].paid || base.staff.get(d)).reverse(); if (isDemo || !l.length) return "";
  const row = (n, x, ds) => `<td>${n}</td><td>${x.paid ? G(cashOf(x)) : "—"}</td><td>${x.paid ? G(x.card) : "—"}</td><td><b>${G(x.rev)}</b></td><td>${G(staffOf(ds).a)}</td>`;
  return `<div class="c" style="margin-bottom:14px"><h2>Готівка і картка по днях</h2><p class="s" style="margin:4px 0 10px">Картку звіряйте з терміналом, готівку зі скринькою. Чек рахується в той день, коли його відкрили. Персонал у виручку не входить.</p><div class="scroll"><table><thead><tr><th>День</th><th>Готівка</th><th>Картка</th><th>Виручка</th><th>Персонал</th></tr></thead><tbody>${l.map(d => `<tr>${row(dm(d), a.day[d], [d])}</tr>`).join("")}<tr>${row("<b>Разом</b>", a, days)}</tr></tbody></table></div></div>`;
}
function hourCard() {
  const o = D.hourly(base.by, per.days, base.exp, base.costs, meta.open, limitOf), l = o.rows; if (!l.length || !base.exp.length) return "";
  const n = o.days, end = l.at(-1), k = cur.known ? 1 - cur.cost / cur.known : 0, top = Math.max(...l.map(x => Math.abs(x.res))) || 1, sg = v => (v > 0 ? "+" : v < 0 ? "−" : "") + G(Math.abs(v)), live = limitOf(S.end) < 24 && per.days.length === 1;
  const plus = l.find((x, i) => x.sum >= 0 && l.slice(i).every(y => y.sum >= 0)), cl = v => v < 0 ? "dn" : "up", W = ([a, b]) => `${a}:00–${b}:00`;
  return `<div class="c" style="margin-bottom:14px"><h2>Чи заробили за годину</h2><p class="s" style="margin:4px 0 0">${span(per.days)}${n > 1 ? `, у середньому за один робочий день (днів: ${N(n)})` : live ? `, за повні години до ${end.h + 1}:00` : ""}.</p>
  <div class="g g3" style="margin:14px 0">${fact(live ? "Результат на цю годину" : "Результат за день", `<span class="${cl(end.sum)}">${sg(end.sum / n)}</span>`, plus ? `у плюсі з ${plus.h + 1}:00` : live ? "у плюс ще не вийшли" : "день закінчили в мінусі")}${fact("Година роботи коштує", G(o.one), "оренда, зарплата, комунальні та інше")}${fact("Щоб година була в нуль", k > 0 ? G(o.one / k) : "—", "потрібно виручки за годину")}</div>
  <div class="scroll"><table><thead><tr><th>Година</th><th>Заробили</th><th>Разом з початку дня</th><th>Виручка</th><th>Продукти</th><th>Витрати</th></tr></thead><tbody>${l.map(x => `<tr><td style="white-space:nowrap">${x.h}–${x.h + 1}</td><td><b class="${cl(x.res)}">${sg(x.res / n)}</b><i aria-hidden="true" style="display:block;height:5px;margin:4px 0 0 auto;border-radius:3px;width:${Math.max(2, Math.abs(x.res) / top * 90)}px;background:var(--${x.res < 0 ? "bad" : "ok"})"></i></td><td class="${cl(x.sum)}">${sg(x.sum / n)}</td><td>${G(x.rev / n)}</td><td>${G(x.cost / n)}</td><td>${G(x.fix / n)}</td></tr>`).join("")}</tbody></table></div>
  <p class="s" style="margin-top:10px">Витрати дня з розділу «Фінанси» поділено порівну на години роботи: будні ${W(meta.open)}, вихідні ${W(meta.open.slice(2))}. Години можна змінити у розділі «Каса».${costNote(cur) ? ` Увага: ${costNote(cur)}, тому заробіток трохи завищений.` : ""}</p></div>`;
}
function home() {
  const T = last14(), dd = D.agg(base.by, T, base.costs).day, gr = x => x.known - x.cost;
  const card = (id, icon, label, val, sub, a, b, fmt, series, bad, car) => `<div class="c ${car ? "car" : ""}"><div class="l">${ic(icon)}${label}</div><div class="v">${val}</div><div class="s">${sub}</div>${svg("sp" + id, label + " за 14 днів", "sp")}<div class="cmp"><span class="s">${prevName()}</span><span>${per.has && b != null ? fmt(b) + " " + delta(a, b, bad) : "немає даних"}</span></div></div>`;
  const hs = cur.hours.map((v, i) => i).filter(i => cur.hours[i] || prv.hours[i]), h0 = Math.min(...hs), h1 = Math.max(...hs), H = hs.length ? D.range("2000-01-01", D.add("2000-01-01", h1 - h0)).map((_, i) => h0 + i) : [];
  const cats = [...cur.cats].sort((a, b) => b[1] - a[1]), at = attention(), c1 = cur.rev ? cur.disc / (cur.rev + cur.disc) : 0;
  $("#view").innerHTML = `<div class="g g2"><button class="c red" data-open="rev"><div class="l">${ic("rev")}Виручка після знижок</div><div class="v">${G(cur.rev)}</div><div class="cmp"><span class="s">${prevName()}</span><span>${per.has ? G(prv.rev) + " " + delta(cur.rev, prv.rev) : "немає даних"}</span></div>${svg("rv", "Виручка за 14 днів", "sp")}<div class="s">Останні 14 днів</div></button>
  <div class="c dk"><div class="hd" style="margin:0"><div class="l">${ic("clock")}Виручка по годинах</div>${H.length ? `<button class="pill" style="background:#33211d" data-open="hours">Таблиця</button>` : ""}</div>${H.length ? svg("hr", "Виручка по годинах") + key(span(per.days), per.has && span(per.prev), RED) : `<p class="s" style="padding:40px 0">У завантаженому файлі немає часу продажу.</p>`}</div></div>
  <div class="g g4">${card(1, "bill", "Чеки", cur.n == null ? "—" : N(cur.n), cur.n == null ? "немає номерів чеків" : `${N(cur.n / per.days.length)} на день`, cur.n, prv.n, N)}
  ${card(2, "tag", "Середній чек", G(cur.avg), cur.n ? `${N(cur.qty / cur.n, 1)} позиц. на чек` : "", cur.avg, prv.avg, G, 0, 0, 1)}
  ${card(3, "rev", "Валовий прибуток", cur.known ? G(gr(cur)) : "—", cur.known ? `${P(gr(cur) / cur.known)} від виручки` : "додайте собівартість", gr(cur), prv.known ? gr(prv) : null, G)}
  ${card(4, "box", "Собівартість", cur.known ? G(cur.cost) : "—", cur.known ? costNote(cur) || `${P(cur.cost / cur.known)} від виручки` : "додайте в картках страв", cur.cost, prv.known ? prv.cost : null, G, 0, 1)}
  ${card(5, "pct", "Знижки", G(cur.disc), `${P(c1)} від суми до знижок`, cur.disc, prv.disc, G, 0, 1)}
  ${card(6, "user", "Впізнані гості", N(cur.guests.size), "ім'я або телефон у чеку", cur.guests.size, prv.guests.size, N)}
  ${card(7, "menu", "Продано порцій", N(cur.qty), `різних позицій: ${N(cur.items.size)}`, cur.qty, prv.qty, N)}
  ${card(8, "finance", "Інші витрати", G(ex.sum), "оренда, зарплата, податки", ex.sum, exP.sum || null, G, 0, 1)}</div>
  ${hourCard()}${payBlock()}
  <div class="g gh"><div class="c"><h2>З чого склалася виручка</h2><div style="margin-top:8px">${cats.slice(0, 8).map(([c, a]) => bar(c, a, cur.rev, cats[0][1])).join("") || `<p class="s">Немає продажів.</p>`}</div></div>
  <div class="c"><h2>Де потрібна увага</h2><div style="margin-top:8px">${at.map(a => `<button class="at" data-go="${a[2]}"><b>${esc(a[0])}</b><small>${esc(a[1])}</small></button>`).join("") || `<p class="s">Відхилень не видно.</p>`}</div></div></div>`;
  chart2($("#rv"), T.map(d => dd[d].rev), T);
  if (H.length) chart($("#hr"), { x: H, full: H.map(h => h + ":00"), a: H.map(h => cur.hours[h]), b: per.has ? H.map(h => prv.hours[h]) : null, na: span(per.days), nb: span(per.prev), fmt: G, col: RED, wide: 30 });
  const gd = d => new Set((base.by.get(d) || []).filter(r => r.g).map(r => r.g + r.p)).size, ed = D.spend(base.exp, T, base.by).day;
  [x => x.orders, x => x.orders ? x.rev / x.orders : 0, gr, x => x.cost, x => x.disc, (x, d) => gd(d), x => x.qty, (x, d) => ed[d] || 0].forEach((f, i) => spark("sp" + (i + 1), T.map(d => f(dd[d], d))));
}
function chart2(el, v, T) { const f = () => { const w = el.clientWidth, m = Math.max(1, ...v), b = w / v.length; el.innerHTML = v.map((q, i) => `<rect x="${i * b + b * .3}" y="${44 - 42 * q / m}" width="${b * .4}" height="${42 * q / m}" rx="2" fill="#fff" opacity="${i === v.length - 1 ? 1 : .5}"/>`).join(""); }; charts.push(f); f(); el.onpointermove = e => { const i = Math.min(13, Math.max(0, Math.floor((e.clientX - el.getBoundingClientRect().left) / el.clientWidth * 14))); showTip(e, dm(T[i]) + "\n" + G(v[i])); }; el.onpointerleave = hideTip; }
const bar = (l, a, tot, mx, sub) => `<div class="r"><span>${esc(l)}${sub ? ` <small class="s">${esc(sub)}</small>` : ""}</span><b>${G(a)}</b><span>${tot > 0 ? P(a / tot) : ""}</span><u style="width:${Math.max(.5, a / mx * 100)}%"></u></div>`;

function menuList() {
  const dr = new Map(drift().map(x => [x.i, x.c])); let l = [...cur.items.values()].map(x => ({ ...x, ch: dr.get(x.i) }));
  const half = l.reduce((s, x) => s + x.q, 0) * .5; let z = 0; const hot = new Set([...l].sort((a, b) => b.q - a.q).filter(x => (z += x.q) - x.q < half).map(x => x.i));
  if (S.f === "hot") l = l.filter(x => hot.has(x.i)); if (S.f === "rare") l = l.filter(x => x.q / cur.qty < .02); if (S.f === "up") l = l.filter(x => x.ch > .1); if (S.f === "down") l = l.filter(x => x.ch < -.1);
  const q = S.q.trim().toLowerCase(); if (q) l = l.filter(x => (x.i + x.c).toLowerCase().includes(q));
  return l.sort((a, b) => S.sort === "p" ? (b.kr - b.k) - (a.kr - a.k) : b[S.sort] - a[S.sort]);
}
const seg = (n, v, o) => `<div class="seg" role="group">${o.map(([k, t]) => `<button data-set="${n}" data-v="${k}" aria-pressed="${k === v}">${t}</button>`).join("")}</div>`;
const pills = (n, v, o) => o.map(([k, t]) => `<button class="pill" style="background:${k === v ? "" : "var(--soft)"}" data-set="${n}" data-v="${k}" aria-pressed="${k === v}">${t}</button>`).join("");
function menuRows() {
  const l = menuList();
  $("#rows").innerHTML = l.slice(0, 200).map((x, n) => `<tr data-k="${esc(x.i)}"><td><div class="it">${dish(x.i, x.c)}<button>${esc(x.i)}<small>${esc(x.c)}</small></button></div></td><td><b>${N(x.q, 1)}</b></td><td>${G(x.a)}</td><td>${x.kr ? `${G(x.kr - x.k)}<br><span class="s">${P((x.kr - x.k) / x.kr)}</span>` : `<span class="s">немає</span>`}</td><td>${x.ch == null ? "—" : `<span class="${x.ch > .005 ? "up" : x.ch < -.005 ? "dn" : ""}">${x.ch >= 0 ? "+" : "−"}${N(Math.abs(x.ch) * 100)} %</span>`}</td></tr>`).join("") || `<tr><td colspan="5">Нічого не знайдено.</td></tr>`;
}
function menu() {
  $("#view").innerHTML = `<div class="c"><div class="hd"><div><h2>Рейтинг страв</h2><p class="s">${span(per.days)}, позицій: ${N(cur.items.size)}. ${costNote(cur)}</p></div>${seg("sort", S.sort, [["q", "Порції"], ["a", "Виручка"], ["p", "Прибуток"]])}</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">${pills("f", S.f, [["all", "Усі"], ["hot", "Ходові"], ["rare", "Рідко купують"], ["up", "Попит зріс"], ["down", "Попит знизився"]])}</div>
  <input class="in" id="q" type="search" placeholder="Знайти страву або категорію" aria-label="Пошук страви" value="${esc(S.q)}">
  <div class="scroll"><table><thead><tr><th>Страва</th><th>Продано</th><th>Виручка</th><th>Прибуток</th><th>За тиждень</th></tr></thead><tbody id="rows"></tbody></table></div></div>`;
  menuRows(); $("#q").oninput = e => { S.q = e.target.value; menuRows(); };
}

function guests() {
  const m = new Map();
  for (const r of base.rows) if (r.g) {
    const k = r.g + "|" + r.p; let g = m.get(k); if (!g) m.set(k, g = { k, g: r.g, p: r.p, a: 0, v: new Set(), first: r.d, last: r.d, mon: {}, it: new Map() });
    g.a += r.a; g.v.add(r.d + "|" + (r.o ?? "")); if (r.d < g.first) g.first = r.d; if (r.d > g.last) g.last = r.d; g.mon[r.d.slice(0, 7)] = (g.mon[r.d.slice(0, 7)] || 0) + r.a; g.it.set(r.i, (g.it.get(r.i) || 0) + r.q);
  }
  return [...m.values()].map(g => ({ ...g, n: g.v.size, avg: g.a / g.v.size, ago: D.diff(g.last, base.last) }));
}
const SEG = { top: ["Усі гості", "за весь час", () => true], fresh: ["Нові", "перший візит за 30 днів", g => D.diff(g.first, base.last) < 30 && D.diff(base.first, base.last) >= 30], act: ["Активні", "були за останні 14 днів", g => g.ago <= 14], cool: ["Втрачають інтерес", "не були 15–60 днів", g => g.ago > 14 && g.ago <= 60], gone: ["Давно не були", "понад 60 днів", g => g.ago > 60] };
function guestRows() {
  const q = S.gq.trim().toLowerCase(), l = base.guests.filter(SEG[S.seg][2]).filter(g => !q || (g.g + g.p).toLowerCase().includes(q)).sort((a, b) => S.gsort === "ago" ? b.ago - a.ago : b[S.gsort] - a[S.gsort]);
  $("#grows").innerHTML = l.slice(0, 100).map(g => `<tr data-k="${esc(g.k)}"><td><div class="it"><button>${esc(g.g)}<small>${g.p ? "•• " + esc(g.p) : "без телефону"}</small></button></div></td><td><b>${G(g.a)}</b></td><td>${N(g.n)}</td><td>${G(g.avg)}</td><td>${dm(g.last)}</td></tr>`).join("") || `<tr><td colspan="5">Нікого не знайдено.</td></tr>`;
  $("#gcount").textContent = `Гостей: ${N(l.length)}${l.length > 100 ? ", показано перших 100" : ""}`;
}
function guestsView() {
  if (!base.guests.length) { $("#view").innerHTML = `<div class="c"><h2>У вивантаженні немає гостей</h2><p style="margin-top:8px;max-width:60ch">Щоб побачити постійних гостей і тих, хто перестав приходити, у файлі з каси має бути колонка з іменем або телефоном клієнта. Вона з'являється, якщо в касі працює програма лояльності.</p><p style="margin-top:16px"><a href="#connect">Завантажити інший файл</a></p></div>`; return; }
  const l = base.guests.filter(SEG[S.seg][2]), sum = l.reduce((s, g) => s + g.a, 0), v = l.reduce((s, g) => s + g.n, 0);
  $("#view").innerHTML = `<div class="g" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${Object.entries(SEG).map(([k, s]) => `<button class="c ${k === S.seg ? "red" : ""}" data-set="seg" data-v="${k}" aria-pressed="${k === S.seg}"><div>${s[0]}</div><div class="v" style="font-size:28px;margin:4px 0">${N(base.guests.filter(s[2]).length)}</div><div class="s">${s[1]}</div></button>`).join("")}</div>
  <div class="g g3"><div class="c"><div class="l">${ic("rev")}Сума покупок</div><div class="v">${G(sum)}</div></div><div class="c"><div class="l">${ic("bill")}Візитів</div><div class="v">${N(v)}</div></div><div class="c"><div class="l">${ic("tag")}Середній чек групи</div><div class="v">${G(v ? sum / v : null)}</div></div></div>
  <div class="c"><div class="hd"><div><h2>${SEG[S.seg][0]}</h2><p class="s" id="gcount"></p></div>${seg("gsort", S.gsort, [["a", "Сума"], ["n", "Візити"], ["ago", "Давність"]])}</div><input class="in" id="gq" type="search" placeholder="Ім'я або останні цифри телефону" aria-label="Пошук гостя" value="${esc(S.gq)}"><div class="scroll"><table><thead><tr><th>Гість</th><th>Сума</th><th>Візити</th><th>Середній чек</th><th>Останній візит</th></tr></thead><tbody id="grows"></tbody></table></div></div>`;
  guestRows(); $("#gq").oninput = e => { S.gq = e.target.value; guestRows(); };
}

function articles() {
  const l = ex.list.map(e => ({ n: e.cat, a: e.a, sup: [...e.sup].sort((a, b) => b[1] - a[1]), was: exP.list.find(x => x.cat === e.cat)?.a || 0 }));
  if (cur.cost) { const m = new Map(); for (const i of cur.items.values()) if (i.k) m.set(i.c, (m.get(i.c) || 0) + i.k); l.push({ n: "Собівартість продажів", a: cur.cost, sup: [...m].sort((a, b) => b[1] - a[1]), was: prv.cost, cogs: 1 }); }
  return l.filter(x => x.a > 0).sort((a, b) => b.a - a.a);
}
function river(el, arts, res) {
  const f = () => {
    const w = el.clientWidth, h = 470, tot = Math.max(cur.rev, arts.reduce((s, a) => s + a.a, 0)); if (!w || !(tot > 0)) return;
    let main = arts.slice(0, 7); const rest = arts.slice(7).reduce((s, a) => s + a.a, 0); if (rest) main.push({ n: "Решта витрат", a: rest, sup: [] });
    const out = res > 0 ? [...main, { n: "Залишається кав'ярні", a: res, me: 1 }] : main;
    const cs = [...cur.cats].filter(c => c[1] > 0).sort((a, b) => b[1] - a[1]), src = cs.slice(0, 6); const o = cs.slice(6).reduce((s, c) => s + c[1], 0); if (o) src.push(["Інше меню", o]);
    // колонка: висота за часткою, але не менше місця для двох рядків тексту
    const col = (vals, min, gap) => { const free = h - 12 - gap * (vals.length - 1) - min * vals.length, sum = vals.reduce((a, b) => a + b, 0) || 1; let y = 6; return vals.map(v => { const hh = min + free * v / sum, r = [y, hh]; y += hh + gap; return r; }); };
    const x0 = w * .15, x1 = w * .27, x2 = x1 + Math.max(108, w * .13), x3 = w * .53, x4 = x3 + Math.max(178, w * .17), x5 = w * .85;
    const band = (xa, ya, ha, xb, yb, hb, c, op) => { const m = (xa + xb) / 2; return `<path d="M${xa} ${ya}C${m} ${ya} ${m} ${yb} ${xb} ${yb}V${yb + hb}C${m} ${yb + hb} ${m} ${ya + ha} ${xa} ${ya + ha}Z" fill="${c}" opacity="${op}"/>`; };
    const cut = (s, n) => esc(s.length > n ? s.slice(0, n - 1) + "…" : s), ry = 70, rh = h - 140; let s = "", y = ry;
    col(src.map(c => c[1]), 38, 6).forEach(([yy, hh], i) => { const k = rh * src[i][1] / src.reduce((a, c) => a + c[1], 0); s += band(x0, yy, hh, x1, y, k, "var(--car)", i % 2 ? .45 : .7) + `<text x="${x0 - 8}" y="${yy + hh / 2 - 3}" text-anchor="end">${cut(src[i][0], 14)}</text><text x="${x0 - 8}" y="${yy + hh / 2 + 14}" text-anchor="end" font-weight="600">${short(src[i][1])} ₴</text>`; y += k; });
    y = ry; const sel = main.find(a => a.n === S.art) || main[0];
    col(out.map(a => a.a), 40, 6).forEach(([yy, hh], i) => {
      const a = out[i], k = rh * a.a / tot, on = a === sel; s += band(x2, y, k, x3, yy, hh, a.me ? "var(--red)" : "var(--car)", on || a.me ? .85 : .4); y += k;
      s += `<g ${a.me ? "" : `data-a="${esc(a.n)}" tabindex="0" role="button" aria-label="${esc(a.n)}"`}><rect x="${x3}" y="${yy}" width="${x4 - x3}" height="${hh}" rx="10" fill="${a.me ? "var(--red)" : "var(--soft)"}" stroke="${on ? "var(--bar)" : "none"}" stroke-width="2"/><text x="${x3 + 12}" y="${yy + hh / 2 - 3}" ${a.me ? 'style="fill:#fff"' : ""} font-weight="600">${cut(a.n, 23)}</text><text x="${x3 + 12}" y="${yy + hh / 2 + 14}" ${a.me ? 'style="fill:#fff"' : ""}>${G(a.a)}, ${cur.rev > 0 ? P(a.a / cur.rev) : ""}</text></g>`;
      if (on) { const sp = a.sup.slice(0, 5), more = a.sup.slice(5).reduce((q, z) => q + z[1], 0); if (more) sp.push(["Інші", more]); const gh = 46, y0 = Math.max(6, Math.min(h - 6 - gh * sp.length, yy + hh / 2 - gh * sp.length / 2)); let z = yy; const st = sp.reduce((q, v) => q + v[1], 0) || 1; sp.forEach((v, j) => { const q = hh * v[1] / st; s += band(x4, z, q, x5, y0 + j * gh + 4, gh - 10, "var(--car)", .55) + `<text x="${x5 + 8}" y="${y0 + j * gh + 18}">${cut(v[0], 15)}</text><text x="${x5 + 8}" y="${y0 + j * gh + 34}" font-weight="600">${short(v[1])} ₴</text>`; z += q; }); }
    });
    s += `<rect x="${x1}" y="${ry}" width="${x2 - x1}" height="${rh}" rx="14" fill="var(--red)"/><g><text x="${(x1 + x2) / 2}" y="${h / 2 - 12}" text-anchor="middle" style="fill:#fff">Виручка</text><text x="${(x1 + x2) / 2}" y="${h / 2 + 12}" text-anchor="middle" style="font-size:17px;fill:#fff" font-weight="600">${short(cur.rev)} ₴</text></g>`;
    el.setAttribute("viewBox", `0 0 ${w} ${h}`); el.innerHTML = s;
  };
  charts.push(f); f();
}
function tipsView() {
  const now = D.iso(new Date()), end = base.last === now && base.last > base.first ? D.add(base.last, -1) : base.last;
  const r = Advice.advise({ by: base.by, exp: base.exp, costs: base.costs, open: meta.open, end });
  if (!r) { $("#view").innerHTML = `<div class="c"><h2>Порад ще немає</h2><p class="s" style="margin-top:6px">Потрібні продажі хоча б за 7 днів і собівартість страв.</p></div>`; return; }
  const b = r.base, st = t => meta.tips[t.id]?.s || "new", list = r.tips.filter(t => st(t) === S.adv), c = k => r.tips.filter(t => st(t) === k).length, all = r.tips.filter(t => st(t) !== "no").reduce((s, t) => s + t.sum, 0);
  // що змінилося відтоді, як пораду взяли: 30 днів до того проти днів після
  const eff = t => { const d = meta.tips[t.id]?.d; if (!d) return ""; const after = d < end ? D.range(D.add(d, 1), end) : []; if (after.length < 7) return `Взято ${dm(d)}. Порівняння з'явиться через тиждень.`; const f = T => { const a = D.agg(base.by, T, base.costs), n = T.filter(x => base.by.get(x)?.length).length || 1; return [a.rev / n, a.avg]; }, [r0, a0] = f(D.range(D.add(d, -30), D.add(d, -1))), [r1, a1] = f(after); return `Взято ${dm(d)}. Виручка на день: було ${G(r0)}, стало ${G(r1)}. Середній чек: було ${G(a0)}, стало ${G(a1)}.`; };
  const btn = (t, s, n) => st(t) === s ? "" : `<button class="pill" style="background:var(--soft)" data-tip="${t.id}" data-st="${s}" ${db && !isDemo ? "" : "disabled"}>${n}</button>`;
  $("#view").innerHTML = `<div class="g g2"><div class="c ${b.gap > 0 ? "red" : "car"}"><div class="l">${ic("rev")}${b.gap > 0 ? "До нуля не вистачає" : "Заробляєте"}</div><div class="v">${G(Math.abs(b.gap))}</div><div class="s">прибутку на день, у середньому за ${span([b.from, b.to])}</div></div>
  <div class="c"><h2>Як вийти в плюс</h2>${b.gap > 0 ? `<p style="margin-top:8px">Щоб день був хоча б у нуль, потрібно <b>${G(b.need)}</b> виручки, зараз ${G(b.rev)}. Це можна зробити трьома шляхами або потроху кожним:</p><div class="g g3" style="margin:14px 0 0">${fact("Більше чеків", `${N(Math.round(b.bills))} → ${N(Math.ceil(b.need / b.avg))} на день`, "із теперішнім середнім чеком")}${fact("Більший чек", `${G(b.avg)} → ${G(b.need / b.bills)}`, "із теперішньою кількістю гостей")}${fact("Менші витрати", `−${G(b.gap)} на день`, "із теперішньою виручкою")}</div>` : `<p style="margin-top:8px">Виручка ${G(b.rev)} на день, а для нуля досить ${G(b.need)}. Тепер завдання: втримати витрати й піднімати середній чек (зараз ${G(b.avg)}).</p>`}</div></div>
  ${all ? `<p style="margin:4px 4px 14px">Усі поради разом оцінюю приблизно в <b>${G(all)}</b> на місяць, але частина з них перетинається. Реалістично розраховуйте на половину: <b>${G(all / 2)}</b>.${b.month < 0 ? ` Зараз місяць закінчується мінусом ${G(-b.month)}.` : ""} Беріть дві-три поради одночасно, не всі одразу.</p>` : ""}
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">${[["new", "Нові"], ["do", "У роботі"], ["done", "Зроблено"], ["no", "Не підходить"]].map(([k, n]) => `<button class="pill" data-set="adv" data-v="${k}" aria-pressed="${S.adv === k}">${n}: ${c(k)}</button>`).join("")}</div>
  ${list.map((t, i) => `<div class="c tipc"><div class="hd"><div><p class="s">${esc(t.area)}</p><h2>${esc(t.title)}</h2></div>${t.sum ? `<div class="tsum"><b>≈ +${G(t.sum)}</b><span class="s">на місяць</span></div>` : ""}</div><p>${esc(t.why)}</p>
  <details data-id="${t.id}" ${S.advOpen?.has(t.id) || (i < 2 && !S.advOpen) || st(t) === "do" ? "open" : ""}><summary>Що зробити</summary><ol>${t.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol></details>
  <p class="s">${t.sum ? "Припущення: " : ""}${esc(t.how)}.</p>${eff(t) ? `<p class="s" style="margin-top:6px"><b>${eff(t)}</b></p>` : ""}<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">${btn(t, "do", "Беру в роботу")}${btn(t, "done", "Зроблено")}${btn(t, "no", "Не підходить")}${btn(t, "new", "Повернути в нові")}</div></div>`).join("") || `<div class="c"><p>Тут поки порожньо.</p></div>`}<p class="msg" id="tmsg" role="status"></p>
  <p class="s" style="margin:14px 4px 0">Період розрахунку: ${span([b.from, b.to])}. Суми це оцінки з припущеннями, а не обіцянка. Норми зарплати й оренди це загальні орієнтири для кафе, а не дані саме вашого міста.</p>`;
  for (const d of document.querySelectorAll(".tipc details")) d.querySelector("summary").onclick = () => setTimeout(() => { S.advOpen = new Set([...document.querySelectorAll(".tipc details[open]")].map(x => x.dataset.id)); });
  for (const x of document.querySelectorAll("[data-tip]")) x.onclick = async () => {
    const id = x.dataset.tip, s = x.dataset.st, tips = { ...meta.tips }, was = tips[id];
    if (s === "new") delete tips[id]; else tips[id] = { s, d: s === "no" ? "" : was?.d || now };
    try { await saveMeta({ tips: JSON.stringify(tips) }); meta.tips = tips; render(); } catch (e) { $("#tmsg").textContent = why(e); }
  };
}
function finance() {
  const arts = articles(), tot = arts.reduce((s, a) => s + a.a, 0), res = cur.rev - tot, wt = prv.cost + exP.sum, sel = arts.find(a => a.n === S.art) || arts[0], cg = arts.find(a => a.cogs);
  const days = per.days.length < 7 ? D.range(D.add(S.end, -13), S.end) : per.days, dA = D.agg(base.by, days, base.costs), dE = D.spend(base.exp, days, base.by), pd = { rev: d => dA.day[d].rev, exp: d => dA.day[d].cost + (dE.day[d] || 0), res: d => dA.day[d].rev - dA.day[d].cost - (dE.day[d] || 0) }[S.fin];
  const c100 = [...arts.map(a => [a.n, a.a]), ...(res > 0 ? [["Залишається кав'ярні", res]] : [])].sort((a, b) => b[1] - a[1]);
  const mine = [...realExp].sort((a, b) => b.d.localeCompare(a.d));
  $("#view").innerHTML = `<div class="g g3"><div class="c red"><div class="l">${ic("rev")}Доходи</div><div class="v">${G(cur.rev)}</div><div class="s">${per.has ? G(prv.rev) + " минулий період" : ""} ${delta(cur.rev, prv.rev)}</div></div><div class="c"><div class="l">${ic("finance")}Витрати</div><div class="v">${G(tot)}</div><div class="s">${per.has ? G(wt) + " минулий період" : ""} ${delta(tot, wt, 1)}</div></div><div class="c car"><div class="l">${ic("box")}Розрахунковий результат</div><div class="v">${G(res)}</div><div class="s">${cur.rev > 0 ? P(res / cur.rev) + " від доходів" : ""}</div></div></div>
  <div class="c" style="margin-bottom:14px"><h2>Ріка грошей</h2><p class="s" style="margin:4px 0 10px">Що ширший потік, то більше грошей. Натисніть на статтю, щоб побачити, з чого вона складається.</p>
  ${arts.length && cur.rev > 0 ? `<div class="scroll"><svg class="river" id="riv" role="group" aria-label="Потік грошей від виручки до витрат"></svg></div><p style="margin-top:12px"><b>${esc(sel.n)}</b>: ${cur.rev > 0 ? P(sel.a / cur.rev) + " виручки" : ""}${per.has && prv.rev && sel.was ? `, минулого періоду було ${P(sel.was / prv.rev)}` : ""}.</p>` : `<p>Додайте витрати нижче або собівартість у картках страв, і тут з'явиться схема.</p>`}
  ${costNote(cur) ? `<p class="s" style="margin-top:8px">Увага: ${costNote(cur)}, тому реальний результат менший.</p>` : ""}${cur.odd.size ? `<p class="s" style="margin-top:8px">Не враховано собівартість із каси, бо вона більш ніж удвічі вища за ціну: ${[...cur.odd].map(esc).join(", ")}. Вкажіть правильну в картці страви.</p>` : ""}</div>
  <div class="g gh"><div class="c dk"><div class="hd"><h2>Динаміка</h2>${seg("fin", S.fin, [["rev", "Доходи"], ["exp", "Витрати"], ["res", "Результат"]]).replace('class="seg"', 'class="seg" style="background:#33211d"')}</div>${svg("fd", "Динаміка по днях", "ch tall")}<p class="s" style="margin-top:8px">${span(days)}. Місячні суми розподілено по днях місяця.</p></div>
  <div class="c"><h2>Куди йдуть 100 ₴ виручки</h2><div style="margin-top:8px">${cur.rev > 0 ? c100.map(([n, a]) => `<div class="r"><span>${esc(n)}</span><b>${N(a / cur.rev * 100, 1)} ₴</b><span></span><u style="width:${a / c100[0][1] * 100}%;${n.startsWith("Залиш") ? "background:var(--redtx)" : ""}"></u></div>`).join("") : ""}</div></div></div>
  ${payTable(days, dA)}
  <div class="c" style="margin-bottom:14px"><h2>Додати витрату</h2><p class="s" style="margin:4px 0 14px">${isDemo ? "Спершу завантажте продажі у розділі «Каса»: зараз показано демо." : "Продукти сюди не вносьте: вони вже враховані через собівартість страв."}</p>
  <form id="ef" class="f"><label>Стаття<select class="in" id="ecat">${CATS.map(c => `<option>${esc(c)}</option>`)}</select></label><label>Сума, ₴<input class="in" id="esum" inputmode="decimal" required></label><label>Дата<input class="in" id="edate" type="date" value="${D.iso(new Date())}" required></label><label>Кому<input class="in" id="esup" maxlength="60" placeholder="Необов'язково"></label><label>Як часто<select class="in" id="erep"><option value="month">Щомісяця</option><option value="day">Кожен робочий день</option><option value="week">Робочі дні, крім сб і нд</option><option value="one">Лише за цей місяць</option><option value="">Один раз</option></select></label><button class="go" ${isDemo || !db ? "disabled" : ""}>Додати</button></form><p class="msg" id="emsg" role="status"></p></div>
  ${!isDemo && mine.length ? `<div class="c"><h2>Внесені витрати</h2><div class="scroll"><table><thead><tr><th>Стаття</th><th>Дата</th><th>Сума</th><th></th></tr></thead><tbody>${mine.slice(0, 200).map(e => `<tr><td>${esc(e.cat)} <span class="s">${esc(e.sup || "")}</span></td><td>${e.rep ? ({ day: "Кожен робочий день", week: "Робочі дні, крім сб і нд" }[e.rep] || "Щомісяця") + `<br><span class="s">з ${dm(e.d)}</span>` : e.monthly ? MS[+e.d.slice(5, 7) - 1] + " " + e.d.slice(0, 4) : dm(e.d)}</td><td>${G(e.a, 2)}</td><td><button class="pill" style="background:var(--soft)" data-del="${esc(e.id)}">Видалити</button></td></tr>`).join("")}</tbody></table></div></div>` : ""}`;
  if ($("#riv")) river($("#riv"), arts, res);
  chart($("#fd"), { x: days.map(d => +d.slice(8)), full: days.map(dm), a: days.map(pd), fmt: G, type: "line", col: RED });
  $("#ef").onsubmit = async e => {
    e.preventDefault(); const a = D.num($("#esum").value), m = $("#emsg"); if (!(a > 0)) { m.textContent = "Вкажіть суму числом, наприклад 62000."; return; }
    try { await db.collection("expenses").add({ d: $("#edate").value, cat: $("#ecat").value, sup: $("#esup").value.trim(), a, ...({ month: { rep: "month" }, day: { rep: "day" }, week: { rep: "week" }, one: { monthly: true } }[$("#erep").value] || {}) }); if ($("#emsg")) $("#emsg").textContent = "Витрату додано."; } catch (x) { if ($("#emsg")) $("#emsg").textContent = why(x); }
  };
}
const why = e => e?.code === "quota_exceeded" ? "Сховище заповнене. Видаліть старі дані." : e?.code === "invalid_argument" ? "Не збережено: немає права змінювати дані або файл завеликий." : "Не вдалося зберегти. Перевірте інтернет і спробуйте ще раз.";

/* ---------- каса ---------- */
const LETTER = `Добрий день! Я користуюся вашою касою у своєму кафе. Підкажіть, будь ласка:
1. Як вивантажити продажі по позиціях у CSV або Excel? Потрібні: дата й час, номер чека, товар, категорія, кількість, сума після знижки, знижка, собівартість, клієнт.
2. Чи є у вас API або вебхуки для отримання чеків? Якщо так, надішліть посилання на документацію та ключ доступу лише для читання.
3. Чи можна налаштувати щоденну автоматичну відправку такого звіту?`;
function connect() {
  const m = S.imp, st = dbState;
  $("#view").innerHTML = `<div class="g g2"><div class="c red"><div class="l">${ic("connect")}Стан</div><div class="v" style="font-size:30px">${isDemo ? "Демо-дані" : N(base.by.size) + " дн. продажів"}</div><p class="s">${isDemo ? "Завантажте перший файл, і демо зникне." : `${dm(base.first)} ${base.first.slice(0, 4)} – ${dm(base.last)} ${base.last.slice(0, 4)}`}</p><p class="s" style="margin-top:10px">${st === "ok" ? "Дані зберігаються приватно в цій сторінці." : st === "wait" ? "З'єднуюся зі сховищем…" : "Сховище недоступне: увійдіть у Claude. Файл можна переглянути, але не зберегти."}</p>${st === "ok" ? `<p class="s" style="margin:10px 0" id="sync" role="status">${esc(syncMsg)}</p><button class="pill" id="syncnow">Оновити зараз</button>` : ""}</div>
  <div class="c"><h2>Завантажити продажі з каси</h2><label class="drop" id="drop" style="margin-top:14px"><input type="file" id="file" accept=".csv,.xlsx,.xls,.txt,.tsv"><b>Оберіть файл CSV або Excel</b><span class="s">або перетягніть його сюди. Підійде звіт «Продажі по товарах» або «Чеки».</span></label><p class="msg" id="imsg" role="status">${esc(m?.msg || "")}</p></div></div>
  <div id="map"></div>
  <div class="g gh"><div class="c"><h2>Як підключити касу</h2><ol><li>На комп'ютері з «Підкова MagicPot» запустіть файл <b>Vyvantazhyty-prodazhi.bat</b>. Він лише читає базу.</li><li>Поруч з'явиться файл <b>prodazhi_….csv</b>. Завантажте його тут.</li><li>Перевірте, чи збігається виручка зі Z-звітом, і збережіть.</li><li>День, завантажений повторно, замінюється, а не подвоюється.</li><li>Щоб не робити цього вручну, один раз запустіть на касі <b>Uvimknuty-avto.bat</b>, а потім <b>Shchohodyny.bat</b>: продажі надходитимуть самі щогодини з 8:05 до 21:05 і о 00:00.</li></ol></div>
  <div class="c"><div class="hd"><h2>Лист у підтримку каси</h2><button class="pill" style="background:var(--soft)" id="copy">Копіювати</button></div><p class="s" style="white-space:pre-line">${esc(LETTER)}</p></div></div>
  <div class="c"><h2>Налаштування</h2><form class="f" id="nf" style="margin-top:12px"><label>Назва кав'ярні<input class="in" id="nm" maxlength="60" value="${esc(meta.name)}"></label>${["Будні: відкриття", "Будні: закриття", "Сб і нд: відкриття", "Сб і нд: закриття"].map((t, i) => `<label>${t}<input class="in" id="op${i}" type="number" min="0" max="24" step="1" value="${meta.open[i]}"></label>`).join("")}<button class="go" ${db ? "" : "disabled"}>Зберегти</button>${isDemo ? "" : `<button type="button" class="pill" style="background:var(--soft)" id="wipe">Видалити всі продажі</button>`}</form><p class="msg" id="nmsg" role="status"></p></div>`;
  if ($("#syncnow")) $("#syncnow").onclick = () => sync(true);
  $("#file").onchange = e => e.target.files[0] && load(e.target.files[0]);
  const dr = $("#drop"); dr.ondragover = e => { e.preventDefault(); dr.classList.add("on"); }; dr.ondragleave = () => dr.classList.remove("on"); dr.ondrop = e => { e.preventDefault(); dr.classList.remove("on"); e.dataTransfer.files[0] && load(e.dataTransfer.files[0]); };
  $("#copy").onclick = async e => { const b = e.target; try { await navigator.clipboard.writeText(LETTER); b.textContent = "Скопійовано"; } catch { b.textContent = "Виділіть текст вручну"; } };
  $("#nf").onsubmit = async e => { e.preventDefault(); const o = [0, 1, 2, 3].map(i => $("#op" + i).value === "" ? NaN : +$("#op" + i).value); if (!okOpen(o)) { $("#nmsg").textContent = "Вкажіть цілі години, наприклад 8 і 20."; return; } try { await saveMeta({ name: $("#nm").value.trim(), open: o.join(",") }); if ($("#nmsg")) $("#nmsg").textContent = "Збережено."; } catch (x) { if ($("#nmsg")) $("#nmsg").textContent = why(x); } };
  if ($("#wipe")) $("#wipe").onclick = async e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Точно видалити? Натисніть ще раз"; return; } b.disabled = true; S.busy = true; try { for (const d of [...base.by.keys()]) await retry(() => db.doc("sales/" + d).delete()); } catch (x) { $("#nmsg").textContent = why(x); } S.busy = false; refresh(); };
  if (m?.rows) mapping();
}
const okOpen = o => o.length === 4 && o.every(x => Number.isInteger(x) && x >= 0 && x <= 24) && o[0] < o[1] && o[2] < o[3];
const saveMeta = p => db.doc("meta/main").set({ name: meta.name, costs: JSON.stringify(meta.costs), open: meta.open.join(","), tips: JSON.stringify(meta.tips), ...p });
let lib;
const xlsx = () => lib ||= new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"; s.onload = () => ok(XLSX); s.onerror = () => { lib = null; no(); }; document.head.append(s); });
async function load(f) {
  $("#imsg").textContent = "Читаю файл…"; S.imp = null; $("#map").innerHTML = "";
  try {
    const X = await xlsx(), b = new Uint8Array(await f.arrayBuffer()); let wb;
    const bin = (b[0] === 0x50 && b[1] === 0x4b) || (b[0] === 0xd0 && b[1] === 0xcf);
    if (bin) wb = X.read(b, { type: "array" });
    else { let t; if (b[0] === 0xff && b[1] === 0xfe) t = new TextDecoder("utf-16le").decode(b); else try { t = new TextDecoder("utf-8", { fatal: true }).decode(b); } catch { t = new TextDecoder("windows-1251").decode(b); } wb = X.read(t.replace(/^\ufeff/, ""), { type: "string", raw: true }); }
    const all = wb.SheetNames.map(n => X.utils.sheet_to_json(wb.Sheets[n], { header: 1, raw: true, defval: "" })).filter(r => r.length > 1);
    if (!all.length) throw 0;
    const pick = all.map(r => ({ r, g: D.guess(r) })).sort((a, c) => c.g.n - a.g.n || c.r.length - a.r.length)[0];
    S.imp = { name: f.name, rows: pick.r, head: pick.g.head, map: pick.g.map, day: D.iso(new Date()), msg: `Файл «${f.name}» прочитано.` };
    $("#imsg").textContent = S.imp.msg; mapping(); $("#map").scrollIntoView({ block: "start" });
  } catch { $("#imsg").textContent = "Не вдалося прочитати файл. Потрібен CSV, XLSX або XLS з таблицею продажів."; }
}
function mapping() {
  const m = S.imp, cols = m.rows[m.head] || [], w = Math.max(...m.rows.slice(0, 50).map(r => r.length)), name = i => String(cols[i] || "").trim() || "Колонка " + (i + 1);
  $("#map").innerHTML = `<div class="c" style="margin-bottom:14px"><h2>Перевірте колонки</h2><p class="s" style="margin:4px 0 14px">Я зіставив колонки за назвами. Обов'язкова лише сума (або ціна), решта додає можливостей.</p>
  <div class="f"><label>Рядок із заголовками<select class="in" id="m_head">${m.rows.slice(0, 25).map((r, i) => `<option value="${i}" ${i === m.head ? "selected" : ""}>${i + 1}: ${esc(r.filter(x => x !== "").slice(0, 3).join(", ").slice(0, 40))}</option>`).join("")}</select></label>
  ${D.FIELDS.map(([k, t]) => `<label>${t}<select class="in" data-m="${k}" id="m_${k}"><option value="">немає</option>${Array.from({ length: w }, (_, i) => `<option value="${i}" ${m.map[k] === i ? "selected" : ""}>${esc(name(i))}</option>`).join("")}</select></label>`).join("")}<label id="dayL">Дата звіту<input class="in" type="date" id="m_day" value="${m.day}"></label></div><div id="prev"></div></div>`;
  $("#m_head").onchange = e => { m.head = +e.target.value; mapping(); };
  document.querySelectorAll("[data-m]").forEach(s => s.onchange = () => { if (s.value === "") delete m.map[s.dataset.m]; else m.map[s.dataset.m] = +s.value; preview(); });
  $("#m_day").onchange = e => { m.day = e.target.value; preview(); }; preview();
}
function preview() {
  const m = S.imp, { rows, bad } = D.parse(m.rows, m.head, m.map, m.day), ds = [...new Set(rows.map(r => r.d))].sort(), sum = rows.reduce((s, r) => s + r.a, 0);
  $("#dayL").hidden = m.map.date != null; $("#dayL").style.display = m.map.date != null ? "none" : "";
  const dup = ds.filter(d => !isDemo && base.by.has(d)).length, skip = bad.date + bad.amount;
  $("#prev").innerHTML = rows.length ? `<div class="g g3" style="margin-top:18px"><div class="fact">Виручка у файлі<b>${G(sum, 2)}</b></div><div class="fact">Період<b>${span(ds.length > 1 ? [ds[0], ds.at(-1)] : ds)}</b></div><div class="fact">Рядків<b>${N(rows.length)}</b></div></div>
  <div class="scroll"><table><thead><tr><th>Товар</th><th>Дата</th><th>Година</th><th>Чек</th><th>К-сть</th><th>Сума</th></tr></thead><tbody>${rows.slice(0, 5).map(r => `<tr><td>${esc(r.i)}</td><td>${r.d}</td><td>${r.h ?? "—"}</td><td>${esc(r.o ?? "—")}</td><td>${N(r.q, 3)}</td><td>${G(r.a, 2)}</td></tr>`).join("")}</tbody></table></div>
  <p class="s" style="margin:12px 0">${bad.total ? `Підсумкових рядків пропущено: ${bad.total}. ` : ""}${skip ? `Не розпізнано рядків: ${skip}${bad.date ? ` (без дати ${bad.date})` : ""}${bad.amount ? ` (без суми ${bad.amount})` : ""}. ` : ""}${dup ? `Днів буде замінено: ${dup}. ` : ""}Від телефонів зберігаються лише 4 останні цифри.</p><button class="go" id="save" ${db ? "" : "disabled"}>Виручка збігається, зберегти</button><p class="msg" id="smsg" role="status"></p>` : `<p class="msg">Поки немає жодного придатного рядка. Перевірте колонки «Дата» і «Сума».</p>`;
  if ($("#save")) $("#save").onclick = () => save(rows, ds);
}
const retry = async (f, n = 0) => { try { return await f(); } catch (e) { if (n < 6 && ["resource_exhausted", "unavailable"].includes(e?.code)) { await new Promise(r => setTimeout(r, 800 * 2 ** n)); return retry(f, n + 1); } throw e; } };
/* ---------- автоматичне надходження з каси ----------
   Каса щогодини з 8:05 до 21:05 і о 00:00 надсилає зашифровані дні у Google Форму; панель забирає нові рядки таблиці через Google Sheets власника.
   Адреса таблиці, ключ і останній прочитаний рядок лежать у meta/sync, доступному лише власнику. */
// розпаковані дні з бази: щоб не розбирати й не записувати вдруге те, що не змінилося
const cache = new Map();
let syncMsg = "", syncAt = 0, syncing = false;
const say = t => { syncMsg = t; if ($("#sync")) $("#sync").textContent = t; };
async function sync(force) {
  if (!db || syncing || S.busy || (!force && Date.now() - syncAt < 9 * 60000)) return;
  syncing = true; syncAt = Date.now(); let days = 0;
  try {
    const ref = db.doc("meta/sync"), c = { ...((await ref.get()).data() || {}) };
    if (!c.key) { say("Автоматичне оновлення ще не ввімкнено."); return; }
    say("Перевіряю нові дані з каси…");
    const mcp = await window.claude.use("mcp"); if (!mcp) { say("Автоматичне оновлення працює лише у Claude, коли ви увійшли у свій акаунт."); return; }
    const N0 = 40; let from = c.row || 2, first = !!c.row;
    for (let guard = 0; guard < 200; guard++) {
      let p = (await mcp.callTool("Google Sheets", "get_values", { spreadsheetId: c.sheet, range: `A${from}:B${from + N0 - 1}` })).payload;
      if (typeof p === "string") p = JSON.parse(p);
      const v = (p?.values || []).map(r => String((r || []).find(x => String(x).startsWith("K1.")) || ""));
      if (first) { first = false; if ((v[0] || "").slice(-24) !== c.sig) { from = 2; c.row = 0; c.sig = ""; continue; } v[0] = ""; }
      const got = new Map();
      for (const t of v) if (t) try { const o = await D.open(t, c.key); const m = new Map(); for (const r of o.rows) { if (!m.has(r.d)) m.set(r.d, []); m.get(r.d).push(r); } if (m.size) { const top = [...m.keys()].sort().at(-1); if (/^\d{4}-\d\d-\d\d$/.test(o.d) && o.d <= top && D.diff(o.d, top) < 400) for (const d of D.range(o.d, top)) got.set(d, m.get(d) || null); c.last = o.at; } } catch {}
      let k = 0; for (const [d, l] of got) if (l) { k++; const w = cache.get(d), n = D.pack(d, l); if (w && JSON.stringify(D.pack(d, w.r)) === JSON.stringify(n)) continue; cache.delete(d); say(`Записую дні: ${k} з ${got.size}. Не закривайте панель.`); await retry(() => db.doc("sales/" + d).set(D.pack(d, l))); days++; } else if (base.saved.has(d)) await retry(() => db.doc("sales/" + d).delete());
      const end = v.findLastIndex(Boolean);
      if (end >= 0) { c.row = from + end; c.sig = v[end].slice(-24); await retry(() => ref.set({ sheet: c.sheet, key: c.key, row: c.row, sig: c.sig, last: c.last || "" })); }
      if (v.length < N0) break; from += N0;
    }
    const t = c.last ? new Date(c.last) : null; if (t && +t !== +tillAt) { tillAt = t; refresh(); }
    say(t ? `Останні дані з каси: ${dm(D.iso(t))} о ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}.${days ? ` Оновлено днів: ${days}.` : ""}` : "Каса ще нічого не надсилала.");
  } catch (e) {
    say(e?.code === "server_not_connected" ? "Підключіть Google Sheets у налаштуваннях Claude: Конектори." : /consent|denied|permission/.test(e?.code || "") ? "Дозвольте панелі читати Google Таблиці й натисніть «Оновити зараз»." : "Не вдалося отримати дані з каси. Натисніть «Оновити зараз» трохи пізніше.");
  } finally { syncing = false; }
}
const wake = () => { if (!document.hidden && dbState === "ok") sync(); };
document.addEventListener("visibilitychange", wake); setInterval(wake, 10 * 60000);
async function save(rows, ds) {
  const b = $("#save"); b.disabled = true; S.busy = true; let k = 0;
  try {
    const by = new Map(ds.map(d => [d, []])); rows.forEach(r => by.get(r.d).push(r));
    for (const [d, l] of by) { await retry(() => db.doc("sales/" + d).set(D.pack(d, l))); $("#smsg").textContent = `Збережено днів: ${++k} з ${ds.length}`; }
    S.imp = null; S.busy = false; S.end = ds.at(-1); S.per = ds.length > 1 ? "month" : "day"; refresh(); location.hash = "home";
  } catch (e) { S.busy = false; $("#smsg").textContent = `${why(e)} Збережено днів: ${k} з ${ds.length}.`; b.disabled = false; }
}

/* ---------- деталі ---------- */
const dlg = $("#dlg"); let dn = 0;
function open(html, dark) { dn = charts.length; dlg.className = dark ? "dk" : ""; $("#dlgIn").innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
dlg.addEventListener("close", () => { charts.length = Math.min(charts.length, dn); hideTip(); });
dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-x]")) dlg.close(); const s = e.target.closest("[data-step]"); if (s) dishView(s.dataset.step); });
const dh = (t, a, b) => `<div class="dh"><h2>${esc(t)}</h2><div style="display:flex;gap:8px">${a ? `<button data-step="${esc(a)}" aria-label="Попередня страва">‹</button>` : ""}${b ? `<button data-step="${esc(b)}" aria-label="Наступна страва">›</button>` : ""}<button data-x aria-label="Закрити">×</button></div></div>`;
const fact = (l, v, s = "") => `<div class="fact"><span style="font-size:14px">${l}</span><b>${v}</b><span style="font-size:14px">${s}</span></div>`;
function hoursView() {
  const H = cur.hours.map((v, i) => i).filter(i => cur.hours[i]), v = H.map(h => cur.hours[h]), mx = H[v.indexOf(Math.max(...v))], mn = H[v.indexOf(Math.min(...v))];
  open(`${dh("Виручка по годинах")}<div class="big">${G(cur.rev)}</div><p class="s">${span(per.days)}</p>${svg("dc", "Виручка по годинах")}${key(span(per.days), per.has && span(per.prev), RED)}<div class="g g3" style="margin-top:16px">${fact("Найбільше", G(cur.hours[mx]), mx + ":00")}${fact("Найменше", G(cur.hours[mn]), mn + ":00")}${fact("У середньому", G(v.reduce((a, b) => a + b, 0) / v.length), "за годину")}</div><div class="scroll"><table><thead><tr><th>Година</th><th>Виручка</th><th>Чеки</th><th>Середній чек</th></tr></thead><tbody>${H.map(h => { const n = cur.hOrders[h].size; return `<tr><td>${h}:00</td><td>${G(cur.hours[h])}</td><td>${n || "—"}</td><td>${n ? G(cur.hours[h] / n) : "—"}</td></tr>`; }).join("")}</tbody></table></div>`, 1);
  chart($("#dc"), { x: H, full: H.map(h => h + ":00"), a: v, b: per.has ? H.map(h => prv.hours[h]) : null, na: span(per.days), nb: span(per.prev), fmt: G, col: RED });
}
function revView() {
  const T = per.days.length < 7 ? D.range(D.add(S.end, -29), S.end).filter(d => d >= base.first) : per.days, a = D.agg(base.by, T, base.costs);
  open(`${dh("Виручка по днях")}<div class="big">${G(a.rev)}</div><p class="s">${span(T)}</p>${svg("dc", "Виручка по днях")}<div class="scroll" style="margin-top:16px"><table><thead><tr><th>День</th><th>Виручка</th><th>Чеки</th><th>Знижки</th></tr></thead><tbody>${[...T].reverse().map(d => `<tr><td>${dm(d)}</td><td>${G(a.day[d].rev)}</td><td>${a.day[d].orders || "—"}</td><td>${G(a.day[d].disc)}</td></tr>`).join("")}</tbody></table></div>`);
  chart($("#dc"), { x: T.map(d => +d.slice(8)), full: T.map(dm), a: T.map(d => a.day[d].rev), fmt: G });
}
function dishView(i) {
  const l = menuList(), at = l.findIndex(x => x.i === i), x = l[at]; if (!x) return;
  const T = per.days.length < 7 ? D.range(D.add(S.end, -20), S.end) : per.days, a = D.agg(base.by, T, base.costs).items.get(i), un = base.costs.get(i) ?? (x.kr && x.q ? x.k / x.q : null), was = prv.items.get(i);
  open(`${dh(i, l[at - 1]?.i, l[at + 1]?.i)}<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div><div class="big">${G(x.a)}</div><p class="s">${was ? delta(x.a, was.a) : ""} ${N(x.q, 1)} порцій, ${span(per.days)}</p></div><div class="it hide">${dish(x.i, x.c).replace("<svg", '<svg style="width:130px;height:130px"')}</div></div><p class="s" style="margin-top:14px">Порцій на день, ${span(T)}</p>${svg("dc", "Продано порцій по днях")}
  <div class="g g3" style="margin:16px 0">${fact("Середня ціна", G(x.a / x.q, 2), esc(x.c))}${fact("Собівартість порції", un == null ? "—" : G(un, 2), un == null ? "не вказана" : P(un / (x.a / x.q)) + " від ціни")}${fact("Валовий прибуток", x.kr ? G(x.kr - x.k) : "—", x.kr ? P((x.kr - x.k) / x.kr) + " від виручки" : "")}</div>
  <form class="f" id="cf"><label>Собівартість порції, ₴<input class="in" id="cost" inputmode="decimal" value="${un == null ? "" : N(un, 2).replace(/[\s\u00a0]/g, "")}"></label><button class="go" ${isDemo || !db ? "disabled" : ""}>Зберегти</button></form><p class="msg" id="cmsg" role="status">${isDemo ? "У демо собівартість не змінюється." : ""}</p>`);
  chart($("#dc"), { x: T.map(d => +d.slice(8)), full: T.map(dm), a: T.map(d => a?.day[d] || 0), fmt: v => N(v, 1) + " порц." });
  $("#cf").onsubmit = async e => { e.preventDefault(); const v = D.num($("#cost").value); if ($("#cost").value.trim() && !(v >= 0)) { $("#cmsg").textContent = "Вкажіть число, наприклад 18,50."; return; } const c = new Map(meta.costs); v == null ? c.delete(i) : c.set(i, v); try { await saveMeta({ costs: JSON.stringify([...c]) }); $("#cmsg").textContent = "Збережено. Прибуток перераховано."; } catch (x2) { $("#cmsg").textContent = why(x2); } };
}
function guestView(k) {
  const g = base.guests.find(x => x.k === k); if (!g) return; const e = D.toDate(base.last), ms = Array.from({ length: 6 }, (_, i) => new Date(e.getFullYear(), e.getMonth() - 5 + i, 1)), fav = [...g.it].sort((a, b) => b[1] - a[1])[0];
  const tipT = g.ago > 60 ? "давно не приходить, варто запросити з приємною пропозицією" : g.ago > 14 ? "м'яко нагадати про себе" : g.n >= 8 ? "постійний гість, подякуйте при зустрічі" : "підтримувати інтерес";
  open(`${dh(g.g)}<div class="big">${G(g.a)}</div><p class="s">Візитів: ${N(g.n)}, перший ${dm(g.first)}${g.p ? `, телефон •• ${esc(g.p)}` : ""}</p>${svg("dc", "Покупки по місяцях")}<div class="g g3" style="margin-top:16px">${fact("Середній чек", G(g.avg), "за весь час")}${fact("Останній візит", dm(g.last), g.ago ? `${g.ago} дн. до останніх даних` : "в останній день даних")}${fact("Улюблене", esc(fav[0]), N(fav[1]) + " порц.")}</div><p>Порада: ${tipT}.</p>`);
  chart($("#dc"), { x: ms.map(d => MS[d.getMonth()]), full: ms.map(d => MS[d.getMonth()] + " " + d.getFullYear()), a: ms.map(d => g.mon[D.iso(d).slice(0, 7)] || 0), fmt: G });
}

/* ---------- рендер ---------- */
function shell() {
  const nm = isDemo ? "" : meta.name;
  $("#rail").innerHTML = `<b>${esc(meta.name || "Моя кав'ярня")}</b>` + Object.entries(VIEWS).map(([k, t]) => `<a href="#${k}" ${k === S.view ? 'aria-current="page"' : ""}>${ic(k)}${t}</a>`).join("");
  $("#title").textContent = { home: nm ? nm + " у цифрах" : "Кав'ярня в цифрах", menu: "Меню і страви", guests: "Лояльність", finance: "Фінанси", tips: "Поради для бізнесу", connect: "Підключення каси" }[S.view];
  $("#sub").textContent = S.view === "connect" ? "Продажі з вашого термінала" : S.view === "tips" ? "Рахую за вашими продажами й витратами, оновлюю щодня" : S.view === "guests" ? `Хто приходить, хто зникає. Дані по ${dm(base.last)}` : `${D.toDate(S.end).toLocaleDateString("uk-UA", { weekday: "long" }).replace(/^./, c => c.toUpperCase())}, ${dm(S.end)}. Період: ${span(per.days)}`;
  $("#bar").innerHTML = ["connect", "guests", "tips"].includes(S.view) ? "" : seg("per", S.per, [["day", "День"], ["week", "7 днів"], ["m30", "30 днів"], ["month", "Місяць"]]) + `<div class="date"><button data-mv="-1" aria-label="Назад">‹</button><input type="date" id="dt" aria-label="Кінець періоду" min="${base.first}" max="${base.last}" value="${S.end}"><button data-mv="1" aria-label="Вперед">›</button></div>`;
  $("#note").innerHTML = isDemo && dbState !== "wait" && S.view !== "connect" ? `<span>Це вигадані дані для прикладу.</span><a href="#connect">Підключити свою касу</a>` : "";
}
function render() { charts = []; hideTip(); calc(); shell(); ({ home, menu, guests: guestsView, finance, tips: tipsView, connect })[S.view](); if ($("#dt")) $("#dt").onchange = e => { const v = e.target.value; if (v >= base.first && v <= base.last) { S.end = v; render(); } }; }
const form = () => Object.fromEntries([...document.querySelectorAll("#ef input,#ef select,#nf input")].map(e => [e.id, e.type === "checkbox" ? e.checked : e.value]));
const put = f => { for (const k in f || {}) { const e = document.getElementById(k); if (e) e.type === "checkbox" ? e.checked = f[k] : e.value = f[k]; } };
let rt;
function refresh() {
  if (S.busy) return; clearTimeout(rt);
  rt = setTimeout(() => {
    if (S.busy) return; rebuild();
    if (S.imp && S.view === "connect") return;
    if (dlg.open) { pend = true; return; }
    const id = document.activeElement?.id, f = form(); render(); put(f); if (id) document.getElementById(id)?.focus({ preventScroll: true });
  }, 60);
}
let pend = false; dlg.addEventListener("close", () => { if (pend) { pend = false; refresh(); } });
function route() { const v = location.hash.slice(1); S.view = VIEWS[v] ? v : "home"; if (dlg.open) dlg.close(); render(); scrollTo(0, 0); }
addEventListener("hashchange", route);
document.addEventListener("click", async e => {
  const t = e.target, b = t.closest("[data-set]"); if (b) { S[b.dataset.set] = b.dataset.v; const y = scrollY; render(); scrollTo(0, y); return; }
  const mv = t.closest("[data-mv]"); if (mv) { const k = +mv.dataset.mv, st = { day: 1, week: 7, m30: 30 }[S.per]; let d; if (st) d = D.add(S.end, k * st); else { const x = D.toDate(S.end); d = D.iso(new Date(x.getFullYear(), x.getMonth() + k + 1, 0)); } S.end = d < base.first ? base.first : d > base.last ? base.last : d; render(); return; }
  const g = t.closest("[data-go]"); if (g) { location.hash = g.dataset.go; return; }
  const o = t.closest("[data-open]"); if (o) return o.dataset.open === "hours" ? hoursView() : revView();
  const a = t.closest("[data-a]"); if (a) return art(a);
  const r = t.closest("tr[data-k]"); if (r) return S.view === "menu" ? dishView(r.dataset.k) : guestView(r.dataset.k);
  const d = t.closest("[data-del]"); if (d) { if (!d.dataset.sure) { d.dataset.sure = 1; d.textContent = "Точно?"; return; } d.disabled = true; try { await db.doc("expenses/" + d.dataset.del).delete(); } catch { d.disabled = false; d.textContent = "Не вдалося"; } }
});
function art(a) { S.art = a.dataset.a; const x = document.querySelector(".river").parentNode.scrollLeft, y = scrollY, f = form(); render(); put(f); document.querySelector(".river").parentNode.scrollLeft = x; scrollTo(0, y); }
document.addEventListener("keydown", e => { const a = e.target.closest?.("[data-a]"); if (a && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); art(a); } });

rebuild(); route();
const h = window.claude?.hot, keep = ["per", "end", "q", "f", "sort", "seg", "gq", "gsort", "art", "fin", "imp", "adv"];
h?.snapshot?.(() => ({ s: Object.fromEntries(keep.map(k => [k, S[k]])), f: form() }));
h?.ready?.(d => { if (d?.s) { Object.assign(S, d.s); rebuild(); render(); put(d.f); } });
(async () => {
  try { db = await window.claude?.use("db") || null; } catch { db = null; }
  if (!db) { dbState = "off"; refresh(); return; }
  const slow = setTimeout(() => { if (dbState === "wait") { dbState = "slow"; refresh(); } }, 10000);
  const fail = () => { clearTimeout(slow); dbState = "off"; db = null; refresh(); };
  db.collection("sales").orderBy("d", "desc").limit(400).onSnapshot(s => {
    const now = new Set(s.docs.map(x => x.id)); for (const k of cache.keys()) if (!now.has(k)) cache.delete(k);
    for (const x of s.docs) { const v = x.data(); if (cache.get(x.id)?.v !== v) try { cache.set(x.id, { v, r: D.unpack(v) }); } catch {} }
    real = [...cache.values()].flatMap(c => c.r);
    if (!s.metadata.fromCache) { clearTimeout(slow); if (dbState !== "ok") { dbState = "ok"; setTimeout(sync, 500); } } refresh();
  }, fail);
  db.collection("expenses").onSnapshot(s => { realExp = s.docs.map(x => ({ id: x.id, ...x.data() })); refresh(); }, fail);
  db.doc("meta/main").onSnapshot(s => { const v = s.data() || {}; let c = []; try { c = JSON.parse(v.costs || "[]"); } catch {} const o = String(v.open || "").split(",").map(Number); meta = { name: v.name || "", costs: c, open: okOpen(o) ? o : [8, 20, 9, 20], tips: (() => { try { return JSON.parse(v.tips || "{}") || {}; } catch { return {}; } })() }; refresh(); }, fail);
})();
}
