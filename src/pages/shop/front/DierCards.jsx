// Productkaarten in de stijl Dier (layout.card_style = 'dier'): rond en zacht, de foto op een wit vlak in een warme
// kaart, daaronder het dier en de soort product, naam, merk, prijs ("vanaf" bij meer inhouden) en de prijs per kilo.
// Met een dierprofiel krijgt een kaart die past het label "Past bij Max".
// Zelfde rooster als de gewone kaarten (--shop-grid), zodat de productrij (StoreSections) er ook mee werkt.
// Opmaak: front/dierCss.js.

import React, { useContext } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { MiniRating } from '../ShopWidgets';
import { ShopLook, cardBadges, stockState, stockLabel, secondImage, productImg } from './proKit';
import { animalOf, contentRange, weightKg, sizedSrc, srcSetOf } from './dierKit';
import { useDierProfiel, usePetFits, fitsLabel } from './dierProfiel';
import { tShop } from './shopTexts';
import { productPath } from '../productPath';
import { productAlt } from '../legal/a11y';

/** Laagste prijs per kilo over de inhouden (vanafprijs bij de kleinste, hoogste prijs bij de grootste), of null. */
export function cardPerKg(p) {
  const kgs = (p?.sizes || []).map(weightKg).filter((n) => n > 0);
  if (!kgs.length || !(Number(p.price) > 0)) return null;
  const lo = Math.min(...kgs); const hi = Math.max(...kgs);
  const options = [Number(p.price) / lo];
  if (Number(p.price_max) > 0 && hi > lo) options.push(Number(p.price_max) / hi);
  return Math.min(...options);
}

export function DierCard({ p, i = 0, go, onPick = null, root = '', money, fit = null }) {
  const img = productImg(p.image);
  const img2 = secondImage(p);
  // Eén label per kaart (korting gaat voor): rustiger in een rooster vol nieuwe producten.
  const badges = [...cardBadges(p)].sort((a, b) => (b.kind === 'sale') - (a.kind === 'sale')).slice(0, 1);
  const st = stockState(p);
  const to = productPath(p);
  const sale = !!(p.list_price && Number(p.list_price) > Number(p.price || 0));
  const from = Number(p.price_max) > Number(p.price) + 0.004;
  // Bij meer inhouden hoort de oude prijs bij een andere inhoud dan de vanafprijs: dan alleen het label.
  const oldPrice = sale && !from;
  const { animal, kind } = animalOf(p.category);
  const content = contentRange(p.sizes);
  const perKg = cardPerKg(p);
  return (
    <a href={`${root}${to}`} className="shop-dier-card" data-stock={st}
      onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); if (onPick) onPick(p, i); go(to); }}>
      <div className="shop-dier-card-media">
        {img && <img className="shop-dier-card-img1" src={sizedSrc(img, 480)} srcSet={srcSetOf(img, 960)} sizes="(max-width: 640px) 46vw, (max-width: 1000px) 31vw, 300px" alt={productAlt(p)} loading="lazy" width="400" height="400" />}
        {img2 && <img className="shop-dier-card-img2" src={sizedSrc(img2, 480)} srcSet={srcSetOf(img2, 960)} sizes="(max-width: 640px) 46vw, (max-width: 1000px) 31vw, 300px" alt="" loading="lazy" width="400" height="400" />}
        {fit && <span className="shop-dier-fit">{fit}</span>}
        {badges.length > 0 && (
          <div className="shop-dier-card-badges">
            {badges.map((b) => <span key={b.kind} className={`shop-dier-tag${b.kind === 'sale' ? ' shop-dier-tag--sale' : ''}`}>{b.label}</span>)}
          </div>
        )}
      </div>
      <div className="shop-dier-card-body">
        {(animal || kind) && <span className="shop-dier-card-kind">{[animal, kind].filter(Boolean).map(tShop).join(' / ')}</span>}
        <span className="shop-dier-card-title">{p.title}</span>
        {p.brand && <span className="shop-dier-card-brand">{p.brand}</span>}
        <MiniRating rating={p.rating} />
        <span className="shop-dier-card-foot">
          <span className={`shop-dier-card-price${sale ? ' is-sale' : ''}`}>
            {from && <span className="shop-dier-from">{tNL("vanaf")} </span>}
            {money(p.price)}
            {oldPrice && <s className="shop-dier-old"><span className="shop-sr-only">{tNL("Oude prijs")} </span>{money(p.list_price)}</s>}
          </span>
        </span>
        {(perKg != null || content) && <span className="shop-dier-card-content">{perKg != null ? <>{from && `${tNL("vanaf")} `}{tNLt`${money(perKg)} per kg`}</> : content}</span>}
        {st !== 'in' && <span className="shop-dier-card-stock">{stockLabel(st)}</span>}
      </div>
    </a>
  );
}

/** Rooster met dier-kaarten (zelfde props als ProductGrid in ShopPage). */
export function DierProductGrid({ items, go, onPick = null }) {
  const { root = '', money, api = null } = useContext(ShopLook);
  const [pet] = useDierProfiel(root);
  const fits = usePetFits(api, pet);
  const label = fits ? fitsLabel(pet) : null;
  return (
    <div className="shop-dier-grid">
      {(items || []).map((p, i) => <DierCard key={p.ref} p={p} i={i} go={go} onPick={onPick} root={root} money={money} fit={label && fits.refs.has(p.ref) ? label : null} />)}
    </div>
  );
}
