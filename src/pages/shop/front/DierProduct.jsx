// Productpagina in de stijl Dier (layout.product_page = 'dier'). Alleen de weergave: staat en handelingen komen uit
// Product in ShopPage (zelfde props als ProProductView), zodat varianten, voorbestellen, personalisatie, snel
// afrekenen, verlanglijst, vergelijken, vragen, reviews en aanbevelingen werken zoals op de gewone pagina.
// Eigen voor dierbenodigdheden: inhoud met prijs per kilo, voor welk dier/leeftijd/rasgrootte, voedingsadvies per
// lichaamsgewicht met rekenhulp (hoeveel per dag, hoe lang een zak meegaat), samenstelling en analytische
// bestanddelen, en herhaalbestelling als de winkel daar een abonnement voor heeft (Webshop > Abonnementen).
// Met een dierprofiel (dierProfiel.js) staat het gewicht van het dier al ingevuld, zie je welk plan past, en onthoudt
// de winkel het voer dat je in de winkelwagen legt (Bijna op op de home).
// Opmaak: front/dierCss.js.

import React, { useContext, useEffect, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ProductExtras, Reviews, Questions, WidgetRows, MerchantScore } from '../ShopWidgets';
import { ProductVideo, VideoThumb, videoMode, Personalisation, PreorderNotice } from '../checkout/ProductPlus';
import { BuyNowButton } from '../checkout/ExpressButtons';
import { StoreAvailability } from '../omni/OmniStorefront';
import { ProductQuestionLink } from '../service/ShopService';
import { CmsBlocks } from './CmsViews';
import { ShopLook } from './proKit';
import { ProIcon } from './ProIcons';
import { merchantHidden } from '../merchantVisibility';
import { tShop, winkelWoord } from './shopTexts';
import { deliveryText as estimateText, returnCheckText } from '../levering';
import { productAlt } from '../legal/a11y';
import { ReportLink } from '../legal/LegalPages';
import ProductSafety from './ProductSafety';
import { shownAttributes, attrLabel, attrValue, shortText, deliveryText as daysText } from './ProProduct';
import { useDierProfiel, soortOf, petName, addStock, planFit } from './dierProfiel';
import { productPath } from '../productPath';
import { weightKg, pricePerKg, attr, isOwnAttr, profileChips, parseAnalysis, parseFeeding, feedingFor, daysPerPack, plansFor, planVariant, everyLabel, sizedSrc, srcSetOf } from './dierKit';

const enc = encodeURIComponent;
function nav(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }
const kgText = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
// Vaste zinnen per dier, zodat ze ook in andere talen kloppen.
const WEIGHT_OF = () => ({ hond: tNL("Gewicht van je hond"), kat: tNL("Gewicht van je kat"), konijn: tNL("Gewicht van je konijn"), knaagdier: tNL("Gewicht van je knaagdier") });

/** Rekenhulp: gewicht van het dier → gram per dag en hoe lang de gekozen verpakking meegaat. */
export function FeedingHelper({ table, animal, packKg, kg: kgIn = null, setKg: setKgIn = null, petLabel = null }) {
  const lo = table[0][0]; const hi = table[table.length - 1][0];
  const [own, setOwn] = useState(String(table[Math.floor(table.length / 2)][0]).replace('.', ','));
  const kg = kgIn ?? own; const setKg = setKgIn || setOwn;
  const grams = feedingFor(table, String(kg).replace(',', '.'));
  const days = grams ? daysPerPack(packKg, grams) : null;
  const who = petLabel ? tNLt`Gewicht van ${petLabel}` : WEIGHT_OF()[String(animal || '').toLowerCase()] || tNL("Gewicht van je dier");
  return (
    <div className="shop-dier-feed">
      <label className="shop-dier-feed-input">
        <span>{who}</span>
        <span className="shop-dier-feed-field">
          <input type="text" inputMode="decimal" value={kg} onChange={(e) => setKg(e.target.value.replace(/[^0-9.,]/g, '').slice(0, 5))} aria-describedby="shop-dier-feed-out" />
          <span aria-hidden="true">kg</span>
        </span>
      </label>
      <p id="shop-dier-feed-out" className="shop-dier-feed-out" aria-live="polite">
        {grams ? <><b>{tNLt`Ongeveer ${grams} gram per dag`}</b>{days ? <span>{tNLt`Een verpakking van ${kgText(packKg)} kg is genoeg voor ongeveer ${days} dagen.`}</span> : null}</>
          : <span>{tNLt`Het advies gaat over dieren van ${kgText(lo)} tot ${kgText(hi)} kg.`}</span>}
      </p>
      <table className="shop-dier-feed-table">
        <caption className="shop-sr-only">{tNL("Voedingsadvies per lichaamsgewicht")}</caption>
        <thead><tr><th scope="col">{tNL("Gewicht")}</th><th scope="col">{tNL("Per dag")}</th></tr></thead>
        <tbody>{table.map(([w, g]) => <tr key={w}><td>{kgText(w)} kg</td><td>{g} g</td></tr>)}</tbody>
      </table>
    </div>
  );
}

