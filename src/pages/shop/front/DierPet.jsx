// Stijl Dier: alles rond het dier van de klant.
//  - PetFinder: "Wie is je huisdier?" in korte stappen (dier, leeftijd, gewicht, naam), op de home en in het venster
//    Mijn dier. Een keuze bij dier of leeftijd gaat meteen door naar de volgende stap.
//  - PetSection (sectie pet_profile): zonder profiel de vragen, met profiel een persoonlijke home: het dierpaspoort
//    links (telefoon: boven) en de producten die passen.
//  - RefillSection (sectie refill): vaste levering van de winkel met hoe lang een levering bij dit dier meegaat, en
//    "Bijna op" met wat de klant eerder in de winkelwagen legde, met opnieuw bestellen in één tik.
// Het profiel en de voorraad blijven op het apparaat (dierProfiel.js). Opmaak: front/dierCss.js.

import React, { useContext, useEffect, useId, useMemo, useState } from 'react';
import { fotoSoort } from './fotoSoort';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ShopLook, productImg, thumbImg } from './proKit';
import { safeImg } from './themeKit';
import { DierProductGrid } from './DierCards';
import { attr, parseFeeding, feedingFor, everyLabel, planVariant, weightKg, sizedSrc } from './dierKit';
import { euro } from './geld';
import { kies, nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel
import { SOORTEN, soortOf, soortLabel, faseLabel, faseHint, petName, sizeClass, sizeLabel, useDierProfiel, useStock, usePetFits,
  addStock, removeStock, daysLeft, planFit } from './dierProfiel';

const enc = encodeURIComponent;
const nav = (go, to, after) => (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); after?.(); go(to); };
const kgText = (n) => String(n).replace('.', ',');
const dateText = (ms) => { try { return new Date(ms).toLocaleDateString(document.documentElement.lang || 'nl-NL', { day: 'numeric', month: 'long' }); } catch { return ''; } };

