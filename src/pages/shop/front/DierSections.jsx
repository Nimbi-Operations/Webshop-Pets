// Homepage-secties in de stijl Dier (thema met layout.header = 'dier'). Zelfde soorten en instellingen als de
// gewone secties (de winkelier bewerkt ze op dezelfde plek), andere opmaak:
//  - hero: foto over de volle breedte, tekst op een effen vlak linksonder (telefoon: tekst onder de foto);
//  - category_tiles: winkelen per dier, per dier een foto en de soorten producten eronder als links;
//  - text_image: groot beeld met een rustige tekstkolom;
//  - usp_bar: een regel met korte afspraken, zonder pictogrammen;
//  - pet_profile en refill (alleen in deze stijl): wie is je huisdier, de persoonlijke home, vaste levering en bijna op
//    (front/DierPet.jsx).
// Opmaak: front/dierCss.js. Alle tekst als tekst (React escapet), links via ThemeLink/linkHref.

import React, { useContext, useId } from 'react';
import { tNL } from '../../../i18n/tNL';
import { ThemeLink } from './ShopChrome';
import { safeImg, linkHref } from './themeKit';
import { useTopCategories, useAutoImage } from './storeData';
import { tShop } from './shopTexts';
import { ShopLook } from './proKit';
import { withSeasonUsp } from '../levering';
import { PetSection, RefillSection } from './DierPet';
import { sizedSrc, srcSetOf } from './dierKit';

export const DIER_SECTION_TYPES = ['hero', 'category_tiles', 'text_image', 'usp_bar', 'pet_profile', 'refill'];

export function DierHero({ s, root, go, first }) {
  const img = safeImg(s.image);
  const H = first ? 'h1' : 'h2';
  return (
    <section className={`shop-dier-hero${img ? '' : ' is-plain'}`} data-height={s.height || 'medium'}>
      {img && <img className="shop-dier-hero-img" src={sizedSrc(img, 1280)} srcSet={srcSetOf(img)} sizes="100vw" alt={s.image_alt || ''} width="1600" height="1000" fetchpriority={first ? 'high' : undefined} loading={first ? 'eager' : 'lazy'} />}
      <div className="shop-dier-hero-panel">
        {s.title && <H className="shop-dier-hero-title">{s.title}</H>}
        {s.text && <p className="shop-dier-hero-text">{s.text}</p>}
        {s.button_label && linkHref(s.button_link) && <ThemeLink link={s.button_link} root={root} go={go} className="shop-dier-btn">{s.button_label}</ThemeLink>}
      </div>
    </section>
  );
}

function AnimalTile({ api, tile, root, go }) {
  const own = safeImg(tile.image);
  const auto = useAutoImage(api, { type: 'category', value: tile.path || tile.link?.value }, !own && !!(tile.path || tile.link?.value));
  const img = own || auto;
  const kids = (tile.children || []).filter((c) => c?.path && (c.count == null || c.count > 0)).slice(0, 4);
  return (
    <li className="shop-dier-animal">
      <ThemeLink link={tile.link} root={root} go={go} className="shop-dier-animal-main">
        <span className="shop-dier-animal-media">{img && <img src={sizedSrc(img, 640)} srcSet={srcSetOf(img, 960)} sizes="(max-width: 640px) 45vw, 25vw" alt={own ? (tile.image_alt || '') : ''} loading="lazy" width="400" height="500" />}</span>
        <span className="shop-dier-animal-name">{tile.label}</span>
      </ThemeLink>
      {kids.length > 0 && (
        <ul className="shop-dier-animal-kids">
          {kids.map((c) => <li key={c.path}><ThemeLink link={{ type: 'category', value: c.path }} root={root} go={go}>{tShop(c.name)}</ThemeLink></li>)}
        </ul>
      )}
    </li>
  );
}
/** Winkelen per dier: de hoofdcategorieën (automatisch) of eigen tegels, met de subcategorieën eronder. */
export function DierAnimals({ api, s, root, go }) {
  const auto = s.mode === 'auto';
  const cats = useTopCategories(api, Math.max(2, Math.min(6, Number(s.limit) || 5)), true);
  const byPath = new Map(cats.map((c) => [String(c.path).toLowerCase(), c]));
  const tiles = auto
    ? cats.map((c) => ({ label: c.name, path: c.path, link: { type: 'category', value: c.path }, children: c.children }))
    : (s.tiles || []).filter((t) => t?.label && linkHref(t.link)).map((t) => ({ ...t, children: t.link?.type === 'category' ? byPath.get(String(t.link.value).toLowerCase())?.children : null }));
  const id = useId();
  if (!tiles.length) return null;
  return (
    <section className="shop-dier-wrap shop-dier-animals" aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Categorieën")}>
      {s.title && <h2 id={id} className="shop-dier-h2">{s.title}</h2>}
      <ul className="shop-dier-animal-list" style={{ '--n': tiles.length }}>
        {tiles.map((t, i) => <AnimalTile key={`${t.label}-${i}`} api={api} tile={t} root={root} go={go} />)}
      </ul>
    </section>
  );
}

export function DierStory({ s, root, go, RichText }) {
  const img = safeImg(s.image);
  return (
    <section className={`shop-dier-wrap shop-dier-story${s.image_position === 'right' ? ' is-right' : ''}`}>
      {img && <img className="shop-dier-story-img" src={sizedSrc(img, 960)} srcSet={srcSetOf(img)} sizes="(max-width: 800px) 100vw, 50vw" alt={s.image_alt || ''} loading="lazy" width="1000" height="800" />}
      <div className="shop-dier-story-text">
        {s.title && <h2 className="shop-dier-h2">{s.title}</h2>}
        {s.text && (RichText ? <RichText text={s.text} root={root} go={go} /> : <p>{s.text}</p>)}
        {s.button_label && linkHref(s.link) && <ThemeLink link={s.link} root={root} go={go} className="shop-dier-btn shop-dier-btn--line">{s.button_label}</ThemeLink>}
      </div>
    </section>
  );
}

export function DierPromises({ s }) {
  const { info } = useContext(ShopLook) || {};
  const items = withSeasonUsp(s.items, info).filter((x) => x?.text);
  if (!items.length) return null;
  return (
    <section className="shop-dier-promises" aria-label={tNL("Voordelen")}>
      <ul className="shop-dier-wrap">{items.map((it, i) => <li key={i}><b>{it.text}</b>{it.detail && <span>{it.detail}</span>}</li>)}</ul>
    </section>
  );
}

/** Sectie in de stijl Dier, of null als deze soort de gewone opmaak houdt. */
export function renderDierSection(sec, i, { api, root, go, first, RichText }) {
  const s = sec.settings || {};
  const k = sec.id || `${sec.type}-${i}`;
  switch (sec.type) {
    case 'hero': return <DierHero key={k} s={s} root={root} go={go} first={first} />;
    case 'category_tiles': return <DierAnimals key={k} api={api} s={s} root={root} go={go} />;
    case 'text_image': return <DierStory key={k} s={s} root={root} go={go} RichText={RichText} />;
    case 'usp_bar': return s.items?.length ? <DierPromises key={k} s={s} /> : null;
    case 'pet_profile': return <PetSection key={k} s={s} api={api} root={root} go={go} first={first} />;
    case 'refill': return <RefillSection key={k} s={s} api={api} root={root} go={go} />;
    default: return null;
  }
}