/** Herhaalbestelling: de abonnementen van de winkel voor dit product (alleen als die er zijn). */
function RepeatOrder({ api, refId, root, go, eur, title, variants, gpd = null, who = null }) {
  const [plans, setPlans] = useState([]);
  useEffect(() => {
    let alive = true;
    api('/subscriptions').then((ps) => { if (alive) setPlans(plansFor(ps, refId)); }).catch(() => { if (alive) setPlans([]); });
    return () => { alive = false; };
  }, [api, refId]);
  if (!plans.length) return null;
  const fitOf = (size, pl) => (gpd && who ? planFit(weightKg(size), gpd, pl) : null);
  return (
    <div className="shop-dier-repeat">
      <div className="shop-dier-repeat-head"><ProIcon name="clock" size={16} /><b>{tNL("Vaste levering")}</b></div>
      <ul>
        {plans.slice(0, 4).map((pl) => {
          const pct = Number(pl.discount_pct) || 0;
          const { size, variant: v } = planVariant(pl, title, variants);
          const each = v?.price != null ? Number(v.price) * (1 - pct / 100) * (Number(pl.quantity) || 1) : null;
          return (
            <li key={pl.handle}>
              <a href={`${root}/abonnementen?plan=${enc(pl.handle)}`} onClick={nav(go, `/abonnementen?plan=${enc(pl.handle)}`)}>
                <span>{everyLabel(pl.interval_count, pl.interval_unit)}{size ? `, ${size.replace(/ /g, '\u00a0')}` : ''}{Number(pl.quantity) > 1 ? `, ${pl.quantity} ${tNL("stuks")}` : ''}
                  {fitOf(size, pl) && <small className={fitOf(size, pl).fits ? 'is-fit' : undefined}>{fitOf(size, pl).fits ? tNLt`Past bij ${who}, gaat ${fitOf(size, pl).days} dagen mee` : tNLt`Gaat bij ${who} ongeveer ${fitOf(size, pl).days} dagen mee`}</small>}</span>
                <span className="shop-dier-repeat-price">{each != null ? eur(each) : ''}{pct > 0 && <small>{tNLt`${pct}% korting`}</small>}</span>
              </a>
            </li>
          );
        })}
      </ul>
      <p>{tNL("Pauzeren of stoppen kan altijd via de link in je mail.")}</p>
    </div>
  );
}