/** De vragen. initial: bestaand profiel (wijzigen) of null. onSave(profiel), onCancel optioneel. */
export function PetFinder({ animals = [], initial = null, onSave, onCancel = null }) {
  const [v, setV] = useState(() => ({ soort: initial?.soort || null, fase: initial?.fase || null, kg: initial?.kg || null, naam: initial?.naam || '' }));
  const [step, setStep] = useState(0);
  const s = soortOf(v.soort);
  const steps = ['soort', ...(s?.fases ? ['fase'] : []), ...(s?.kg ? ['kg'] : []), 'naam'];
  const cur = steps[Math.min(step, steps.length - 1)];
  const last = step >= steps.length - 1;
  const who = v.soort ? petName({ soort: v.soort, naam: v.naam }) : '';
  const imgOf = (id) => safeImg(animals.find((a) => a.soort === id)?.image);
  const altOf = (id) => animals.find((a) => a.soort === id)?.image_alt || '';
  const kg = v.kg ?? s?.kg?.start ?? null;
  const setKg = (n) => setV((x) => ({ ...x, kg: Math.min(s.kg.max, Math.max(s.kg.min, Math.round(n * 2) / 2)) }));
  const can = cur === 'soort' ? !!v.soort : cur === 'fase' ? !!v.fase : true;
  const next = () => { if (!can) return; if (last) onSave({ ...v, kg }); else setStep(step + 1); };
  // Dier en leeftijd gaan door met een tik; alleen gewicht en naam hebben een knop verder.
  const fwd = cur !== 'soort' && cur !== 'fase';
  const labels = { soort: tNL("Dier"), fase: tNL("Leeftijd"), kg: tNL("Gewicht"), naam: tNL("Naam") };
  const legend = cur === 'soort' ? tNL("Welk dier heb je?") : cur === 'fase' ? tNLt`Hoe oud is ${who}?`
    : cur === 'kg' ? tNLt`Hoeveel weegt ${who}?` : tNLt`Hoe heet ${who}?`;
  return (
    <div className="shop-dier-finder">
      <ol className="shop-dier-steps" aria-label={tNL("Stappen")}>
        {steps.map((k, i) => <li key={k} aria-current={i === step ? 'step' : undefined} data-done={i < step ? '1' : undefined}>{labels[k]}</li>)}
      </ol>
      <fieldset className="shop-dier-finder-step" key={cur}>
        <legend>{legend}</legend>
        {cur === 'soort' && (
          <div className="shop-dier-soorten">
            {SOORTEN.map((x) => (
              <button key={x.id} type="button" aria-pressed={v.soort === x.id}
                onClick={() => { setV((y) => ({ ...y, soort: x.id, fase: y.soort === x.id ? y.fase : null, kg: y.soort === x.id ? y.kg : null })); setStep(1); }}>
                <span className="shop-dier-soort-img">{imgOf(x.id) && <img src={sizedSrc(imgOf(x.id), 320)} alt={altOf(x.id)} width="96" height="96" loading="lazy" />}</span>
                <span>{soortLabel(x.id)}</span>
              </button>
            ))}
          </div>
        )}
        {cur === 'fase' && (
          <div className="shop-dier-fases">
            {s.fases.map((f) => (
              <button key={f} type="button" aria-pressed={v.fase === f} onClick={() => { setV((y) => ({ ...y, fase: f })); setStep(step + 1); }}>
                <b>{faseLabel(f)}</b><span>{faseHint(v.soort, f)}</span>
              </button>
            ))}
          </div>
        )}
        {cur === 'kg' && (
          <div className="shop-dier-kg">
            <output className="shop-dier-kg-out" htmlFor="shop-dier-kg-range">{kgText(kg)}<small> kg</small></output>
            <div className="shop-dier-kg-row">
              <button type="button" onClick={() => setKg(kg - (kg > 10 ? 1 : 0.5))} aria-label={tNL("Lichter")}>-</button>
              <input id="shop-dier-kg-range" type="range" min={s.kg.min} max={s.kg.max} step={s.kg.step} value={kg} aria-label={tNL("Gewicht in kilo")}
                onChange={(e) => setKg(Number(e.target.value))} />
              <button type="button" onClick={() => setKg(kg + (kg >= 10 ? 1 : 0.5))} aria-label={tNL("Zwaarder")}>+</button>
            </div>
            {sizeClass({ ...v, kg }) && <p>{sizeLabel(sizeClass({ ...v, kg }))}</p>}
          </div>
        )}
        {cur === 'naam' && (
          <label className="shop-dier-naam">
            <span>{tNL("Naam, als je wilt")}</span>
            <input type="text" value={v.naam} maxLength={24} autoComplete="off" onChange={(e) => setV((y) => ({ ...y, naam: e.target.value }))}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); next(); } }} />
          </label>
        )}
      </fieldset>
      {(step > 0 || onCancel || fwd) && (
        <div className="shop-dier-finder-nav">
          {step > 0 ? <button type="button" className="shop-dier-btn shop-dier-btn--line" onClick={() => setStep(step - 1)}>{tNL("Terug")}</button>
            : onCancel ? <button type="button" className="shop-dier-btn shop-dier-btn--line" onClick={onCancel}>{tNL("Annuleren")}</button> : <span />}
          {fwd && <button type="button" className="shop-dier-btn" onClick={next}>{last ? tNL("Opslaan") : tNL("Volgende")}</button>}
        </div>
      )}
    </div>
  );
}

/** Feiten van het profiel als korte regels. */
function facts(p) {
  return [soortLabel(p.soort), p.fase && faseLabel(p.fase), p.kg && `${kgText(p.kg)} kg`, sizeClass(p) && sizeLabel(sizeClass(p))].filter(Boolean);
}

/** Producten in de categorie van het dier (voor dieren zonder leeftijdskeuze, of zolang er geen passende zijn). */
function useAnimalProducts(api, cat, on) {
  const [list, setList] = useState(null);
  useEffect(() => {
    if (!on || !api || !cat) { setList(null); return undefined; }
    let alive = true;
    api(`/products?categories=${enc(cat)}&limit=8`).then((r) => { if (alive) setList(r?.products || []); }).catch(() => { if (alive) setList([]); });
    return () => { alive = false; };
  }, [api, cat, on]);
  return list;
}

