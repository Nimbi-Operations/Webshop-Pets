// Kop, footer en categoriekop in de stijl Dier (layout.header/footer/category_header = 'dier').
// Kop: één smalle regel met logo, de dieren als menu, zoeken, Mijn dier en de iconen; geen voordelenstrook.
// Telefoon (kop scrollt mee): menu, logo en Mijn dier bovenaan, de dieren als rij om door te vegen, en onderin een tabbalk met Home,
// Mijn dier, Zoeken, Vaste levering en Mandje (duimbereik). Mijn dier opent een venster met het dierprofiel.
// De staat van het menu (open paneel, lade) komt uit ShopHeader, zodat aanwijzen, klikken en Escape werken zoals in
// de andere stijlen. Opmaak: front/dierCss.js.

import React, { useContext, useEffect, useId, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ProIcon } from './ProIcons';
import { returnCheckText } from '../levering';
import { tShop, winkelWoord } from './shopTexts';
import { trailOf } from './dierKit';
import { nodeSlug } from './themeKit';
import { ShopLook, aantalProducten } from './proKit';
import { PetFinder, PetPassport } from './DierPet';
import { useDierProfiel, petName, soortOf } from './dierProfiel';
import { kies, nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel

const nav = (go, to, after) => (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); after?.(); go(to); };

/** Account, verlanglijst en winkelwagen (met aantal) rechts in de kop. */
export function DierHeaderIcons({ root, go, wishCount = 0, cartCount = 0, accountLabel = null }) {
  return (
    <nav aria-label={tNL("Mijn winkel")} className="shop-dier-icons">
      {/* Onder 1500 px staat er alleen een pictogram: de naam staat daarom altijd in aria-label. */}
      <a href={`${root}/account`} className="shop-dier-icon shop-dier-hide-sm" onClick={nav(go, '/account')} aria-label={accountLabel || tNL("Inloggen")}>
        <ProIcon name="user" size={20} /><span>{accountLabel || tNL("Inloggen")}</span>
      </a>
      <a href={`${root}/verlanglijst`} className="shop-dier-icon shop-dier-hide-sm" onClick={nav(go, '/verlanglijst')}
        aria-label={wishCount > 0 ? tNLt`Verlanglijst, ${wishCount} producten` : tNL("Verlanglijst")}>
        <ProIcon name="heart" size={20} /><span>{tNL("Verlanglijst")}</span>
      </a>
      <a href={`${root}/winkelwagen`} className="shop-dier-icon shop-dier-cart" onClick={nav(go, '/winkelwagen')} aria-label={tNLt`Winkelwagen, ${cartCount} artikelen`}>
        <ProIcon name="bag" size={20} /><span className="shop-dier-hide-sm">{tNL("Winkelwagen")}</span>
        {cartCount > 0 && <b className="shop-dier-count" aria-hidden="true">{cartCount > 99 ? '99+' : cartCount}</b>}
      </a>
    </nav>
  );
}

// Eigen lijniconen voor de tabbalk (zelfde lijndikte als ProIcon).
function TabIcon({ name }) {
  const d = {
    home: 'M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-5.5h-5V21H5a1 1 0 0 1-1-1z',
    paw: 'M8.5 10.5a1.8 2.2 0 1 0 0-.01M15.5 10.5a1.8 2.2 0 1 0 0-.01M5 14.5a1.6 1.9 0 1 0 0-.01M19 14.5a1.6 1.9 0 1 0 0-.01M12 13.5c-2.6 0-4.5 2.6-4.5 4.4 0 1.3 1 2.1 2.3 2.1.9 0 1.4-.5 2.2-.5s1.3.5 2.2.5c1.3 0 2.3-.8 2.3-2.1 0-1.8-1.9-4.4-4.5-4.4z',
    repeat: 'M4 12a7 7 0 0 1 12-4.9L18 9M18 4v5h-5M20 12a7 7 0 0 1-12 4.9L6 15M6 20v-5h5',
  }[name];
  if (!d) return <ProIcon name={name} size={22} />;
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={d} /></svg>;
}

/** Foto's per diersoort uit de sectie Dierprofiel van de home (voor de keuzeknoppen in het venster). */
const animalsOf = (theme) => (theme?.home?.sections || []).find((x) => x?.type === 'pet_profile')?.settings?.animals || [];