export function DierProductView(props) {
  const { p, img, setImg, variant, setVariant, qty, setQty, msg, err, setErr, setIns, extras, plus = {}, pers, setPers, missing, preorder, add, ready, lineFor,
    api, go, token, wish, compare, wcfg, root = '', eur, textOnly, Err } = props;
  const rawVariants = Array.isArray(props.sizeVariants) ? props.sizeVariants : p.variants;
  // Inhoud van klein naar groot (2 kg, 6 kg, 12 kg), ook als de feed ze anders aanlevert.
  const kgOf = (v) => weightKg(v.size) ?? Infinity;
  const sizeVariants = rawVariants.some((v) => weightKg(v.size)) ? [...rawVariants].sort((a, b) => kgOf(a) - kgOf(b)) : rawVariants;
  const base = props.baseVariant !== undefined ? props.baseVariant : p.variants[0];
  const { info } = useContext(ShopLook);
  const [showVideo, setShowVideo] = useState(false);
  const hasVideo = !!videoMode(extras?.video);
  const images = Array.isArray(props.images) ? props.images : (p.images || []);
  const n = images.length;
  const cur = images[img] || images[0];
  // Nog niets gekozen: de goedkoopste leverbare variant tonen, met "vanaf" als er meer prijzen zijn.
  const cheapest = [...sizeVariants].filter((v) => v.in_stock).sort((a, b) => Number(a.price) - Number(b.price))[0] || base;
  const shown = variant || (sizeVariants.length > 1 ? cheapest : base);
  const from = !variant && new Set(sizeVariants.map((v) => Number(v.price))).size > 1;
  const price = shown?.price;
  const list = shown?.list_price;
  const onSale = list != null && price != null && Number(list) > Number(price) + 0.004;
  const perKg = pricePerKg(price, shown?.size);
  const desc = textOnly(p.description);
  const lead = desc ? shortText(desc, 200) : null;
  const parts = String(p.category || '').split('>').map((x) => x.trim()).filter(Boolean);
  const animal = parts[0] || null;
  const m = p.merchant || {};
  const estimate = sizeVariants.some((v) => v.in_stock) ? estimateText(p.delivery) : null;
  const returnText = returnCheckText(info);
  const chips = profileChips(p.attributes);
  const composition = attr(p.attributes, 'samenstelling');
  const analysis = parseAnalysis(attr(p.attributes, 'analytische_bestanddelen'));
  const feedingRaw = attr(p.attributes, 'voedingsadvies');
  const feeding = parseFeeding(feedingRaw);
  const packKg = weightKg(shown?.size) || weightKg(sizeVariants[sizeVariants.length - 1]?.size);
  // Dierprofiel: gewicht van het eigen dier als het bij dit product hoort (zelfde dier als de categorie).
  const [pet] = useDierProfiel(root);
  const petHere = !!pet?.kg && soortOf(pet.soort)?.cat.toLowerCase() === String(animal || '').toLowerCase();
  const [feedKg, setFeedKg] = useState(() => (petHere ? String(pet.kg).replace('.', ',') : feeding ? String(feeding[Math.floor(feeding.length / 2)][0]).replace('.', ',') : ''));
  const gpd = feeding ? feedingFor(feeding, String(feedKg).replace(',', '.')) : null;
  const who = petHere ? petName(pet) : null;
  // In de winkelwagen: het voer onthouden voor Bijna op (alleen met voedingsadvies en een inhoud in kilo of gram).
  const addAndKeep = async () => {
    await add();
    if (variant && gpd && weightKg(variant.size)) addStock(root, { ref: p.ref, sku_ref: variant.sku_ref, title: p.title, size: variant.size, gpd, path: productPath(p), animal });
  };
  const rest = shownAttributes(p.attributes).filter(([k]) => !isOwnAttr(k) && attrLabel(k).toLowerCase() !== 'smaak').slice(0, 16);
  const byWeight = sizeVariants.some((v) => weightKg(v.size));
  const anyStock = sizeVariants.some((v) => v.in_stock);
  const stockText = !variant ? (anyStock ? tNL("Op voorraad") : preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht"))
    : !variant.in_stock ? (preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht"))
      : variant.stock != null && variant.stock <= 5 ? tNLt`Nog ${variant.stock} op voorraad` : tNL("Op voorraad");
  const maxQty = Math.max(1, Math.min(10, variant && !variant.in_stock && preorder ? 10 : variant?.stock ?? 10));
  const single = sizeVariants.length <= 1 && !sizeVariants[0]?.size;
  // Telefoon: koopbalk onderin binnen duimbereik zolang de gewone knop niet in beeld is.
  const addRef = useRef(null);
  const sizesRef = useRef(null);
  const [barOn, setBarOn] = useState(false);
  useEffect(() => {
    const el = addRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setBarOn(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const needsChoice = !variant && !single;
  const barBuy = () => {
    if (needsChoice) { sizesRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' }); sizesRef.current?.querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); return; }
    addAndKeep();
  };
  return (
    <div className="shop-dier-pdp-wrap">
      <nav aria-label={tNL("Kruimelpad")} className="shop-dier-crumbs">
        <a href={root || '/'} onClick={nav(go, '/')}>{tNL("Home")}</a>
        {parts.map((part, i) => {
          const path = parts.slice(0, i + 1).join(' > ');
          return <React.Fragment key={path}><span aria-hidden="true">/</span><a href={`${root}/?categorie=${enc(path)}`} onClick={nav(go, `/?categorie=${enc(path)}`)}>{tShop(part)}</a></React.Fragment>;
        })}
      </nav>
      <div className="shop-dier-pdp">
        <div className="shop-dier-gallery">
          {showVideo && hasVideo ? <ProductVideo video={extras.video} start style={{ marginTop: 0 }} /> : (
            <div className="shop-dier-gallery-main">
              {cur && <img src={sizedSrc(cur, 960)} srcSet={srcSetOf(cur)} sizes="(max-width: 800px) 100vw, 640px" alt={p.image_alt?.[cur] || productAlt(p)} width="900" height="900" fetchpriority="high" />}
              {onSale && <span className="shop-dier-tag shop-dier-tag--sale">{tNL("Sale")}</span>}
            </div>
          )}
          {(n > 1 || hasVideo) && (
            <div className="shop-dier-thumbs">
              {images.slice(0, hasVideo ? 7 : 8).map((u, i) => (
                <button key={u} type="button" aria-label={tNLt`Foto ${i + 1} van ${n}`} aria-current={u === cur && !showVideo ? 'true' : undefined} onClick={() => { setShowVideo(false); setImg(i); }}>
                  <img src={sizedSrc(u, 320)} alt="" loading="lazy" width="76" height="76" />
                </button>
              ))}
              {hasVideo && <VideoThumb video={extras.video} className="shop-dier-thumb-video" active={showVideo} onClick={() => setShowVideo(true)} />}
            </div>
          )}
        </div>
        <div className="shop-dier-buy">
          {p.brand && <a className="shop-dier-brand shop-dier-pdp-brand" href={`${root}/?merk=${enc(p.brand)}`} onClick={nav(go, `/?merk=${enc(p.brand)}`)}>{p.brand}</a>}
          <h1 className="shop-dier-h1">{p.title}</h1>
          {chips.length > 0 && (
            <dl className="shop-dier-profile">
              {chips.map((c) => <div key={c.key}><dt>{c.label}</dt><dd>{attrValue(c.value)}</dd></div>)}
            </dl>
          )}
          {lead && <p className="shop-dier-lead">{lead}{lead.length < desc.length && <> <a href="#shop-dier-info">{tNL("Lees meer")}</a></>}</p>}
          <div className="shop-dier-price">
            <span className={`shop-dier-price-now${onSale ? ' is-sale' : ''}`}>{from && <small>{tNL("vanaf")} </small>}{eur(price)}</span>
            {onSale && <s className="shop-dier-old"><span className="shop-sr-only">{tNL("Oude prijs")} </span>{eur(list)}</s>}
            {perKg != null && <span className="shop-dier-perkg">{tNLt`${eur(perKg)} per kg`}</span>}
          </div>
          <ProductExtras api={api} refId={p.ref} variant={variant} product={p} go={go} onData={setIns} hideDelivery={!!estimate}
            icon={(name) => <ProIcon name={name} size={15} style={{ display: 'inline-block', verticalAlign: '-2px' }} />} />
          {!single && (
            <fieldset className="shop-dier-sizes" ref={sizesRef}>
              <legend>{byWeight ? tNL("Inhoud") : tNL("Maat")}</legend>
              <div>
                {sizeVariants.map((v) => {
                  const orderable = v.in_stock || !!preorder;
                  const vk = pricePerKg(v.price, v.size);
                  return (
                    <button key={v.sku_ref} type="button" disabled={!orderable} aria-pressed={variant?.sku_ref === v.sku_ref} onClick={() => { setVariant(v); setErr(null); }}>
                      <b>{v.size || v.color || tNL("Standaard")}</b>
                      <span>{eur(v.price)}</span>
                      {vk != null && <small>{`${eur(vk)}/kg`}</small>}
                      {!v.in_stock && <small>{preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht")}</small>}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}
          <PreorderNotice preorder={preorder} variant={variant} />
          <StoreAvailability api={api} refId={p.ref} variant={variant} />
          <Personalisation fields={extras?.personalisation} values={pers} onChange={setPers} missing={missing} />
          {props.typeBox || null}
          <div className="shop-dier-addrow" ref={addRef}>
            <select aria-label={tNL("Aantal")} value={qty} onChange={(e) => setQty(Number(e.target.value))}>
              {Array.from({ length: maxQty }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
            </select>
            <button type="button" className="shop-dier-add" onClick={addAndKeep}>{winkelWoord("In winkelwagen")}</button>
          </div>
          <Err text={err} />
          {msg && <div role="status" className="shop-dier-msg">{msg} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar winkelwagen")}</a></div>}
          <RepeatOrder api={api} refId={p.ref} root={root} go={go} eur={eur} title={p.title} variants={sizeVariants} gpd={petHere ? gpd : null} who={who} />
          <ul className="shop-dier-facts">
            <li><ProIcon name="box" size={16} /><span>{stockText}</span></li>
            {(estimate || m.shipping_days) && <li><ProIcon name="truck" size={16} /><span>{estimate || tNLt`Levertijd ${daysText(m.shipping_days)}`}</span></li>}
            {m.free_shipping_from != null && <li><ProIcon name="check" size={16} /><span>{Number(m.free_shipping_from) === 0 ? tNL("Gratis verzending") : tNLt`Gratis verzending vanaf ${eur(m.free_shipping_from)}`}</span></li>}
            {returnText && <li><ProIcon name="return" size={16} /><span>{returnText}</span></li>}
          </ul>
          {(plus.express?.buy_now || wish || compare) && (
            <div className="shop-dier-secondary">
              {plus.express?.buy_now && <BuyNowButton className="shop-dier-link-btn" api={api} go={go} line={lineFor} validate={ready} onError={setErr} />}
              {wish && <button type="button" className="shop-dier-link-btn" aria-pressed={wish.refs.includes(p.ref)} onClick={() => wish.toggle(p.ref)}>
                <ProIcon name="heart" size={16} style={wish.refs.includes(p.ref) ? { fill: 'currentColor' } : undefined} />{wish.refs.includes(p.ref) ? tNL("Op je verlanglijst") : tNL("Op verlanglijst")}</button>}
              {compare && <button type="button" className="shop-dier-link-btn" aria-pressed={compare.refs.includes(p.ref)} onClick={() => compare.toggle(p.ref)}>
                {compare.refs.includes(p.ref) ? tNL("Niet vergelijken") : tNL("Vergelijken")}</button>}
            </div>
          )}
          <ProductQuestionLink api={api} go={go} refId={p.ref} />
          {p.merchant && !merchantHidden() && <div className="shop-dier-merchant">{tNL("Verkocht en verzonden door")} <b>{p.merchant.name}</b>{wcfg?.reviews?.merchant_reviews !== false && <MerchantScore api={api} slug={p.merchant.slug} />}</div>}
          <ReportLink go={go} root={root} refId={p.ref} />
        </div>
      </div>

      {(feeding || feedingRaw) && (
        <section className="shop-dier-band" aria-labelledby="shop-dier-feed-h">
          <div className="shop-dier-band-text">
            <h2 id="shop-dier-feed-h">{tNL("Voedingsadvies")}</h2>
            <p>{feeding ? tNL("Gram per dag, verdeeld over twee of meer maaltijden. Pas de hoeveelheid aan op beweging en conditie, en zorg altijd voor vers drinkwater.") : feedingRaw}</p>
          </div>
          {feeding && <FeedingHelper table={feeding} animal={animal} packKg={packKg} kg={feedKg} setKg={setFeedKg} petLabel={who} />}
        </section>
      )}

      <section id="shop-dier-info" className="shop-dier-info" aria-labelledby="shop-dier-info-h">
        <h2 id="shop-dier-info-h">{tNL("Productinformatie")}</h2>
        <div className="shop-dier-info-cols">
          <div>
            {desc && <div className="shop-dier-desc">{desc}</div>}
            <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} style={{ marginTop: 16 }} />
            {rest.length > 0 && <dl className="shop-dier-specs">{rest.map(([k, v]) => <div key={k}><dt>{attrLabel(k)}</dt><dd>{attrValue(v)}</dd></div>)}</dl>}
            <ProductSafety safety={p.safety} />
          </div>
          {(composition || analysis.length > 0) && (
            <div className="shop-dier-composition">
              {composition && <><h3>{tNL("Samenstelling")}</h3><p>{composition}</p></>}
              {analysis.length > 0 && <><h3>{tNL("Analytische bestanddelen")}</h3>
                <dl className="shop-dier-specs">{analysis.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></>}
            </div>
          )}
        </div>
      </section>
      <div className="shop-dier-more">
        <Reviews api={api} refId={p.ref} token={token} cfg={wcfg} summary={null} />
        {wcfg?.reviews?.questions !== false && <Questions api={api} refId={p.ref} />}
        <WidgetRows api={api} page="product" refId={p.ref} go={go} token={token} />
      </div>
      <div className={`shop-dier-stickybuy${barOn ? ' is-on' : ''}`} aria-hidden={!barOn}>
        {msg
          ? <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')} tabIndex={barOn ? 0 : -1}>{tNL("Naar winkelwagen")}</a>
          : <span>{shown?.size && !from && <small>{shown.size}</small>}<b>{from && <small>{tNL("vanaf")} </small>}{eur(price)}</b></span>}
        <button type="button" onClick={barBuy} tabIndex={barOn ? 0 : -1}>{needsChoice ? (byWeight ? tNL("Kies de inhoud") : tNL("Kies een maat")) : winkelWoord("In winkelwagen")}</button>
      </div>
    </div>
  );
}
