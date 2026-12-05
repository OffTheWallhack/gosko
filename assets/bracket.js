/* Vyraďovací pavúk: losovanie, postup, opravy a prepočet umiestnení.
   Čistá logika bez DOM, aby sa dala testovať samostatne.

   bracket = { v: 1, riders: [...], size: 8, current: null | { r, m },
               rounds: [ [ { a, b, w, bye? }, ... ], ... ] }
   a, b = mená jazdcov (null = ešte nie je známy), w = víťaz súboja, s = skóre súboja (napr. „5-3“, nepovinné). */

export const MAX_RIDERS = 64;

export function roundName(matchCount) {
  return { 1: 'Finále', 2: 'Semifinále', 4: 'Štvrťfinále', 8: '1/8 finále', 16: '1/16 finále', 32: '1/32 finále' }[matchCount] || 'Kolo';
}

/* Poradie nasadenia: 1 vs posledný, aby sa najlepšie nasadení stretli čo najneskôr. */
function seedOrder(size) {
  let o = [1, 2];
  while (o.length < size) { const sum = o.length * 2 + 1; o = o.flatMap(s => [s, sum - s]); }
  return o;
}

function shuffled(list, rng) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const slot = m => (m % 2 === 0 ? 'a' : 'b');

function feed(b, r, m, name) {
  if (r + 1 < b.rounds.length) b.rounds[r + 1][m >> 1][slot(m)] = name;
}

export function cleanNames(names) {
  const seen = new Set(), out = [];
  for (const raw of names) {
    const n = String(raw).replace(/\s+/g, ' ').trim();
    if (!n) continue;
    const key = n.toLocaleLowerCase('sk');
    if (seen.has(key)) throw new Error(`Meno sa opakuje: ${n}`);
    seen.add(key); out.push(n);
  }
  return out;
}

export function makeBracket(names, { shuffle = true, rng = Math.random } = {}) {
  const list = cleanNames(names);
  if (list.length < 2) throw new Error('Na pavúk treba aspoň 2 jazdcov.');
  if (list.length > MAX_RIDERS) throw new Error(`Na pavúk je najviac ${MAX_RIDERS} jazdcov.`);
  const riders = shuffle ? shuffled(list, rng) : list;
  const size = 2 ** Math.ceil(Math.log2(riders.length));
  const order = seedOrder(size);
  const person = seed => (seed <= riders.length ? riders[seed - 1] : null);
  const first = [];
  for (let k = 0; k < size / 2; k++) first.push({ a: person(order[2 * k]), b: person(order[2 * k + 1]), w: null });
  const rounds = [first];
  for (let m = size / 4; m >= 1; m /= 2) rounds.push(Array.from({ length: m }, () => ({ a: null, b: null, w: null })));
  const b = { v: 1, riders, size, rounds, current: null };
  first.forEach((mt, i) => { if (!mt.a || !mt.b) { mt.bye = true; mt.w = mt.a || mt.b; feed(b, 0, i, mt.w); } });
  return b;
}

export function clearWinner(b, r, m) {
  const mt = b.rounds[r][m];
  if (mt.bye || !mt.w) return b;
  mt.w = null;
  delete mt.s;
  if (r + 1 < b.rounds.length) {
    const nm = b.rounds[r + 1][m >> 1];
    nm[slot(m)] = null;
    if (nm.w) clearWinner(b, r + 1, m >> 1);
    if (b.current && b.current.r === r + 1 && b.current.m === (m >> 1)) b.current = null;
  }
  return b;
}

export function setWinner(b, r, m, name) {
  const mt = b.rounds[r][m];
  if (mt.bye) throw new Error('Tento súboj je voľný postup.');
  if (!mt.a || !mt.b) throw new Error('Súboj ešte nemá oboch jazdcov.');
  if (name !== mt.a && name !== mt.b) throw new Error('Tento jazdec v súboji nie je.');
  if (mt.w === name) return b;
  if (mt.w) clearWinner(b, r, m);
  mt.w = name;
  feed(b, r, m, name);
  if (b.current && b.current.r === r && b.current.m === m) b.current = null;
  return b;
}

/* Skóre súboja (napr. „5-3“). Dá sa zapísať len pri súboji s víťazom; prázdne skóre ho zmaže. */
export const SCORES = ['5-0', '5-1', '5-2', '5-3', '5-4'];
export function setScore(b, r, m, score) {
  const mt = b.rounds[r][m];
  if (mt.bye) throw new Error('Tento súboj je voľný postup.');
  if (!mt.w) throw new Error('Najprv označ víťaza.');
  const v = String(score ?? '').replace(/\s+/g, '').replace(/[:–—]/g, '-');
  if (!v) { delete mt.s; return b; }
  if (!/^\d{1,2}-\d{1,2}$/.test(v)) throw new Error('Skóre zapíš ako 5-3.');
  mt.s = v;
  return b;
}