/** Venster Mijn dier: het paspoort, of de vragen als er nog geen profiel is. */
export function PetSheet({ onClose, root = '', animals = [] }) {
  const [p, save] = useDierProfiel(root);
  const [edit, setEdit] = useState(!p);
  const box = useRef(null);
  const id = useId();
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const back = document.activeElement;
    box.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); back?.focus?.(); };
  }, [onClose]);
  return (
    <div className="shop-dier-sheet">
      <button type="button" className="shop-dier-sheet-bg" tabIndex={-1} aria-label={tNL("Sluiten")} onClick={onClose} />
      <div className="shop-dier-sheet-panel" role="dialog" aria-modal="true" aria-labelledby={id} ref={box} tabIndex={-1}>
        <div className="shop-dier-sheet-head">
          <h2 id={id}>{tNL("Mijn dier")}</h2>
          <button type="button" className="shop-dier-x" onClick={onClose} aria-label={tNL("Sluiten")}><ProIcon name="close" size={20} /></button>
        </div>
        {p && !edit
          ? <PetPassport p={p} animals={animals} root={root} onEdit={() => setEdit(true)} H="h3" />
          : <PetFinder animals={animals} initial={p} onSave={(v) => { save(v); setEdit(false); }} onCancel={p ? () => setEdit(false) : onClose} />}
      </div>
    </div>
  );
}

/** Tabbalk onderin op de telefoon. */
export function DierTabBar({ root = '', go, onPet, onSearch, searchOpen = false, petLabel }) {
  const look = useContext(ShopLook) || {};
  const count = look.cartCount || 0;
  const here = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : '';
  const at = (to) => (here === `${root}${to}`.replace(/\/+$/, '') ? 'page' : undefined);
  return (
    <nav className="shop-mobile-only shop-dier-tabbar" aria-label={tNL("Snelmenu")}>
      <a href={root || '/'} onClick={nav(go, '/')} aria-current={here === (root || '').replace(/\/+$/, '') ? 'page' : undefined}><TabIcon name="home" /><span>{tNL("Home")}</span></a>
      <button type="button" onClick={onPet} aria-haspopup="dialog"><TabIcon name="paw" /><span>{petLabel}</span></button>
      <button type="button" onClick={onSearch} aria-expanded={searchOpen} aria-controls="shop-dier-search"><TabIcon name="search" /><span>{tNL("Zoeken")}</span></button>
      <a href={`${root}/abonnementen`} onClick={nav(go, '/abonnementen')} aria-current={at('/abonnementen')}><TabIcon name="repeat" /><span>{winkelWoord("Vaste levering", 'menu')}</span></a>
      <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')} aria-current={at('/winkelwagen')} aria-label={tNLt`Mandje, ${count} artikelen`}>
        <TabIcon name="bag" /><span>{tNL("Mandje")}</span>{count > 0 && <b className="shop-dier-count" aria-hidden="true">{count > 99 ? '99+' : count}</b>}
      </a>
    </nav>
  );
}

/**
 * De kop. Krijgt van ShopHeader de onderdelen (brand, search, icons, menu) en de menustaat; Link = ThemeLink,
 * MegaPanel en MobileMenu uit ShopChrome (één menu-logica voor alle stijlen).
 */