/** Het dierpaspoort: foto, naam, feiten en wat het nu eet (uit de voorraad). */
export function PetPassport({ p, animals = [], onEdit, root = '', H = 'h2', id }) {
  const stock = useStock(root);
  const food = stock.find((x) => x.animal === p.soort) || null;
  const img = safeImg(animals.find((a) => a.soort === p.soort)?.image);
  const until = food ? Number(food.at) + ((food.kg * 1000) / food.gpd) * 86400000 : null;
  return (
    <div className="shop-dier-passport">
      <div className="shop-dier-passport-head">
        <span className="shop-dier-passport-img">{img && <img src={sizedSrc(img, 320)} alt="" width="88" height="88" loading="lazy" />}</span>
        <div>
          <H id={id} className="shop-dier-passport-title">{tNLt`Voor ${petName(p)}`}</H>
          <ul className="shop-dier-passport-facts">{facts(p).map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </div>
      {food ? (
        <p className="shop-dier-passport-food">
          <b>{tNLt`Ongeveer ${food.gpd} gram per dag`}</b>
          <span>{daysLeft(food) > 0 ? tNLt`${food.title}, ${food.size}: op rond ${dateText(until)}.` : tNLt`${food.title}, ${food.size}: waarschijnlijk op.`}</span>
        </p>
      ) : <p className="shop-dier-passport-food"><span>{tNL("Leg een voer in je winkelwagen, dan zie je hier hoeveel gram per dag en wanneer het op is.")}</span></p>}
      <button type="button" className="shop-dier-btn shop-dier-btn--line" onClick={onEdit}>{tNL("Gegevens wijzigen")}</button>
    </div>
  );
}

/** Sectie pet_profile. */
export function PetSection({ s, api, root, go, first }) {
  const [p, save] = useDierProfiel(root);
  const [edit, setEdit] = useState(false);
  const fits = usePetFits(api, p);
  const cat = soortOf(p?.soort)?.cat || null;
  const fallback = useAnimalProducts(api, cat, !!p && !edit && (!p.fase || (!!fits && fits.products.length < 2)));
  const id = useId();
  const H = first ? 'h1' : 'h2';
  if (!p || edit) {
    return (
      <section className="shop-dier-wrap shop-dier-pet is-ask" aria-labelledby={id}>
        <div className="shop-dier-pet-intro">
          <H id={id} className="shop-dier-pet-title">{s.title || tNL("Wie is je huisdier?")}</H>
          {s.text && <p>{s.text}</p>}
        </div>
        <PetFinder animals={s.animals || []} initial={p} onSave={(v) => { save(v); setEdit(false); }} onCancel={p ? () => setEdit(false) : null} />
      </section>
    );
  }
  const own = fits?.products?.length >= 2;
  const items = (own ? fits.products : fallback || []).slice(0, 8);
  const catSlug = enc(cat.toLowerCase());
  return (
    <section className="shop-dier-wrap shop-dier-pet is-known" aria-labelledby={id}>
      <PetPassport p={p} animals={s.animals || []} onEdit={() => setEdit(true)} root={root} H={H} id={id} />
      <div className="shop-dier-pet-main">
        <div className="shop-dier-row-head">
          <h2 className="shop-dier-h2">{own ? tNLt`Past bij ${petName(p)}` : tNLt`Voor ${petName(p)}`}</h2>
          <a href={`${root}/categorie/${catSlug}`} onClick={nav(go, `/categorie/${catSlug}`)}>{tNLt`Alles voor ${soortLabel(p.soort).toLowerCase()}`}</a>
        </div>
        {items.length > 0 ? <DierProductGrid items={items} go={go} /> : <div className="shop-dier-grid-wait" aria-hidden="true" />}
      </div>
    </section>
  );
}

// Productgegevens per ref (prijzen, voedingsadvies), gedeeld tussen de secties.
const productCache = new Map();
function productOnce(api, ref) {
  if (!productCache.has(ref)) productCache.set(ref, api(`/products/${enc(ref)}`).catch(() => null));
  return productCache.get(ref);
}

/** Gram per dag voor dit dier bij dit product, of null. */
function gramsFor(product, p) {
  if (!product || !p?.kg) return null;
  const table = parseFeeding(attr(product.attributes, 'voedingsadvies'));
  return table ? feedingFor(table, p.kg) : null;
}

/** Sectie refill: vaste levering en bijna op. */
export function RefillSection({ s, api, root, go }) {
  const look = useContext(ShopLook) || {};
  const eur = kies(look.money || ((n) => `€ ${Number(n).toFixed(2)}`), look.money || euro);
  const [p] = useDierProfiel(root);
  const stock = useStock(root);
  const [plans, setPlans] = useState(null);
  const [busy, setBusy] = useState(null);
  const [done, setDone] = useState(null);
  const id = useId();
  useEffect(() => {
    let alive = true;
    (async () => {
      const list = (await api('/subscriptions').catch(() => [])) || [];
      const refs = [...new Set(list.map((x) => x.ref).filter(Boolean))].slice(0, 12);
      const prods = new Map(await Promise.all(refs.map(async (r) => [r, await productOnce(api, r)])));
      if (alive) setPlans(list.map((pl) => ({ pl, product: prods.get(pl.ref) })).filter((x) => x.product));
    })();
    return () => { alive = false; };
  }, [api]);
  const cat = soortOf(p?.soort)?.cat?.toLowerCase() || null;
  const rows = useMemo(() => (plans || [])
    .filter((x) => !cat || String(x.product.category || '').toLowerCase().startsWith(cat))
    .map((x) => {
      const { size, variant } = planVariant(x.pl, x.product.title, x.product.variants || []);
      const pct = Number(x.pl.discount_pct) || 0;
      const each = variant?.price != null ? Number(variant.price) * (1 - pct / 100) * (Number(x.pl.quantity) || 1) : null;
      const gpd = gramsFor(x.product, p);
      const kg = weightKg(variant?.size || size);
      return { ...x, size, each, pct, fit: gpd && kg ? planFit(kg, gpd, x.pl) : null };
    })
    .sort((a, b) => (b.fit?.fits ? 1 : 0) - (a.fit?.fits ? 1 : 0))
    .slice(0, 4), [plans, cat, p]);
  const sorted = [...stock].sort((a, b) => daysLeft(a) - daysLeft(b));
  const reorder = async (it) => {
    if (!look.addToCart) { go(it.path || '/'); return; }
    setBusy(it.ref); setDone(null);
    try { await look.addToCart({ ref: it.ref, sku_ref: it.sku_ref, quantity: 1 }); addStock(root, { ...it, at: Date.now() }); setDone(it.ref); } catch { setDone(`fout:${it.ref}`); }
    setBusy(null);
  };
  const who = p ? petName(p) : null;
  return (
    <section className="shop-dier-wrap shop-dier-refill" id="vaste-levering" aria-labelledby={id}>
      <div className="shop-dier-refill-plans">
        <h2 id={id} className="shop-dier-h2">{s.title || tNL("Vaste levering")}</h2>
        {s.text && <p className="shop-dier-refill-text">{s.text}</p>}
        {plans === null ? <div className="shop-dier-refill-wait" aria-hidden="true" /> : rows.length === 0 ? <p className="shop-dier-muted">{tNL("Voor dit dier is er nog geen vaste levering.")}</p> : (
          <ul className="shop-dier-plans">
            {rows.map((r) => (
              <li key={r.pl.handle}>
                <a href={`${root}/abonnementen?plan=${enc(r.pl.handle)}`} onClick={nav(go, `/abonnementen?plan=${enc(r.pl.handle)}`)}>
                  {nieuw() && (<span className="shop-dier-plan-foto">{productImg(r.product.images?.[0]) && <img onLoad={fotoSoort} {...thumbImg(productImg(r.product.images[0]), 76)} alt="" width="76" height="76" loading="lazy" decoding="async" />}</span>)}
                  <span className="shop-dier-plan-title">{r.product.title}</span>
                  <span className="shop-dier-plan-every">{everyLabel(r.pl.interval_count, r.pl.interval_unit)}{r.size ? `, ${r.size.replace(/ /g, '\u00a0')}` : ''}</span>
                  {r.fit && who && <span className={`shop-dier-plan-fit${r.fit.fits ? ' is-fit' : ''}`}>{r.fit.fits ? tNLt`Past bij ${who}, gaat ${r.fit.days} dagen mee` : tNLt`Gaat bij ${who} ongeveer ${r.fit.days} dagen mee`}</span>}
                  <span className="shop-dier-plan-price">{r.each != null ? eur(r.each) : ''}{r.pct > 0 && <small>{tNLt`${r.pct}% korting`}</small>}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <a className="shop-dier-link" href={`${root}/abonnementen`} onClick={nav(go, '/abonnementen')}>{tNL("Alle vaste leveringen")}</a>
      </div>
      {nieuw() ? sorted.length > 0 && (
        <div className="shop-dier-refill-stock">
          <h2 className="shop-dier-h2">{tNL("Bijna op")}</h2>
          <ul className="shop-dier-stock">
            {sorted.map((it) => {
              const left = daysLeft(it);
              const total = Math.max(1, Math.floor((it.kg * 1000) / it.gpd));
              return (
                <li key={it.ref} data-low={left <= 7 ? '1' : undefined}>
                  <div className="shop-dier-stock-top">
                    <a href={it.path ? `${root}${it.path}` : root || '/'} onClick={nav(go, it.path || '/')}>{it.title}</a>
                    <button type="button" className="shop-dier-x" aria-label={tNLt`${it.title} uit de lijst halen`} onClick={() => removeStock(root, it.ref)}>×</button>
                  </div>
                  <span className="shop-dier-stock-meta">{tNLt`${it.size}, ${it.gpd} gram per dag`}</span>
                  <span className="shop-dier-meter" aria-hidden="true"><span style={{ width: `${Math.round((left / total) * 100)}%` }} /></span>
                  <div className="shop-dier-stock-foot">
                    <b>{left === 0 ? tNL("Waarschijnlijk op") : left === 1 ? tNL("Nog ongeveer 1 dag") : tNLt`Nog ongeveer ${left} dagen`}</b>
                    <button type="button" className="shop-dier-btn" disabled={busy === it.ref} onClick={() => reorder(it)}>{tNL("Opnieuw bestellen")}</button>
                  </div>
                  {done === it.ref && <p role="status" className="shop-dier-msg">{tNL("In je winkelwagen gelegd.")} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar winkelwagen")}</a></p>}
                  {done === `fout:${it.ref}` && <p role="alert" className="shop-dier-err">{tNL("Dit lukte niet. Probeer het via de productpagina.")}</p>}
                </li>
              );
            })}
          </ul>
        </div>
      ) : <div className="shop-dier-refill-stock">
        <h2 className="shop-dier-h2">{tNL("Bijna op")}</h2>
        {sorted.length === 0 ? <p className="shop-dier-muted">{tNL("Leg je voer in de winkelwagen, dan houdt de winkel hier bij wanneer het ongeveer op is. Dit blijft op dit apparaat.")}</p> : (
          <ul className="shop-dier-stock">
            {sorted.map((it) => {
              const left = daysLeft(it);
              const total = Math.max(1, Math.floor((it.kg * 1000) / it.gpd));
              return (
                <li key={it.ref} data-low={left <= 7 ? '1' : undefined}>
                  <div className="shop-dier-stock-top">
                    <a href={it.path ? `${root}${it.path}` : root || '/'} onClick={nav(go, it.path || '/')}>{it.title}</a>
                    <button type="button" className="shop-dier-x" aria-label={tNLt`${it.title} uit de lijst halen`} onClick={() => removeStock(root, it.ref)}>×</button>
                  </div>
                  <span className="shop-dier-stock-meta">{tNLt`${it.size}, ${it.gpd} gram per dag`}</span>
                  <span className="shop-dier-meter" aria-hidden="true"><span style={{ width: `${Math.round((left / total) * 100)}%` }} /></span>
                  <div className="shop-dier-stock-foot">
                    <b>{left === 0 ? tNL("Waarschijnlijk op") : left === 1 ? tNL("Nog ongeveer 1 dag") : tNLt`Nog ongeveer ${left} dagen`}</b>
                    <button type="button" className="shop-dier-btn" disabled={busy === it.ref} onClick={() => reorder(it)}>{tNL("Opnieuw bestellen")}</button>
                  </div>
                  {done === it.ref && <p role="status" className="shop-dier-msg">{tNL("In je winkelwagen gelegd.")} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar winkelwagen")}</a></p>}
                  {done === `fout:${it.ref}` && <p role="alert" className="shop-dier-err">{tNL("Dit lukte niet. Probeer het via de productpagina.")}</p>}
                </li>
              );
            })}
          </ul>
        )}
      </div>}
    </section>
  );
}