/* Označí súboj, ktorý práve prebieha (na TV sa zvýrazní). Opakované ťuknutie zruší. */
export function toggleCurrent(b, r, m) {
  const mt = b.rounds[r][m];
  if (b.current && b.current.r === r && b.current.m === m) { b.current = null; return b; }
  if (mt.bye || !mt.a || !mt.b || mt.w) throw new Error('Tento súboj sa teraz nedá označiť.');
  b.current = { r, m };
  return b;
}

export const isComplete = b => !!b.rounds[b.rounds.length - 1][0].w;

export function progress(b) {
  let done = 0, total = 0;
  for (const round of b.rounds) for (const mt of round) if (!mt.bye) { total++; if (mt.w) done++; }
  return { done, total };
}

/* Umiestnenia z pavúka. Víťaz = 1., finalista = 2., porazení v semifinále = 3. (spoločne 3.-4.),
   vo štvrťfinále 5., v 1/8 finále 9., atď. Sedí to presne na pásma bodovania. */
export function placements(b) {
  const out = [];
  const fin = b.rounds[b.rounds.length - 1][0];
  if (fin.w) out.push({ name: fin.w, place: 1 });
  for (const round of b.rounds) {
    const M = round.length;
    for (const mt of round) {
      if (mt.bye || !mt.w || !mt.a || !mt.b) continue;
      out.push({ name: mt.a === mt.w ? mt.b : mt.a, place: M + 1 });
    }
  }
  return out.sort((x, y) => x.place - y.place || x.name.localeCompare(y.name, 'sk'));
}

/* Hlavný súboj, ktorý sa má hrať ako ďalší (pre TV a admina). */
export function nextMatch(b, { skipCurrent = false } = {}) {
  for (let r = 0; r < b.rounds.length; r++)
    for (let m = 0; m < b.rounds[r].length; m++) {
      const mt = b.rounds[r][m];
      if (skipCurrent && b.current && b.current.r === r && b.current.m === m) continue;
      if (!mt.bye && mt.a && mt.b && !mt.w) return { r, m, match: mt };
    }
  return null;
}

/* ---------- úpravy pripraveného pavúka ----------
   Pavúk sa dá meniť aj po vytvorení: vymeniť dvoch jazdcov, premenovať/nahradiť jazdca, pridať a odobrať.
   Všetko ide cez rozloženie 1. kola („sloty“). Po zmene sa výsledky súbojov, ktoré ostali rovnaké
   (tí istí dvaja jazdci), prenesú späť, takže zmena v jednej časti pavúka nezmaže zvyšok. */

export const slotsOf = b => b.rounds[0].flatMap(mt => [mt.a, mt.b]);
const pairKey = (x, y) => [x, y].sort().join('\u0000');

export function fromSlots(slots, prev = null) {
  const size = slots.length;
  if (size < 2 || (size & (size - 1))) throw new Error('Zlá veľkosť pavúka.');
  const first = [];
  for (let k = 0; k < size / 2; k++) first.push({ a: slots[2 * k] ?? null, b: slots[2 * k + 1] ?? null, w: null });
  if (first.some(mt => !mt.a && !mt.b)) throw new Error('V pavúku je prázdna dvojica.');
  const rounds = [first];
  for (let m = size / 4; m >= 1; m /= 2) rounds.push(Array.from({ length: m }, () => ({ a: null, b: null, w: null })));
  const b = { v: 1, riders: slots.filter(Boolean), size, rounds, current: null };
  first.forEach((mt, i) => { if (!mt.a || !mt.b) { mt.bye = true; mt.w = mt.a || mt.b; feed(b, 0, i, mt.w); } });
  if (prev) {
    const won = new Map();
    for (const round of prev.rounds) for (const mt of round) if (!mt.bye && mt.a && mt.b && mt.w) won.set(pairKey(mt.a, mt.b), { w: mt.w, s: mt.s });
    const cur = prev.current && prev.rounds[prev.current.r]?.[prev.current.m];
    for (let r = 0; r < b.rounds.length; r++)
      for (let m = 0; m < b.rounds[r].length; m++) {
        const mt = b.rounds[r][m];
        if (mt.bye || !mt.a || !mt.b) continue;
        const w = won.get(pairKey(mt.a, mt.b));
        if (w) { setWinner(b, r, m, w.w); if (w.s) mt.s = w.s; }
        else if (cur && !cur.w && pairKey(cur.a, cur.b) === pairKey(mt.a, mt.b)) b.current = { r, m };
      }
  }
  return b;
}