export function DierHeader({ theme, brand, search, icons, menu, root, go, st, Link, MegaPanel, MobileMenu, accountLabel = null }) {
  const { open, drawer, setDrawer, setOpen, hoverItem, leaveMenu, clickItem, close, stopTimer, viaHover } = st;
  const [pet] = useDierProfiel(root);
  const [sheet, setSheet] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const petLabel = pet?.naam || tNL("Mijn dier");
  const openSearch = () => {
    setSearchOpen((x) => !x);
    setTimeout(() => document.querySelector('#shop-dier-search input')?.focus(), 30);
  };
  const closeSheet = React.useCallback(() => setSheet(false), []);
  return (
    <>
      <header className="shop-dier-header" data-sticky={theme.layout.sticky_header ? '1' : '0'}>
        <div className="shop-dier-bar">
          {menu.length > 0 && (
            <button type="button" className="shop-mobile-only shop-dier-menubtn" aria-expanded={drawer} aria-controls="shop-drawer"
              aria-label={drawer ? tNL("Menu sluiten") : tNL("Menu openen")} onClick={() => setDrawer((x) => !x)}>
              <ProIcon name={drawer ? 'close' : 'menu'} size={22} />
            </button>
          )}
          <div className="shop-dier-brand">{brand}</div>
          {menu.length > 0 && (
            <nav aria-label={tNL("Hoofdmenu")} className="shop-desktop-only shop-dier-nav" onPointerLeave={leaveMenu}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { stopTimer(); setOpen(null); } }}>
              <ul>
                {menu.map((it) => {
                  const kids = (it.children || []).length > 0;
                  const isOpen = open === it.id;
                  return (
                    <li key={it.id || it.label} className={it.highlight ? 'is-highlight' : undefined} onPointerEnter={(e) => hoverItem(e, kids ? it.id : null)}>
                      {kids ? (
                        <button type="button" aria-expanded={isOpen} aria-haspopup="true" onClick={() => clickItem(it.id)}
                          onFocus={() => { if (open && open !== it.id) { stopTimer(); viaHover.current = false; setOpen(it.id); } }}>
                          {it.label}<ProIcon name="chevron" size={13} />
                        </button>
                      ) : <Link link={it.link} root={root} go={go} onClick={close}>{it.label}</Link>}
                      {kids && <MegaPanel item={{ ...it, __open: isOpen }} root={root} go={go} close={close} mega={!!it.mega} />}
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
          <div id="shop-dier-search" className={`shop-dier-search${searchOpen ? ' is-open' : ''}`}>{search}</div>
          <button type="button" className="shop-dier-petchip" onClick={() => setSheet(true)} aria-haspopup="dialog">
            <TabIcon name="paw" /><span>{petLabel}</span>
          </button>
          {icons}
        </div>
        {menu.length > 0 && (
          <nav aria-label={tNL("Dieren")} className="shop-mobile-only shop-dier-chips">
            <ul>{menu.filter((it) => it.link).map((it) => <li key={it.id || it.label} className={it.highlight ? 'is-highlight' : undefined}><Link link={it.link} root={root} go={go} onClick={close}>{it.label}</Link></li>)}</ul>
          </nav>
        )}
        {drawer && (
          <nav id="shop-drawer" aria-label={tNL("Menu")} className="shop-mobile-only shop-dier-drawer">
            <div className="shop-dier-drawer-links">
              <a href={`${root}/account`} onClick={nav(go, '/account', close)}><ProIcon name="user" size={18} />{accountLabel || tNL("Inloggen")}</a>
              <a href={`${root}/verlanglijst`} onClick={nav(go, '/verlanglijst', close)}><ProIcon name="heart" size={18} />{tNL("Verlanglijst")}</a>
            </div>
            <MobileMenu items={menu} root={root} go={go} close={close} />
          </nav>
        )}
      </header>
      <DierTabBar root={root} go={go} onPet={() => setSheet(true)} onSearch={openSearch} searchOpen={searchOpen} petLabel={petLabel} />
      {sheet && <PetSheet onClose={closeSheet} root={root} animals={animalsOf(theme)} />}
    </>
  );
}

/**
 * Footer in de stijl Dier: donker groen vlak, winkelnaam en contact links, de kolommen rechts, onderaan betaalmethoden en
 * de juridische regel. Zelfde gegevens als ProFooter (ShopFooter rekent ze uit).
 */
export function DierFooter({ f, shop, info, cols, legal, ct, socialCol, root, go, before = null, settings = null, Link, payLabel = {}, socialLabel = {} }) {
  return (
    <footer className="shop-dier-footer">
      {before}
      <div className="shop-dier-footer-main">
        <div className="shop-dier-footer-about">
          <p className="shop-dier-footer-name">{shop.name}</p>
          {f.about && <p>{f.about}</p>}
          <address>
            {ct.phone && <a href={`tel:${String(ct.phone).replace(/[^0-9+]/g, '')}`}>{ct.phone}</a>}
            {ct.email && <a href={`mailto:${ct.email}`}>{ct.email}</a>}
            {ct.hours && <span>{ct.hours}</span>}
            {ct.address && <span style={{ whiteSpace: 'pre-line' }}>{ct.address}</span>}
          </address>
        </div>
        {cols.map((c, i) => (
          <nav key={`${c.title}-${i}`} aria-label={c.title || tNL("Links")}
            className={(c.links || []).length > 0 && c.links.every((l) => l.link?.type === 'category') ? 'shop-dier-footer-cats' : undefined}>
            {c.title && <h2>{c.title}</h2>}
            <ul>{(c.links || []).map((l) => <li key={l.id || l.label}>{l.href ? <a href={l.href}>{l.label}</a> : <Link link={l.link} root={root} go={go}>{l.label}</Link>}</li>)}</ul>
          </nav>
        ))}
        {socialCol && (
          <nav aria-label={tNL("Volg ons")}>
            <h2>{tNL("Volg ons")}</h2>
            <ul>{f.social.map((s) => <li key={s.network}><a href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a></li>)}</ul>
          </nav>
        )}
      </div>
      <div className="shop-dier-footer-bottom">
        {f.payment_icons?.length > 0 && <ul aria-label={tNL("Betaalmethoden")} className="shop-dier-pay">{f.payment_icons.map((p) => <li key={p}>{payLabel[p] || p}</li>)}</ul>}
        <div className="shop-dier-legal">
          <span>{f.copyright || `© ${new Date().getFullYear()} ${shop.name}`}</span>
          {ct.kvk && <span>{tNL("KvK")} {ct.kvk}</span>}
          {ct.vat && <span>{tNL("Btw")} {ct.vat}</span>}
          {legal.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          {(f.legal?.extra || []).map((l) => <Link key={l.id || l.label} link={l.link} root={root} go={go}>{l.label}</Link>)}
          {f.legal?.returns && returnCheckText(info) ? <span>{returnCheckText(info)}</span> : null}
          <button type="button" onClick={() => window.dispatchEvent(new Event('nimbi:cookie-settings'))}>{tNL("Cookie-instellingen")}</button>
          {f.social?.length > 0 && !socialCol && f.social.map((s) => <a key={s.network} href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a>)}
        </div>
        {settings && <div role="group" aria-label={tNL("Land, taal en valuta")} className="shop-dier-footer-settings">{settings}</div>}
      </div>
    </footer>
  );
}

/** Aantal producten per snelkeuze in deze categorie (null zolang onbekend of zonder categorie). */
function useQuickCounts(api, path, groups) {
  const [counts, setCounts] = useState(null);
  const key = JSON.stringify(groups.flatMap((a) => a.values.slice(0, 6).map((v) => [a.key, v.value])));
  useEffect(() => {
    const jobs = JSON.parse(key);
    if (!api || !path || !jobs.length) { setCounts(null); return undefined; }
    let alive = true;
    Promise.all(jobs.map(([k, v]) => api(`/products?categories=${encodeURIComponent(path)}&attr_key=${encodeURIComponent(k)}&attr_value=${encodeURIComponent(v)}&limit=1`)
      .then((r) => [`${k}=${v}`, typeof r?.total === 'number' ? r.total : null]).catch(() => [`${k}=${v}`, null])))
      .then((list) => { if (alive) setCounts(new Map(list)); });
    return () => { alive = false; };
  }, [api, path, key]);
  return counts;
}

/**
 * Categoriekop in de stijl Dier: kruimelpad, titel met aantal, de soorten eronder en bovenaan grote keuzeknoppen voor
 * leeftijd en rasgrootte (de kenmerken van de winkel die als filter aan staan), met het aantal per keuze. Met een
 * dierprofiel dat bij deze categorie hoort komt er "Voor Max" bij: dat zet de leeftijd van het dier.
 * attrs: /attributes van de winkel ([{ key, label, values: [{ value, products }] }]); attr: 'sleutel=waarde' of ''.
 */
export function DierCategoryHead({ tree, path, title, total, attrs = [], attr = '', setAttr, go, root = '', api = null }) {
  const trail = trailOf(tree, path);
  const node = trail ? trail[trail.length - 1] : null;
  const kids = node ? (node.children || []) : (tree || []).filter((n) => n.name !== 'Overig');
  const groups = (attrs || []).filter((a) => /levensfase|leeftijd|rasgrootte|formaat/i.test(`${a.key} ${a.label}`)).slice(0, 2);
  const counts = useQuickCounts(api, path, groups);
  const [pet] = useDierProfiel(root);
  // Alleen keuzes die in deze categorie voorkomen (de kenmerken van /attributes gelden voor de hele winkel).
  const quick = groups.map((a) => ({ ...a, values: a.values.slice(0, 6).filter((v) => kies(!counts, !counts || attr === `${a.key}=${v.value}`) || (nieuw() ? !(counts.get(`${a.key}=${v.value}`) < 2) : counts.get(`${a.key}=${v.value}`) !== 0)) })) // één product is geen keuze
    .filter((a) => a.values.length > 1 || (a.values.length === 1 && attr === `${a.key}=${a.values[0].value}`));
  // Voor Max: de leeftijdswaarde met de meeste producten die bij het dier past, als het dier bij deze categorie hoort.
  const rootName = String((trail && trail[0]?.name) || path || '').split('>')[0].trim().toLowerCase();
  const petHere = pet && pet.fase && soortOf(pet.soort)?.cat.toLowerCase() === rootName;
  const faseGroup = quick.find((a) => /levensfase|leeftijd/i.test(`${a.key} ${a.label}`));
  const petValue = petHere && faseGroup ? faseGroup.values.filter((v) => String(v.value).toLowerCase().includes(pet.fase))
    .sort((x, y) => (counts?.get(`${faseGroup.key}=${y.value}`) || 0) - (counts?.get(`${faseGroup.key}=${x.value}`) || 0))[0] : null;
  const petAttr = petValue ? `${faseGroup.key}=${petValue.value}` : null;
  // Tegen verspringen: bij een dier met leeftijdskeuze (hond, kat) houdt een onzichtbare kopie van de keuzeknoppen de
  // ruimte vast tot de kenmerken en de aantallen binnen zijn; daarna komen de echte knoppen op dezelfde plek.
  const animal = soortOf(rootName);
  const waiting = !!animal?.fases && !!path && (!(attrs || []).length || (groups.length > 0 && !!api && !counts));
  const petExpected = !!(pet && pet.fase && animal && pet.soort === animal.id);
  return (
    <div className="shop-dier-cathead">
      <nav aria-label={tNL("Kruimelpad")} className="shop-dier-crumbs">
        <a href={root || '/'} onClick={nav(go, '/')}>{tNL("Home")}</a>
        {(trail || []).slice(0, -1).map((n) => <React.Fragment key={n.path}><span aria-hidden="true">/</span><a href={`${root}/categorie/${nodeSlug(n)}`} onClick={nav(go, `/categorie/${nodeSlug(n)}`)}>{tShop(n.name)}</a></React.Fragment>)}
      </nav>
      <div className="shop-dier-cathead-title">
        <h1>{node ? tShop(node.name) : title}</h1>
        {total != null && <span>{nieuw() ? aantalProducten(total) : tNLt`${total} producten`}</span>}
      </div>
      {waiting && (
        <div className="shop-dier-choices" aria-hidden="true" style={{ visibility: 'hidden' }}>
          {petExpected && <span className="shop-dier-forpet"><b>&nbsp;</b><span>&nbsp;</span></span>}
          {[0, 1].map((k) => (
            <div key={k} className="shop-dier-choice">
              <span className="shop-dier-choice-label">&nbsp;</span>
              <div><span className="shop-dier-wait-btn"><b>&nbsp;</b><span>&nbsp;</span></span></div>
            </div>
          ))}
        </div>
      )}
      {!waiting && (quick.length > 0 || petAttr) && (
        <div className="shop-dier-choices">
          {petAttr && (
            <button type="button" className="shop-dier-forpet" aria-pressed={attr === petAttr} onClick={() => setAttr(attr === petAttr ? '' : petAttr)}>
              <b>{tNLt`Voor ${petName(pet)}`}</b><span>{tShop(petValue.value)}</span>
            </button>
          )}
          {quick.map((a) => (
            <div key={a.key} className="shop-dier-choice" role="group" aria-label={a.label}>
              <span className="shop-dier-choice-label">{a.label}</span>
              <div>
                {a.values.slice(0, 6).map((v) => {
                  const val = `${a.key}=${v.value}`;
                  const on = attr === val;
                  const n = counts?.get(val);
                  return (
                    <button key={v.value} type="button" aria-pressed={on} onClick={() => setAttr(on ? '' : val)}>
                      <b>{tShop(v.value)}</b>{typeof n === 'number' && <span>{nieuw() ? aantalProducten(n) : tNLt`${n} producten`}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
      {kids.length > 0 && (
        <ul className="shop-dier-subcats" aria-label={tNL("Categorieën")}>
          {kids.map((k) => <li key={k.path}><a href={`${root}/categorie/${nodeSlug(k)}`} onClick={nav(go, `/categorie/${nodeSlug(k)}`)}>{tShop(k.name)}</a></li>)}
        </ul>
      )}
    </div>
  );
}
