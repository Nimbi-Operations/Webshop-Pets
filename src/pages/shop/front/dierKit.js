// Stijl Dier (layout 'dier', dierbenodigdheden): pure hulpjes voor kaarten, productpagina en categoriekop.
// Geen API-verzoeken, geen DOM: los te testen (dierKit.test.js). Gegevens komen uit wat het product al heeft:
// de categorie (Hond > Droogvoer), de maten (inhoud: "2 kg", "6 x 400 g") en kenmerken uit de feed
// (levensfase, rasgrootte, smaak, samenstelling, analytische_bestanddelen, voedingsadvies).

import { tNL, tNLt } from '../../../i18n/tNL';

/** Gebruikt het thema iets van de stijl Dier? */
export const usesDier = (layout = {}) => ['header', 'card_style', 'product_page', 'category_header', 'footer'].some((k) => layout?.[k] === 'dier');
export const isDierHome = (theme) => theme?.layout?.header === 'dier';

const num = (s) => Number(String(s).replace(',', '.'));
/**
 * Inhoud in kilo uit een maat of variantnaam: "2 kg" → 2, "400 g" → 0.4, "6 x 400 g" → 2.4, "1,5 kg" → 1.5.
 * Liters tellen niet mee (geen gewicht). Onbekend → null.
 */