const findSlot = (slots, name) => {
  const i = slots.indexOf(name);
  if (i < 0) throw new Error(`Jazdec ${name} v pavúku nie je.`);
  return i;
};

/* Vymení dvoch jazdcov (aj z rôznych dvojíc). */
export function swapRiders(b, x, y) {
  if (x === y) return b;
  const s = slotsOf(b), i = findSlot(s, x), j = findSlot(s, y);
  [s[i], s[j]] = [s[j], s[i]];
  return fromSlots(s, b);
}

/* Premenuje jazdca všade v pavúku (oprava mena alebo náhradník za neho). Výsledky ostanú. */
export function renameRider(b, from, to) {
  const n = String(to).replace(/\s+/g, ' ').trim();
  if (!n) throw new Error('Napíš meno.');
  if (n.length > 60) throw new Error('Meno je príliš dlhé.');
  findSlot(slotsOf(b), from);
  if (n !== from && b.riders.some(r => r !== from && r.toLocaleLowerCase('sk') === n.toLocaleLowerCase('sk'))) throw new Error(`Meno sa opakuje: ${n}`);
  const c = JSON.parse(JSON.stringify(b)), f = v => (v === from ? n : v);
  c.riders = c.riders.map(f);
  for (const round of c.rounds) for (const mt of round) { mt.a = f(mt.a); mt.b = f(mt.b); mt.w = f(mt.w); }
  return c;
}

/* Pridá jazdca: dostane miesto pri jazdcovi s voľným postupom. Keď je pavúk plný, zdvojnásobí sa
   tak, že doterajšie dvojice ostanú a zmenia sa len na súboje 2. kola. */
export function addRider(b, name) {
  const n = String(name).replace(/\s+/g, ' ').trim();
  if (!n) throw new Error('Napíš meno.');
  if (b.riders.some(r => r.toLocaleLowerCase('sk') === n.toLocaleLowerCase('sk'))) throw new Error(`Meno sa opakuje: ${n}`);
  if (b.riders.length >= MAX_RIDERS) throw new Error(`Na pavúk je najviac ${MAX_RIDERS} jazdcov.`);
  let s = slotsOf(b);
  if (!s.includes(null)) s = s.flatMap(x => [x, null]);
  /* voľné miesto: najradšej tam, kde ďalší súboj ešte nie je odohraný, odzadu (nasadení hore ostanú) */
  const free = [];
  for (let i = s.length - 1; i >= 0; i--) if (s[i] === null) free.push(i);
  const nb = fromSlots(s, b);
  const ok = free.find(i => { const nm = nb.rounds[1]?.[i >> 2]; return !nm || !nm.w; });
  s[ok ?? free[0]] = n;
  return fromSlots(s, b);
}

/* Odoberie jazdca (neprišiel, zranil sa). Súper dostane voľný postup. Keď mal voľný postup on,
   presunie sa k jeho súperovi jazdec zo susednej dvojice. Ak ostane málo jazdcov, pavúk sa zmenší. */
export function removeRider(b, name) {
  let s = slotsOf(b);
  const i = findSlot(s, name), mate = i ^ 1;
  if (b.riders.length <= 2) throw new Error('V pavúku musia ostať aspoň 2 jazdci.');
  s[i] = null;
  if (s[mate] === null) {
    const pairs = s.length / 2, me = i >> 1;
    const order = [...Array(pairs).keys()].filter(p => p !== me).sort((p, q) => (Math.abs(p - me) - Math.abs(q - me)) || ((p ^ me) - (q ^ me)));
    const donor = order.find(p => s[2 * p] && s[2 * p + 1]);
    if (donor === undefined) throw new Error('Nie je odkiaľ presunúť jazdca.');
    s[2 * me] = s[2 * donor + 1]; s[2 * donor + 1] = null;
  }
  /* zmenšenie: keď sa jazdci zmestia do polovičného pavúka (každá dvojica má najviac jedného) */
  while (s.length > 2 && s.every((x, k) => k % 2 === 0 || !x || !s[k - 1])) {
    const ns = [];
    for (let k = 0; k < s.length; k += 2) ns.push(s[k] || s[k + 1]);
    const emptyPair = [...Array(ns.length / 2).keys()].some(p => !ns[2 * p] && !ns[2 * p + 1]);
    if (emptyPair || ns.filter(Boolean).length < 2) break;
    s = ns;
  }
  return fromSlots(s, b);
}

/* Znova zamieša jazdcov (len kým sa nič neodohralo). */
export function reshuffle(b, rng = Math.random) {
  if (progress(b).done) throw new Error('Niektoré súboje sú už odohrané, zamiešať sa nedá.');
  return makeBracket(b.riders, { shuffle: true, rng });
}
