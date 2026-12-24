// Dierprofiel voor de stijl Dier: wie is je huisdier (soort, leeftijd, gewicht, naam). Blijft op dit apparaat
// (localStorage, per winkel) en gaat nooit naar de server. Daarnaast de voorraad: voer dat de klant in de winkelwagen
// legde, zodat de home kan uitrekenen wanneer het ongeveer op is. Pure functies plus twee kleine hooks.

import { useCallback, useEffect, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { weightKg } from './dierKit';

const MAX_STOCK = 6;

/** De diersoorten met hun categorie in de winkel, leeftijdsfasen en gewichtsbereik (alleen hond en kat). */
export const SOORTEN = Object.freeze([
  { id: 'hond', cat: 'Hond', fases: ['puppy', 'volwassen', 'senior'], kg: { min: 1, max: 70, start: 15, step: 0.5 } },
  { id: 'kat', cat: 'Kat', fases: ['kitten', 'volwassen', 'senior'], kg: { min: 1, max: 12, start: 4, step: 0.5 } },
  { id: 'knaagdier', cat: 'Knaagdier', fases: null, kg: null },
  { id: 'vogel', cat: 'Vogel', fases: null, kg: null },
  { id: 'vis', cat: 'Vis', fases: null, kg: null },
]);
export const soortOf = (id) => SOORTEN.find((s) => s.id === id) || null;

/** Namen op het scherm (vertaald op het moment van tonen). */
export const soortLabel = (id) => ({ hond: tNL("Hond"), kat: tNL("Kat"), knaagdier: tNL("Knaagdier"), vogel: tNL("Vogel"), vis: tNL("Vis") }[id] || '');
export const faseLabel = (f) => ({ puppy: tNL("Puppy"), kitten: tNL("Kitten"), volwassen: tNL("Volwassen"), senior: tNL("Senior") }[f] || '');
export function faseHint(soort, f) {
  if (soort === 'kat') return { kitten: tNL("Jonger dan 1 jaar"), volwassen: tNL("1 tot 10 jaar"), senior: tNL("10 jaar of ouder") }[f] || '';
  return { puppy: tNL("Jonger dan 1 jaar"), volwassen: tNL("1 tot 7 jaar"), senior: tNL("7 jaar of ouder") }[f] || '';
}
/** "je hond", of de naam als die er is. */
export function petName(p) {
  if (!p) return '';
  if (p.naam) return p.naam;
  return { hond: tNL("je hond"), kat: tNL("je kat"), knaagdier: tNL("je knaagdier"), vogel: tNL("je vogel"), vis: tNL("je vissen") }[p.soort] || tNL("je dier");
}

/** Rasgrootte bij een hond van dit gewicht. */
export function sizeClass(p) {
  if (!p || p.soort !== 'hond' || !p.kg) return null;
  return p.kg < 10 ? 'klein' : p.kg < 25 ? 'middel' : 'groot';
}
export const sizeLabel = (c) => ({ klein: tNL("Klein ras"), middel: tNL("Middelgroot ras"), groot: tNL("Groot ras") }[c] || '');

/** Alleen geldige velden; null als er geen soort is. */
export function cleanProfile(v) {
  const s = soortOf(v?.soort);
  if (!s) return null;
  const fase = s.fases && s.fases.includes(v.fase) ? v.fase : null;
  const n = Number(String(v.kg ?? '').replace(',', '.'));
  const kg = s.kg && Number.isFinite(n) && n > 0 ? Math.min(s.kg.max, Math.max(s.kg.min, Math.round(n * 2) / 2)) : null;
  const naam = String(v.naam || '').replace(/[<>{}]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24);
  return { soort: s.id, fase, kg, naam };
}

/** Kenmerkwaarden (levensfase, rasgrootte) die bij het profiel passen; "Alle ..." past altijd. */
export function fitsValue(kind, value, p) {
  const v = String(value || '').toLowerCase();
  if (!v) return false;
  if (/\balle\b/.test(v)) return true;
  if (kind === 'levensfase') return !!p?.fase && v.includes(p.fase);
  if (kind === 'rasgrootte') { const c = sizeClass(p); return !!c && v.includes(c); }
  return false;
}

/** Past een product bij het profiel? Op basis van het dier (categorie) en de kenmerken als die er zijn. */
export function productFits(p, product, attrs = {}) {
  const s = soortOf(p?.soort);
  if (!s || !product) return false;
  const root = String(product.category || '').split('>')[0].trim().toLowerCase();
  if (root !== s.cat.toLowerCase()) return false;
  const fase = attrs.levensfase; const ras = attrs.rasgrootte;
  if (fase && !fitsValue('levensfase', fase, p)) return false;
  if (ras && s.id === 'hond' && !fitsValue('rasgrootte', ras, p)) return false;
  return !!(fase || ras);
}

// ── Opslag ──
const KEY = (root) => `nimbi-dier-profiel:${root || '/'}`;
const STOCK = (root) => `nimbi-dier-voorraad:${root || '/'}`;
const EVENT = 'nimbi-dier-profiel';
function readJson(k) { try { return JSON.parse(window.localStorage.getItem(k) || 'null'); } catch { return null; } }
function writeJson(k, v) {
  try { if (v == null) window.localStorage.removeItem(k); else window.localStorage.setItem(k, JSON.stringify(v)); } catch { /* privémodus: alleen deze sessie */ }
  try { window.dispatchEvent(new Event(EVENT)); } catch { /* oude browser */ }
}
export const readProfile = (root) => cleanProfile(readJson(KEY(root)));
export const saveProfile = (root, v) => writeJson(KEY(root), cleanProfile(v));

/** Voorraad: [{ ref, sku_ref, title, size, kg, gpd, at, path, animal }], nieuwste eerst. */
export function readStock(root) {
  const v = readJson(STOCK(root));
  return (Array.isArray(v) ? v : []).filter((x) => x && x.ref && x.sku_ref && Number(x.kg) > 0 && Number(x.gpd) > 0 && Number(x.at) > 0).slice(0, MAX_STOCK);
}
/** Voer in de winkelwagen gelegd: vervangt een eerdere regel voor hetzelfde product. */
export function addStock(root, item) {
  const kg = weightKg(item?.size);
  if (!item?.ref || !item?.sku_ref || !kg || !(Number(item.gpd) > 0)) return;
  const next = [{ ref: item.ref, sku_ref: item.sku_ref, title: String(item.title || '').slice(0, 140), size: item.size, kg, gpd: Math.round(Number(item.gpd)), at: item.at || Date.now(), path: item.path || null,
    animal: soortOf(String(item.animal || '').toLowerCase())?.id || null },
    ...readStock(root).filter((x) => x.ref !== item.ref)].slice(0, MAX_STOCK);
  writeJson(STOCK(root), next);
}
export const removeStock = (root, ref) => writeJson(STOCK(root), readStock(root).filter((x) => x.ref !== ref));

/** Dagen dat een verpakking nog meegaat (afgerond naar beneden, nooit onder 0). */
export function daysLeft(item, now = Date.now()) {
  const total = (Number(item.kg) * 1000) / Number(item.gpd);
  const used = (now - Number(item.at)) / 86400000;
  return Math.max(0, Math.round(total - used));
}
/** Hoe lang een verpakking meegaat en of een plan (elke n weken) daarbij past (binnen 20 procent). */
export function planFit(kg, gpd, plan) {
  if (!(kg > 0) || !(gpd > 0) || !plan) return null;
  const days = Math.floor((kg * 1000) / gpd);
  const every = Number(plan.interval_count || 1) * (plan.interval_unit === 'month' ? 30 : 7);
  return { days, every, fits: Math.abs(days - every) <= every * 0.2, short: days < every * 0.8 };
}

// ── Hooks ──
/** [profiel, opslaan]; alle onderdelen van de winkel volgen dezelfde waarde. */
export function useDierProfiel(root) {
  const [p, setP] = useState(() => (typeof window === 'undefined' ? null : readProfile(root)));
  useEffect(() => {
    const on = () => setP(readProfile(root));
    on();
    window.addEventListener(EVENT, on);
    window.addEventListener('storage', on);
    return () => { window.removeEventListener(EVENT, on); window.removeEventListener('storage', on); };
  }, [root]);
  const save = useCallback((v) => saveProfile(root, v), [root]);
  return [p, save];
}
export function useStock(root) {
  const [list, setList] = useState(() => (typeof window === 'undefined' ? [] : readStock(root)));
  useEffect(() => {
    const on = () => setList(readStock(root));
    on();
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [root]);
  return list;
}

// Producten die passen: per kenmerkwaarde één zoekvraag binnen de categorie van het dier (de winkel filtert op één
// kenmerk tegelijk). Resultaat per profiel in het geheugen, zodat de home, kaarten en categorie dezelfde set delen.
const fitCache = new Map();
export function fitKey(p) { return p ? [p.soort, p.fase || '', sizeClass(p) || ''].join('|') : ''; }
async function loadFits(api, p) {
  const s = soortOf(p.soort);
  const attrs = await api('/attributes').catch(() => []);
  const values = (k) => ((Array.isArray(attrs) ? attrs : []).find((a) => a.key === k)?.values || []).map((v) => v.value);
  const q = (k, v) => api(`/products?categories=${encodeURIComponent(s.cat)}&attr_key=${k}&attr_value=${encodeURIComponent(v)}&limit=48`).then((r) => r?.products || []).catch(() => []);
  const good = p.fase ? values('levensfase').filter((v) => fitsValue('levensfase', v, p)) : [];
  const bad = sizeClass(p) ? values('rasgrootte').filter((v) => !fitsValue('rasgrootte', v, p)) : [];
  const [g, b] = await Promise.all([Promise.all(good.map((v) => q('levensfase', v))), Promise.all(bad.map((v) => q('rasgrootte', v)))]);
  const badRefs = new Set(b.flat().map((x) => x.ref));
  const seen = new Set();
  const products = g.flat().filter((x) => !badRefs.has(x.ref) && !seen.has(x.ref) && seen.add(x.ref));
  return { refs: new Set(products.map((x) => x.ref)), products };
}
/** { refs, products } voor het profiel, of null zolang er niets is (geen profiel of geen leeftijd). */
export function usePetFits(api, p) {
  const key = fitKey(p);
  const latest = useRef(p);
  latest.current = p;
  const [res, setRes] = useState(() => fitCache.get(key)?.value || null);
  useEffect(() => {
    const cur = latest.current;
    if (!cur || !cur.fase || !api) { setRes(null); return undefined; }
    let alive = true;
    let hit = fitCache.get(key);
    if (!hit) { hit = { promise: loadFits(api, cur) }; fitCache.set(key, hit); hit.promise.then((v) => { hit.value = v; }).catch(() => fitCache.delete(key)); }
    hit.promise.then((v) => { if (alive) setRes(v); }).catch(() => { if (alive) setRes(null); });
    return () => { alive = false; };
  }, [api, key]);
  return res;
}

/** "Past bij Max" / "Past bij je hond". */
export const fitsLabel = (p) => tNLt`Past bij ${petName(p)}`;