export function weightKg(size) {
  const t = String(size ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
  const m = /^(?:(\d+)\s*[x×]\s*)?(\d+(?:[.,]\d+)?)\s*(kg|kilo|g|gram)$/.exec(t);
  if (!m) return null;
  const n = (m[1] ? Number(m[1]) : 1) * num(m[2]);
  const kg = m[3].startsWith('k') ? n : n / 1000;
  return kg > 0 && Number.isFinite(kg) ? Math.round(kg * 1000) / 1000 : null;
}
/** Naam van de keuze op de productpagina: gewichten heten Inhoud, een halsband heeft een maat. */
export const keuzeNaam = (maten) => ((maten || []).some((x) => weightKg(x)) ? tNL("Inhoud") : tNL("Maat"));

/** Prijs per kilo (afgerond op centen) of null. */
export function pricePerKg(price, size) {
  const kg = weightKg(size);
  const p = Number(price);
  if (!kg || !(p > 0)) return null;
  return Math.round((p / kg) * 100) / 100;
}

/**
 * Korte inhoudsreeks voor een kaart: "2 tot 12 kg" (alles in kilo), "400 g of 800 g" bij twee, anders het aantal formaten.
 * Eén maat: die maat. Leeg → null.
 */
export function contentRange(sizes) {
  const list = [...new Set((Array.isArray(sizes) ? sizes : []).map((s) => String(s || '').trim()).filter(Boolean))];
  if (!list.length) return null;
  if (list.length === 1) return list[0];
  const kgs = list.map(weightKg);
  if (kgs.every((k) => k != null)) {
    const sorted = list.map((s, i) => [kgs[i], s]).sort((a, b) => a[0] - b[0]);
    const lo = sorted[0]; const hi = sorted[sorted.length - 1];
    if (list.length === 2 && `${lo[1]}${hi[1]}`.length <= 14) return tNLt`${lo[1]} of ${hi[1]}`;
    const kgOnly = sorted.every(([, s]) => /^\d+(?:[.,]\d+)?\s*kg$/i.test(s));
    if (kgOnly) return tNLt`${String(lo[0]).replace('.', ',')} tot ${String(hi[0]).replace('.', ',')} kg`;
  }
  return tNLt`${list.length} formaten`;
}

/** Diersoort en soort product uit de categorie: "Hond > Droogvoer" → { animal: 'Hond', kind: 'Droogvoer' }. */
export function animalOf(category) {
  const parts = String(category || '').split('>').map((x) => x.trim()).filter(Boolean);
  return { animal: parts[0] || null, kind: parts.length > 1 ? parts[parts.length - 1] : null };
}

// ── Kenmerken ────────────────────────────────────────────────────────────────
const KEY = (k) => String(k || '').toLowerCase().split(/[.:/]/).pop().trim().replace(/[\s-]+/g, '_');
/** Kenmerk uit de attributen van een product op naam (hoofdletters, punten en spaties maken niet uit). */
export function attr(attrs, name) {
  const want = KEY(name);
  for (const [k, v] of Object.entries(attrs || {})) if (KEY(k) === want && v != null && v !== '' && typeof v !== 'object') return String(v).trim();
  return null;
}
/** Kenmerken die de productpagina zelf een plek geeft (niet nog eens in de lijst). */
export const OWN_ATTRS = ['samenstelling', 'analytische_bestanddelen', 'voedingsadvies', 'levensfase', 'rasgrootte', 'diersoort'];
export const isOwnAttr = (k) => OWN_ATTRS.includes(KEY(k));

/** Korte kenmerken onder de titel: levensfase, rasgrootte en smaak (wat het product heeft). */
export function profileChips(attrs) {
  return [['levensfase', tNL("Leeftijd")], ['rasgrootte', tNL("Rasgrootte")], ['smaak', tNL("Smaak")]]
    .map(([k, label]) => ({ key: k, label, value: attr(attrs, k) })).filter((x) => x.value && x.value.length <= 40);
}

/**
 * Analytische bestanddelen als lijst: "Ruw eiwit 26%; Ruw vet 15%" (ook met komma's of regels) → [['Ruw eiwit', '26%'], …].
 * Een deel zonder getal blijft als tekst staan.
 */
export function parseAnalysis(text) {
  return String(text || '').split(/[;\n]|,(?=\s*[A-Za-zÀ-ÿ])/).map((x) => x.trim()).filter(Boolean).map((x) => {
    const m = /^(.*?)[\s:]+(\d+(?:[.,]\d+)?\s*(?:%|mg\/kg|ie\/kg|IE\/kg|g\/kg)?)$/i.exec(x);
    return m ? [m[1].trim(), m[2].replace(/\s+/g, ' ')] : [x, ''];
  }).slice(0, 16);
}

/**
 * Voedingsadvies per lichaamsgewicht: "5 kg: 85 g; 10 kg: 145 g" of "5 kg=85 g|10 kg=145 g" → [[5, 85], [10, 145]]
 * (gram per dag, gesorteerd). Geen tabel (minder dan 2 regels) → null; dan is het gewone tekst.
 */
export function parseFeeding(text) {
  const rows = [];
  for (const part of String(text || '').split(/[;|\n]/)) {
    const m = /(\d+(?:[.,]\d+)?)\s*kg\s*[:=]\s*(\d+(?:[.,]\d+)?)\s*g/i.exec(part);
    if (m) rows.push([num(m[1]), num(m[2])]);
  }
  rows.sort((a, b) => a[0] - b[0]);
  return rows.length >= 2 ? rows : null;
}
/**
 * Gram per dag voor een gewicht, lineair tussen de regels van de tabel. Buiten de tabel → null (dan geen schatting:
 * de fabrikant geeft er geen advies voor).
 */
export function feedingFor(table, kg) {
  const w = num(kg);
  if (!Array.isArray(table) || table.length < 2 || !(w > 0)) return null;
  if (w < table[0][0] || w > table[table.length - 1][0]) return null;
  for (let i = 1; i < table.length; i += 1) {
    const [w0, g0] = table[i - 1]; const [w1, g1] = table[i];
    if (w <= w1) return Math.round(w1 === w0 ? g1 : g0 + ((g1 - g0) * (w - w0)) / (w1 - w0));
  }
  return null;
}
/** Hoeveel dagen een verpakking meegaat bij zoveel gram per dag (naar beneden afgerond), of null. */
export function daysPerPack(packKg, gramsPerDay) {
  const kg = Number(packKg); const g = Number(gramsPerDay);
  if (!(kg > 0) || !(g > 0)) return null;
  return Math.floor((kg * 1000) / g);
}

/** Abonnementen (herhaalbestellingen) van dit product uit /subscriptions: [{ handle, title, interval_unit, interval_count, discount_pct }]. */
export const plansFor = (plans, ref) => (Array.isArray(plans) ? plans : []).filter((x) => x && x.ref === ref && x.handle);
/**
 * Variant van een abonnement: de titel is "<producttitel>, <inhoud>" (zo maakt de winkel ze aan), de inhoud wijst de
 * variant aan. Eén variant: die. Anders { size: null, variant: null } en dan zonder prijs.
 */
export function planVariant(plan, title, variants) {
  const list = Array.isArray(variants) ? variants : [];
  const t = String(plan?.title || '');
  const head = `${String(title || '').trim()}, `;
  const size = head.length > 2 && t.toLowerCase().startsWith(head.toLowerCase()) ? t.slice(head.length).trim() : null;
  const hit = size ? list.find((v) => String(v.size || '').toLowerCase() === size.toLowerCase()) : null;
  if (hit) return { size: hit.size, variant: hit };
  return list.length === 1 ? { size: null, variant: list[0] } : { size: null, variant: null };
}
/** "Elke 4 weken", "Elke maand", "Elke 2 maanden". */
export function everyLabel(count, unit) {
  const n = Number(count) || 1;
  if (unit === 'week') return n === 1 ? tNL("Elke week") : tNLt`Elke ${n} weken`;
  return n === 1 ? tNL("Elke maand") : tNLt`Elke ${n} maanden`;
}

// ── Categoriekop ─────────────────────────────────────────────────────────────
/** Pad van de categorie in de boom: [knoop, …] of null. */
export function trailOf(tree, path) {
  const want = String(path || '').toLowerCase();
  if (!want) return null;
  const walk = (nodes, acc) => {
    for (const n of nodes || []) {
      const here = [...acc, n];
      if (String(n.path).toLowerCase() === want) return here;
      const hit = walk(n.children, here);
      if (hit) return hit;
    }
    return null;
  };
  return walk(tree, []);
}

/**
 * Foto's uit de eigen bestanden (/api/files/<sleutel>) hebben verkleinde webp-varianten op /api/beeld/<breedte>/<sleutel>.
 * sizedSrc: één variant; srcSetOf: de reeks voor srcset (de browser kiest zelf). Andere adressen blijven zoals ze zijn.
 */
const BEELD_BREEDTES = [320, 480, 640, 960, 1280, 1920];
const EIGEN_BESTAND = /^(.*?)\/api\/files\/([^?#]+)$/;
export function sizedSrc(url, w) {
  const m = EIGEN_BESTAND.exec(String(url || ''));
  return m ? `/api/beeld/${w}/${m[2]}` : (url || undefined);
}
export function srcSetOf(url, max = 1920) {
  if (!EIGEN_BESTAND.test(String(url || ''))) return undefined;
  return BEELD_BREEDTES.filter((w) => w <= max).map((w) => `${sizedSrc(url, w)} ${w}w`).join(', ');
}
