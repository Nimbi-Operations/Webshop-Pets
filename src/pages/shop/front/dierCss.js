// Opmaak van de stijl Dier (dierbenodigdheden): smalle kop met tabbalk onderin op de telefoon, dierprofiel en
// vaste levering op de home, ronde kaarten, categoriekop met grote keuzeknoppen, productpagina met voedingsadvies,
// en de footer. Alleen klassen met shop-dier-, kleuren uit de themavariabelen
// (--shop-*), zodat de winkelier kleuren en letters zelf kan aanpassen. Alleen geladen als het thema iets van
// de stijl Dier gebruikt (themeKit.themeCss, usesDier).

import { vormWaarden } from './vormCss';

export function dierCss(s, nieuw = false) {
  const head = 'font-family:var(--shop-font-heading);font-weight:600;letter-spacing:-.015em;font-optical-sizing:auto';
  const soft = 'color-mix(in srgb,var(--shop-primary) 7%,var(--shop-bg))';
  return ''
    // ── Algemeen ──
    + (nieuw ? `${s}{--pro-r:var(--shop-radius,0px)}`
      + `${s} .shop-dier-wrap{max-width:var(--shop-max);margin:0 auto;padding:0 16px;box-sizing:border-box}` : `${s} .shop-dier-wrap{max-width:var(--shop-max);margin:0 auto;padding:0 16px;box-sizing:content-box}`)
    + `${s} .shop-dier-h2{${head};font-size:clamp(26px,2.6vw,36px);line-height:1.1;margin:0 0 24px}`
    + `${s} .shop-dier-btn{display:inline-flex;align-items:center;gap:10px;background:var(--shop-primary);color:var(--shop-button-text);border:1px solid var(--shop-primary);`
    + 'padding:14px 26px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none;cursor:pointer;transition:background .2s ease}'
    + `${s} .shop-dier-btn:hover{background:color-mix(in srgb,var(--shop-primary) 86%,#000)}`
    + `${s} .shop-dier-btn--line{background:transparent;color:var(--shop-text);border-color:var(--shop-text)}`
    + `${s} .shop-dier-btn--line:hover{background:var(--shop-text);color:var(--shop-bg)}`
    + `${s} .shop-dier-tag{display:inline-block;font-size:12px;font-weight:600;line-height:1;padding:6px 10px;border-radius:999px;background:var(--shop-bg);color:var(--shop-text)}`
    + `${s} .shop-dier-tag--sale{background:var(--shop-sale);color:#fff}`
    + `${s} .shop-dier-crumbs{display:flex;flex-wrap:wrap;gap:0 8px;font-size:14px;color:var(--shop-muted);margin:0 0 6px}`
    + `${s} .shop-dier-crumbs{align-items:center}${s} .shop-dier-crumbs a{display:inline-flex;align-items:center;min-height:44px;color:var(--shop-muted);text-decoration:none}${s} .shop-dier-crumbs a:hover{color:var(--shop-text);text-decoration:underline}`

    // ── Kop: één smalle regel; telefoon: dieren als veegrij en een tabbalk onderin ──
    + `${s} .shop-dier-header{position:relative;background:var(--shop-bg);border-bottom:1px solid var(--shop-border);z-index:30}`
    + `${s} .shop-dier-header[data-sticky="1"]{position:sticky;top:0}`
    + (nieuw ? `${s} .shop-dier-bar{max-width:var(--shop-max);margin:0 auto;padding:8px 16px;box-sizing:border-box;display:flex;align-items:center;gap:18px;min-height:56px}` : `${s} .shop-dier-bar{max-width:var(--shop-max);margin:0 auto;padding:8px 16px;box-sizing:content-box;display:flex;align-items:center;gap:18px;min-height:56px}`)
    + `${s} .shop-dier-brand{flex:none}${s} .shop-dier-brand a{color:var(--shop-text)}${s} .shop-dier-brand a span{${head};font-size:23px!important;font-weight:650!important}`
    + `${s} .shop-dier-brand img{max-height:36px;width:auto}`
    + `${s} .shop-dier-nav{flex:none}${s} .shop-dier-nav>ul{list-style:none;margin:0;padding:0;display:flex;gap:2px}`
    + `${s} .shop-dier-nav>ul>li>button,${s} .shop-dier-nav>ul>li>a{display:inline-flex;align-items:center;gap:5px;min-height:44px;padding:0 12px;background:none;border:0;border-radius:999px;`
    + 'font:inherit;font-size:15px;font-weight:600;color:var(--shop-text);text-decoration:none;cursor:pointer;white-space:nowrap}'
    + `${s} .shop-dier-nav>ul>li>button[aria-expanded="true"],${s} .shop-dier-nav>ul>li>a:hover,${s} .shop-dier-nav>ul>li>button:hover{background:var(--shop-surface)}`
    + `${s} .shop-dier-nav>ul>li.is-highlight>a{color:var(--shop-sale)}`
    + `${s} .shop-dier-header .shop-mega{box-shadow:0 18px 30px -24px rgba(20,30,25,.35)!important;border-top:1px solid var(--shop-border)!important;border-bottom:0!important;padding:28px 0 32px!important}`
    + `${s} .shop-dier-search{flex:1 1 260px;min-width:220px}${s} .shop-dier-search form{max-width:420px;margin-left:auto;display:flex}`
    + `${s} .shop-dier-search input{width:100%;box-sizing:border-box;border-radius:999px!important;background:var(--shop-surface)!important;border:1px solid transparent!important;`
    + 'min-height:44px;padding:10px 18px!important;font-size:16px!important;color:var(--shop-text)!important;outline:none}'
    + `${s} .shop-dier-search input:focus{border-color:var(--shop-text)!important;background-color:var(--shop-bg)!important}`
    + `${s} .shop-dier-search input{padding-left:46px!important;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2358625c' stroke-width='1.8' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='6.5'/%3E%3Cpath d='m16 16 4 4'/%3E%3C/svg%3E")!important;`
    + 'background-repeat:no-repeat!important;background-position:16px 50%!important;background-size:19px 19px!important}'
    + `${s} .shop-dier-search input::placeholder{color:var(--shop-muted);opacity:1}`
    + `${s} .shop-dier-petchip{flex:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;max-width:190px;padding:0 16px 0 12px;border-radius:999px;border:1.5px solid var(--shop-primary);`
    + `background:${soft};color:var(--shop-primary);font:inherit;font-size:14.5px;font-weight:600;cursor:pointer}`
    + `${s} .shop-dier-petchip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}${s} .shop-dier-petchip:hover{background:var(--shop-primary);color:var(--shop-button-text)}`
    + `${s} .shop-dier-icons{flex:none;display:flex;gap:4px;align-items:center}`
    + `${s} .shop-dier-icon{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:44px;min-height:44px;padding:0 8px;box-sizing:border-box;`
    + 'font-size:14px;color:var(--shop-text);text-decoration:none;white-space:nowrap;border-radius:999px}'
    + `${s} .shop-dier-icon:hover{background:var(--shop-surface)}`
    + `${s} .shop-dier-count{position:absolute;top:2px;right:0;min-width:18px;height:18px;padding:0 5px;box-sizing:border-box;border-radius:9px;background:var(--shop-accent);color:#fff;font-size:12px;line-height:18px;text-align:center}`
    + `${s} .shop-dier-menubtn{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;background:none;border:0;color:var(--shop-text);cursor:pointer;padding:0;margin-left:-10px}`
    + `${s} .shop-dier-drawer{border-top:1px solid var(--shop-border);padding:6px 16px 18px;max-height:70vh;overflow-y:auto}`
    + `${s} .shop-dier-drawer a,${s} .shop-dier-drawer button{min-height:44px}`
    + `${s} .shop-dier-drawer-links{display:flex;gap:20px;padding:4px 0;margin-bottom:4px;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-dier-drawer-links a{display:inline-flex;gap:8px;align-items:center;color:var(--shop-text);text-decoration:none;font-weight:600;font-size:15px}`
    + `@media (max-width:1499px){${s} .shop-dier-icon span{display:none}}`
    + `@media (max-width:1120px){${s} .shop-dier-bar{flex-wrap:wrap;row-gap:4px}${s} .shop-dier-search{order:5;flex-basis:100%}${s} .shop-dier-search form{max-width:none;margin:0 0 6px}`
    + `${s} .shop-dier-nav>ul>li>button,${s} .shop-dier-nav>ul>li>a{padding:0 9px}${s} .shop-dier-petchip{margin-left:auto}}`
    + `@media (max-width:800px){${s} .shop-dier-bar{flex-wrap:wrap;gap:4px 8px;padding:6px 16px;min-height:52px}${s} .shop-dier-brand{flex:1 1 0;min-width:0}`
    + `${s} .shop-dier-header[data-sticky="1"]{position:relative}`
    + `${s} .shop-dier-brand a span{font-size:21px!important}${s} .shop-dier-icons{display:none}`
    + `${s} .shop-dier-search{display:none}${s} .shop-dier-search.is-open{display:block}${s} .shop-dier-search form{margin:2px 0 8px}`
    + `${s} .shop-dier-brand{overflow:hidden}${s} .shop-dier-brand img{max-width:100%}`
    + `${s} .shop-dier-petchip{width:44px;height:44px;padding:0;justify-content:center;border-width:1.5px}`
    + `${s} .shop-dier-petchip span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}`
    + `${s} .shop-dier-chips ul{list-style:none;margin:0;padding:0 16px 8px;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}${s} .shop-dier-chips ul::-webkit-scrollbar{display:none}`
    + `${s} .shop-dier-chips a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;background:var(--shop-surface);color:var(--shop-text);font-size:15px;font-weight:600;text-decoration:none;white-space:nowrap}`
    + `${s} .shop-dier-chips .is-highlight a{color:var(--shop-sale)}`
    + `${s} .shop-dier-tabbar{position:fixed;left:0;right:0;bottom:0;z-index:45;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));background:var(--shop-bg);`
    + 'border-top:1px solid var(--shop-border);padding:2px 2px calc(2px + env(safe-area-inset-bottom));box-shadow:0 -8px 24px rgba(20,30,25,.06)}'
    + `${s} .shop-dier-tabbar>a,${s} .shop-dier-tabbar>button{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:58px;padding:4px 2px;`
    + 'background:none;border:0;font:inherit;font-size:12px;line-height:1.1;font-weight:600;text-align:center;color:var(--shop-muted);text-decoration:none;cursor:pointer}'
    + `${s} .shop-dier-tabbar [aria-current="page"],${s} .shop-dier-tabbar [aria-expanded="true"]{color:var(--shop-primary)}`
    + `${s} .shop-dier-tabbar [aria-current="page"]::before{content:"";position:absolute;top:0;left:30%;right:30%;height:3px;border-radius:0 0 3px 3px;background:var(--shop-primary)}`
    + `${s} .shop-dier-tabbar .shop-dier-count{top:4px;right:calc(50% - 22px)}`
    + `${s} .shop-dier-footer{padding-bottom:calc(62px + env(safe-area-inset-bottom))}}`
    + `@media (max-width:640px){${s} .shop-dier-hide-sm{display:none!important}${s} .shop-dier-wrap{padding:0 16px}}`

    // ── Venster Mijn dier ──
    + `${s} .shop-dier-sheet{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:24px}`
    + `${s} .shop-dier-sheet-bg{position:absolute;inset:0;border:0;padding:0;background:rgba(20,28,24,.45);cursor:default}`
    + `${s} .shop-dier-sheet-panel{position:relative;width:100%;max-width:620px;max-height:88vh;overflow:auto;box-sizing:border-box;background:var(--shop-bg);border-radius:28px;padding:20px 24px 26px;outline:none}`
    + `${s} .shop-dier-sheet-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px}`
    + `${s} .shop-dier-sheet-head h2{${head};font-size:26px;margin:0}`
    + `${s} .shop-dier-x{flex:none;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;border:0;background:transparent;color:var(--shop-text);font:inherit;font-size:24px;line-height:1;cursor:pointer}`
    + `${s} .shop-dier-x:hover{background:var(--shop-surface)}`
    + `${s} .shop-dier-sheet .shop-dier-finder{padding:0;background:none}${s} .shop-dier-sheet .shop-dier-passport{position:static;padding:0;background:none}`
    + `@media (max-width:800px){${s} .shop-dier-sheet{align-items:flex-end;padding:0}${s} .shop-dier-sheet-panel{max-width:none;border-radius:26px 26px 0 0;padding:16px 16px calc(22px + env(safe-area-inset-bottom))}}`

    // ── Opening ──
    + `${s} .shop-dier-hero{position:relative;display:flex;align-items:flex-end;min-height:clamp(460px,66vh,680px);margin:0 0 64px;background:var(--shop-surface);overflow:hidden}`
    + `${s} .shop-dier-hero[data-height="small"]{min-height:clamp(360px,46vh,460px)}${s} .shop-dier-hero[data-height="large"]{min-height:clamp(520px,80vh,820px)}`
    + `${s} .shop-dier-hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-dier-hero-panel{position:relative;box-sizing:border-box;background:var(--shop-bg);max-width:560px;padding:38px 44px 42px;`
    + 'margin-left:max(0px,calc((100% - var(--shop-max)) / 2));border-radius:0 22px 0 0}'
    + `${s} .shop-dier-hero.is-plain{min-height:0}${s} .shop-dier-hero.is-plain .shop-dier-hero-panel{max-width:760px;background:transparent}`
    + `${s} .shop-dier-hero-title{${head};font-size:clamp(36px,4.4vw,60px);line-height:1.02;letter-spacing:-.025em;margin:0 0 16px;color:var(--shop-text)}`
    + `${s} .shop-dier-hero-text{font-size:17px;line-height:1.55;color:var(--shop-muted);margin:0 0 26px;max-width:40ch}`
    + `@media (max-width:${nieuw ? 1000 : 700}px){${s} .shop-dier-hero{display:block;min-height:0!important;margin-bottom:44px;background:none}`
    + `${s} .shop-dier-hero-img{position:static;aspect-ratio:4 / 3;height:auto}`
    + `${s} .shop-dier-hero-panel{margin:0;max-width:none;border-radius:0;padding:24px 16px 4px}${s} .shop-dier-hero-title{font-size:clamp(30px,9vw,38px)}}`

    // ── Winkelen per dier ──
    + `${s} .shop-dier-animals{margin-bottom:72px}`
    + `${s} .shop-dier-animal-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n,5),minmax(0,1fr));gap:22px}`
    + `${s} .shop-dier-animal-main{display:block;color:var(--shop-text);text-decoration:none}`
    + `${s} .shop-dier-animal-media{display:block;aspect-ratio:4 / 5;border-radius:16px;overflow:hidden;background:var(--shop-surface)}`
    + `${s} .shop-dier-animal-media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .7s cubic-bezier(.2,.7,.2,1)}`
    + `${s} .shop-dier-animal-main:hover img{transform:scale(1.035)}`
    + `${s} .shop-dier-animal-name{display:block;${head};font-size:24px;line-height:1.15;margin:14px 0 8px}`
    + `${s} .shop-dier-animal-kids{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px}`
    + `${s} .shop-dier-animal-kids a{color:var(--shop-muted);text-decoration:none;font-size:15px}${s} .shop-dier-animal-kids a:hover{color:var(--shop-text);text-decoration:underline}`
    + `@media (max-width:1000px){${s} .shop-dier-animal-list{grid-template-columns:repeat(3,minmax(0,1fr))}}`
    + `@media (max-width:640px){${s} .shop-dier-animal-list{grid-template-columns:1fr;gap:0}`
    + `${s} .shop-dier-animal{display:grid;grid-template-columns:92px minmax(0,1fr);column-gap:16px;align-items:center;padding:12px 0;border-top:1px solid var(--shop-border)}`
    + `${s} .shop-dier-animal:last-child{border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-dier-animal-main{display:contents}${s} .shop-dier-animal-media{grid-row:1 / span 2;aspect-ratio:1 / 1;border-radius:12px}`
    + `${s} .shop-dier-animal-name{font-size:21px;margin:0 0 4px;align-self:end}`
    + `${s} .shop-dier-animal-kids{flex-direction:row;flex-wrap:wrap;gap:2px 14px;align-self:start}${s} .shop-dier-animal-kids a{font-size:14px}}`

    // ── Tekst met beeld, afspraken ──
    + `${s} .shop-dier-story{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:64px;align-items:center;margin-bottom:80px}`
    + `${s} .shop-dier-story.is-right .shop-dier-story-img{order:2}`
    + `${s} .shop-dier-story-img{width:100%;aspect-ratio:5 / 4;object-fit:cover;border-radius:20px;display:block}`
    + `${s} .shop-dier-story-text{max-width:48ch}${s} .shop-dier-story-text p{font-size:17px;line-height:1.65;color:var(--shop-muted)}`
    + `${s} .shop-dier-story-text .shop-dier-btn{margin-top:10px}`
    + `@media (max-width:800px){${s} .shop-dier-story{grid-template-columns:1fr;gap:22px;margin-bottom:56px}${s} .shop-dier-story.is-right .shop-dier-story-img{order:0}}`
    + `${s} .shop-dier-promises{background:var(--shop-surface);margin:0 0 64px}`
    + `${s} .shop-dier-promises ul{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px 36px;padding-top:24px;padding-bottom:24px;margin:0 auto}`
    + `${s} .shop-dier-promises b{display:block;font-size:15px;font-weight:600}${s} .shop-dier-promises span{display:block;font-size:14px;color:var(--shop-muted);margin-top:2px}`

    // ── Productkaarten: rond en zacht ──
    + `${s} .shop-dier-grid{display:grid;grid-template-columns:var(--shop-grid,repeat(auto-fill,minmax(220px,1fr)));gap:22px 18px}`
    + `${s} .shop-dier-card{display:flex;flex-direction:column;color:var(--shop-text);text-decoration:none;min-width:0;background:var(--shop-surface);border-radius:28px;padding:10px 10px 18px;transition:background .2s ease}`
    + `${s} .shop-dier-card:hover{background:color-mix(in srgb,var(--shop-surface) 82%,var(--shop-primary) 8%)}`
    + `${s} .shop-dier-card-media{position:relative;aspect-ratio:1 / 1;border-radius:22px;overflow:hidden;background:var(--shop-bg)}`
    + `${s} .shop-dier-card-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-dier-card-img2{opacity:0;transition:opacity .35s ease}`
    + `@media (hover:hover){${s} .shop-dier-card:hover .shop-dier-card-img2{opacity:1}${s} .shop-dier-card:hover .shop-dier-card-title{text-decoration:underline;text-underline-offset:3px}}`
    + `${s} .shop-dier-card-badges{position:absolute;top:10px;right:10px;display:flex;gap:6px}`
    + `${s} .shop-dier-fit{position:absolute;left:10px;bottom:10px;max-width:calc(100% - 20px);box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;`
    + 'background:var(--shop-primary);color:var(--shop-button-text);font-size:12.5px;font-weight:600;line-height:1;padding:7px 12px;border-radius:999px}'
    + `${s} .shop-dier-card-body{display:flex;flex-direction:column;gap:3px;padding:14px 8px 0}`
    + `${s} .shop-dier-card-kind{font-size:12.5px;color:var(--shop-muted)}`
    + `${s} .shop-dier-card-title{font-size:16px;font-weight:600;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}`
    + `${s} .shop-dier-card-brand{font-size:13.5px;color:var(--shop-muted)}`
    + `${s} .shop-dier-card-foot{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap;margin-top:10px}`
    + `${s} .shop-dier-card-price{font-size:19px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}${s} .shop-dier-card-price.is-sale{color:var(--shop-sale)}`
    + `${s} .shop-dier-from{font-size:13px;font-weight:500;color:var(--shop-muted)}`
    + `${s} .shop-dier-old{font-size:13px;font-weight:400;color:var(--shop-muted);margin-left:6px}`
    + `${s} .shop-dier-card-content{font-size:13px;color:var(--shop-muted);font-variant-numeric:tabular-nums}`
    + `${s} .shop-dier-card-stock{font-size:12.5px;color:var(--shop-sale);margin-top:2px}`
    + `${s} .shop-dier-card[data-stock="out"] .shop-dier-card-media{opacity:.6}`
    + `@media (max-width:640px){${s} .shop-dier-grid{gap:12px 10px}${s} .shop-dier-card{border-radius:22px;padding:7px 7px 14px}${s} .shop-dier-card-media{border-radius:17px}`
    + `${s} .shop-dier-card-body{padding:10px 5px 0}${s} .shop-dier-card-title{font-size:14.5px}${s} .shop-dier-card-price{font-size:17px}${s} .shop-dier-fit{left:7px;bottom:7px;font-size:12px;padding:6px 9px}}`

    // ── Categoriekop ──
    + `${s} .shop-dier-cathead{margin:0 0 30px}`
    + `${s} .shop-dier-cathead-title{display:flex;align-items:baseline;gap:6px 16px;flex-wrap:wrap;margin:4px 0 20px}`
    + `${s} .shop-dier-cathead-title h1{${head};font-size:clamp(32px,3.6vw,50px);line-height:1.05;letter-spacing:-.025em;margin:0}`
    + `${s} .shop-dier-cathead-title span{font-size:15px;color:var(--shop-muted)}`
    + `${s} .shop-dier-subcats{list-style:none;margin:0;padding:0;display:flex;gap:8px;flex-wrap:wrap}`
    + `${s} .shop-dier-subcats a{display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box;padding:10px 18px;border-radius:999px;background:var(--shop-surface);color:var(--shop-text);font-size:14.5px;font-weight:500;text-decoration:none;white-space:nowrap}`
    + `${s} .shop-dier-subcats a:hover{background:color-mix(in srgb,var(--shop-surface) 70%,var(--shop-text) 8%)}`
    + `${s} .shop-dier-choices{display:flex;flex-wrap:wrap;gap:16px 28px;align-items:flex-end;margin:0 0 20px}`
    + `${s} .shop-dier-choice-label{display:block;font-size:13.5px;color:var(--shop-muted);margin:0 0 8px}`
    + `${s} .shop-dier-choice>div{display:flex;gap:8px;flex-wrap:wrap}`
    + `${s} .shop-dier-choice button,${s} .shop-dier-wait-btn,${s} .shop-dier-forpet{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;min-height:64px;min-width:124px;padding:10px 20px;box-sizing:border-box;`
    + 'border-radius:22px;border:1.5px solid var(--shop-border);background:var(--shop-bg);color:var(--shop-text);font:inherit;text-align:left;cursor:pointer}'
    + `${s} .shop-dier-choice button b,${s} .shop-dier-forpet b{font-size:16px;font-weight:600}${s} .shop-dier-choice button span,${s} .shop-dier-forpet span{font-size:13px;color:var(--shop-muted)}`
    + `${s} .shop-dier-choice button:hover{border-color:var(--shop-text)}`
    + `${s} .shop-dier-forpet{border:2px solid var(--shop-primary);background:${soft}}`
    + `${s} .shop-dier-choice button[aria-pressed="true"],${s} .shop-dier-forpet[aria-pressed="true"]{background:var(--shop-primary);border-color:var(--shop-primary);color:var(--shop-button-text)}`
    + `${s} .shop-dier-choice button[aria-pressed="true"] span,${s} .shop-dier-forpet[aria-pressed="true"] span{color:color-mix(in srgb,var(--shop-button-text) 80%,transparent)}`
    + `${s} a[href$="/sortering"]{display:inline-flex;align-items:center;min-height:44px}`
    + `@media (max-width:640px){${s} .shop-dier-subcats{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px}${s} .shop-dier-subcats::-webkit-scrollbar{display:none}`
    + `${s} .shop-dier-subcats a{min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center}`
    + `${s} .shop-dier-choices{display:block}${s} .shop-dier-forpet{width:100%;margin-bottom:14px}${s} .shop-dier-choice{margin-bottom:14px}`
      + `${s} .shop-dier-choice>div{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:0 16px}${s} .shop-dier-choice>div::-webkit-scrollbar{display:none}`
      + `${s} .shop-dier-choice button{flex:none;min-width:116px}`
    + (nieuw ? `${s} .shop-dier-choices{margin:0 0 6px}${s} .shop-dier-choice{margin-bottom:12px}${s} .shop-dier-choice-label{margin:0 0 4px}${s} .shop-dier-choice button{min-height:44px;min-width:0;flex-direction:row;align-items:baseline;gap:6px;padding:10px 16px}${s} .shop-dier-choice button b{font-size:15px}}` : '}')

    // ── Productpagina ──
    + `${s} .shop-dier-pdp{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);gap:60px;align-items:start}`
    + `${s} .shop-dier-gallery-main{position:relative;aspect-ratio:1 / 1;border-radius:20px;overflow:hidden;background:var(--shop-surface)}`
    + `${s} .shop-dier-gallery-main img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-dier-gallery-main .shop-dier-tag{position:absolute;top:14px;left:14px}`
    + `${s} .shop-dier-thumbs{display:flex;gap:10px;margin-top:12px;overflow-x:auto}`
    + `${s} .shop-dier-thumbs button{flex:0 0 auto;width:76px;height:76px;padding:0;border:2px solid transparent;border-radius:12px;overflow:hidden;background:var(--shop-surface);cursor:pointer}`
    + `${s} .shop-dier-thumbs button[aria-current="true"]{border-color:var(--shop-text)}${s} .shop-dier-thumbs img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-dier-buy{display:flex;flex-direction:column;gap:18px;position:sticky;top:150px}`
    + `${s} .shop-dier-pdp-brand{font-size:14px;font-weight:600;color:var(--shop-primary);text-decoration:none;margin-bottom:-10px;align-self:flex-start;min-height:44px;display:inline-flex;align-items:center}`
    + `${s} .shop-dier-h1{${head};font-size:clamp(28px,2.8vw,40px);line-height:1.08;margin:0}`
    + `${s} .shop-dier-profile{display:flex;margin:0;border:1px solid var(--shop-border);border-radius:14px;overflow:hidden}`
    + `${s} .shop-dier-profile>div{flex:1 1 0;min-width:0;padding:10px 14px;border-left:1px solid var(--shop-border)}${s} .shop-dier-profile>div:first-child{border-left:0}`
    + `${s} .shop-dier-profile dt{font-size:12px;color:var(--shop-muted)}${s} .shop-dier-profile dd{margin:2px 0 0;font-size:15px;font-weight:600}`
    + `${s} .shop-dier-lead{font-size:16px;line-height:1.6;color:var(--shop-muted);margin:0}`
    + `${s} .shop-dier-lead a{color:var(--shop-text);text-decoration:underline;text-underline-offset:2px}`
    + `${s} .shop-dier-price{display:flex;align-items:baseline;gap:6px 14px;flex-wrap:wrap}`
    + `${s} .shop-dier-price-now{font-size:30px;font-weight:700;font-variant-numeric:tabular-nums}${s} .shop-dier-price-now.is-sale{color:var(--shop-sale)}`
    + (nieuw ? `${s} .shop-dier-price-now small{margin-right:.2em;font-size:15px;font-weight:500;color:var(--shop-muted)}` : `${s} .shop-dier-price-now small{font-size:15px;font-weight:500;color:var(--shop-muted)}`)
    + `${s} .shop-dier-price .shop-dier-old{font-size:17px;margin:0}${s} .shop-dier-perkg{font-size:14px;color:var(--shop-muted)}`
    + `${s} .shop-dier-sizes{border:0;margin:0;padding:0;min-width:0}`
    + `${s} .shop-dier-sizes legend{font-size:14px;font-weight:600;margin-bottom:10px;padding:0}`
    + `${s} .shop-dier-sizes>div{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:10px}`
    + `${s} .shop-dier-sizes button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;border:1.5px solid var(--shop-border);border-radius:12px;background:var(--shop-bg);`
    + 'padding:11px 14px;font:inherit;color:var(--shop-text);cursor:pointer}'
    + `${s} .shop-dier-sizes button b{font-size:15px}${s} .shop-dier-sizes button span{font-size:14px;font-variant-numeric:tabular-nums}${s} .shop-dier-sizes button small{font-size:12.5px;color:var(--shop-muted);white-space:nowrap}`
    + `${s} .shop-dier-sizes button[aria-pressed="true"]{border-color:var(--shop-primary);box-shadow:inset 0 0 0 1px var(--shop-primary);background:${soft}}`
    + `${s} .shop-dier-sizes button:disabled{opacity:.45;cursor:not-allowed}`
    + `${s} .shop-dier-addrow{display:flex;gap:10px}`
    + `${s} .shop-dier-stickybuy{display:none}`
    // Telefoon: sorteren als één rij om door te vegen (het aantal staat al in de categoriekop), tikdoelen 44 px.
    + `@media (max-width:640px){${s} .shop-pro-sortbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:-16px;padding-inline:16px}`
    + `${s} .shop-pro-sortbar::-webkit-scrollbar{display:none}${s} .shop-pro-sortlabel,${s} .shop-pro-total{display:none}`
    + `${s} .shop-pro-sort{flex:none;height:44px;white-space:nowrap}}`
    + (nieuw ? `@media (max-width:900px){${s}:has(.shop-dier-stickybuy.is-on) .shop-hulpknop{bottom:104px}${s} .shop-dier-stickybuy.is-on{display:flex;align-items:center;gap:14px;position:fixed;left:0;right:0;bottom:0;z-index:40;` : `@media (max-width:900px){${s} .shop-dier-stickybuy.is-on{display:flex;align-items:center;gap:14px;position:fixed;left:0;right:0;bottom:0;z-index:40;`)
    + 'padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:var(--shop-bg);border-top:1px solid var(--shop-border);box-shadow:0 -6px 18px rgba(0,0,0,.06)}'
    + `${s} .shop-dier-stickybuy>span,${s} .shop-dier-stickybuy>a{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}`
    + `${s} .shop-dier-stickybuy>a{min-height:44px;justify-content:center;font-weight:600;color:var(--shop-primary)}`
    + (nieuw ? `${s} .shop-dier-stickybuy small{margin-right:.2em;font-size:13px;color:var(--shop-muted);font-weight:400}${s} .shop-dier-stickybuy b{font-size:19px;font-variant-numeric:tabular-nums}` : `${s} .shop-dier-stickybuy small{font-size:13px;color:var(--shop-muted);font-weight:400}${s} .shop-dier-stickybuy b{font-size:19px;font-variant-numeric:tabular-nums}`)
    + `${s} .shop-dier-stickybuy button{flex:none;height:50px;padding:0 24px;border:0;border-radius:999px;background:var(--shop-primary);color:var(--shop-button-text);font:inherit;font-size:16px;font-weight:600;cursor:pointer}`
    + `body:has(${s} .shop-dier-stickybuy.is-on){padding-bottom:calc(72px + env(safe-area-inset-bottom))}}`
    + (nieuw ? `@media (max-width:800px){${s}:has(.shop-dier-stickybuy.is-on) .shop-dier-tabbar{display:none}`
      + `body:has(${s} .shop-dier-stickybuy.is-on){padding-bottom:0}${s}:has(.shop-dier-stickybuy.is-on) .shop-dier-footer{padding-bottom:calc(76px + env(safe-area-inset-bottom))}}` : `@media (max-width:800px){${s} .shop-dier-stickybuy.is-on{bottom:calc(62px + env(safe-area-inset-bottom));padding-bottom:10px;box-shadow:none}`
      + `body:has(${s} .shop-dier-stickybuy.is-on){padding-bottom:0}${s}:has(.shop-dier-stickybuy.is-on) .shop-dier-footer{padding-bottom:calc(134px + env(safe-area-inset-bottom))}}`)
    + `${s} .shop-dier-addrow select{width:74px;height:54px;border:1px solid var(--shop-border);border-radius:999px;padding:0 14px;background:var(--shop-bg);color:var(--shop-text);font:inherit;font-size:16px}`
    + `${s} .shop-dier-add{flex:1;height:54px;border:0;border-radius:999px;background:var(--shop-primary);color:var(--shop-button-text);font:inherit;font-size:16px;font-weight:600;cursor:pointer}`
    + `${s} .shop-dier-add:hover{background:color-mix(in srgb,var(--shop-primary) 86%,#000)}`
    + `${s} .shop-dier-msg{font-size:14px;color:#166534}${s} .shop-dier-msg a{color:var(--shop-text);font-weight:600}`
    + `${s} .shop-dier-repeat{border:1px solid var(--shop-border);border-radius:14px;padding:14px 18px 12px}`
    + `${s} .shop-dier-repeat-head{display:flex;gap:8px;align-items:center;font-size:15px}${s} .shop-dier-repeat-head svg{color:var(--shop-primary)}`
    + `${s} .shop-dier-repeat ul{list-style:none;margin:8px 0 6px;padding:0}`
    + `${s} .shop-dier-repeat li a{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid var(--shop-border);color:var(--shop-text);text-decoration:none;font-size:15px}`
    + `${s} .shop-dier-repeat li a:hover{color:var(--shop-primary)}${s} .shop-dier-repeat-price{font-variant-numeric:tabular-nums;white-space:nowrap}`
    + `${s} .shop-dier-repeat-price small{color:#166534;font-size:12.5px;margin-left:8px}`
    + `${s} .shop-dier-repeat p{margin:0;font-size:13px;color:var(--shop-muted)}`
    + `${s} .shop-dier-facts{list-style:none;margin:0;padding:0;display:grid;gap:9px}`
    + `${s} .shop-dier-facts li{display:flex;gap:10px;align-items:center;font-size:14.5px}${s} .shop-dier-facts svg{color:var(--shop-primary);flex:0 0 auto}`
    + `${s} .shop-dier-secondary{display:flex;gap:8px 22px;flex-wrap:wrap}`
    + `${s} .shop-dier-link-btn{display:inline-flex;align-items:center;gap:6px;background:none;border:0;padding:0;font:inherit;font-size:14.5px;font-weight:600;color:var(--shop-text);`
    + 'text-decoration:underline;text-underline-offset:3px;cursor:pointer;border-radius:0!important;width:auto!important;height:auto!important}'
    + `${s} .shop-dier-merchant{font-size:13.5px;color:var(--shop-muted)}`
    + `@media (max-width:900px){${s} .shop-dier-pdp{grid-template-columns:1fr;gap:22px}${s} .shop-dier-buy{position:static}${s} .shop-dier-gallery-main{border-radius:16px;aspect-ratio:5 / 4}}`
    + `@media (max-width:640px){${s} .shop-dier-gallery-main{margin:0 -16px;border-radius:0}${s} .shop-dier-thumbs button{width:60px;height:60px}`
    + `${s} .shop-dier-profile{flex-direction:column}${s} .shop-dier-profile>div{border-left:0;border-top:1px solid var(--shop-border);display:flex;justify-content:space-between;gap:12px}`
    + `${s} .shop-dier-profile>div:first-child{border-top:0}${s} .shop-dier-profile dd{margin:0}${s} .shop-dier-price-now{font-size:26px}}`

    // ── Voedingsadvies en productinformatie ──
    + `${s} .shop-dier-band{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:48px;align-items:start;margin:72px 0 0;padding:44px;border-radius:22px;background:var(--shop-surface)}`
    + `${s} .shop-dier-band h2{${head};font-size:clamp(26px,2.4vw,34px);margin:0 0 12px}${s} .shop-dier-band-text p{font-size:16px;line-height:1.6;color:var(--shop-muted);margin:0;max-width:42ch}`
    + `${s} .shop-dier-feed{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px 32px;align-items:start}`
    + `${s} .shop-dier-feed-input{display:flex;flex-direction:column;gap:8px;font-size:14px;font-weight:600}`
    + `${s} .shop-dier-feed-field{display:inline-flex;align-items:center;gap:6px;border:1.5px solid var(--shop-border);border-radius:14px;background:var(--shop-bg);padding:0 16px;width:max-content;font-size:18px;font-weight:600}`
    + `${s} .shop-dier-feed-field:focus-within{border-color:var(--shop-primary)}`
    + `${s} .shop-dier-feed-field input{border:0;background:transparent;outline:none;width:3.4ch;font:inherit;font-size:28px;font-weight:700;padding:10px 0;color:var(--shop-text);font-variant-numeric:tabular-nums}`
    + `${s} .shop-dier-feed-out{grid-column:1;margin:0;font-size:15px;line-height:1.5}${s} .shop-dier-feed-out b{display:block;font-size:20px;margin-bottom:4px}${s} .shop-dier-feed-out span{color:var(--shop-muted)}`
    + `${s} .shop-dier-feed-table{grid-column:2;grid-row:1 / span 2;width:100%;border-collapse:collapse;font-size:14.5px;font-variant-numeric:tabular-nums;background:var(--shop-bg);border-radius:14px;overflow:hidden}`
    + `${s} .shop-dier-feed-table th{text-align:left;font-size:12.5px;font-weight:500;color:var(--shop-muted);padding:10px 16px;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-dier-feed-table td{padding:9px 16px;border-bottom:1px solid var(--shop-border)}${s} .shop-dier-feed-table tr:last-child td{border-bottom:0}`
    + `${s} .shop-dier-info{margin:72px 0 48px}${s} .shop-dier-info>h2{${head};font-size:clamp(26px,2.4vw,34px);margin:0 0 22px}`
    + `${s} .shop-dier-info-cols{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:56px;align-items:start}`
    + `${s} .shop-dier-desc{font-size:16px;line-height:1.75;white-space:pre-line;max-width:68ch}`
    + `${s} .shop-dier-specs{margin:20px 0 0}${s} .shop-dier-specs>div{display:grid;grid-template-columns:minmax(110px,40%) minmax(0,1fr);gap:12px;padding:10px 0;border-top:1px solid var(--shop-border)}`
    + `${s} .shop-dier-specs dt{font-size:14px;color:var(--shop-muted)}${s} .shop-dier-specs dd{margin:0;font-size:14.5px}`
    + `${s} .shop-dier-composition{background:var(--shop-surface);border-radius:18px;padding:26px 28px}`
    + `${s} .shop-dier-composition h3{font-size:16px;font-weight:600;margin:0 0 8px}${s} .shop-dier-composition p{font-size:14.5px;line-height:1.65;margin:0 0 22px}`
    + `${s} .shop-dier-composition .shop-dier-specs{margin:0}`
    + `@media (max-width:900px){${s} .shop-dier-band{grid-template-columns:1fr;gap:24px;padding:28px 20px;border-radius:18px;margin-top:48px}${s} .shop-dier-info-cols{grid-template-columns:1fr;gap:28px}}`
    + `@media (max-width:560px){${s} .shop-dier-feed{grid-template-columns:1fr}${s} .shop-dier-feed-table{grid-column:1;grid-row:auto}${s} .shop-dier-band{margin-left:-16px;margin-right:-16px;border-radius:0}}`

    // ── Reviews, vragen en productrijen (gedeelde onderdelen, inline opgemaakt) in de stijl Dier ──
    + `${s} .shop-dier-more{border-top:1px solid var(--shop-border);padding-top:36px;margin-top:8px}`
    + (nieuw ? '' : `${s} .shop-dier-more h2,${s} .shop-dier-more h3{${head}}`
      + `${s} .shop-dier-more button{border-radius:999px!important;border:1.5px solid var(--shop-border)!important;background:transparent!important;padding:9px 18px!important;font:inherit!important;font-size:14px!important;font-weight:600!important;color:var(--shop-text)!important;cursor:pointer}`
      + `${s} .shop-dier-more button:hover{border-color:var(--shop-text)!important}`
      + `${s} .shop-wcard{flex:0 0 210px!important}`
      + `${s} .shop-wcard-media{border-radius:14px;background:var(--shop-surface)!important}`
      + `${s} .shop-wcard-media img{padding:0!important;object-fit:cover!important;mix-blend-mode:normal!important}`
      + `${s} .shop-wcard-media+div{display:none!important}`
      + `@media (max-width:640px){${s} .shop-wcard{flex-basis:160px!important}}`)
    + `${s} .shop-pro-faq-title{font-size:clamp(28px,3vw,42px)!important}`
    + `${s} .shop-pro-more,${s} .shop-pro-faq-tag,${s} .shop-pro-pill{font-size:12px!important;letter-spacing:.06em!important}${s} .shop-pro-more{min-height:44px}`

    // ── Home: wie is je huisdier, het dierpaspoort, vaste levering en bijna op ──
    + `${s} .shop-dier-pet{margin-top:36px;margin-bottom:72px}`
    + `${s} .shop-dier-pet.is-ask{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:56px;align-items:center}`
    + `${s} .shop-dier-pet-title{${head};font-size:clamp(36px,4.6vw,64px);line-height:1.02;letter-spacing:-.03em;margin:0 0 16px}`
    + `${s} .shop-dier-pet-intro p{font-size:18px;line-height:1.55;color:var(--shop-muted);margin:0;max-width:34ch}`
    + `${s} .shop-dier-finder{background:var(--shop-surface);border-radius:32px;padding:26px 28px 24px}`
    + `${s} .shop-dier-steps{list-style:none;display:flex;gap:6px;margin:0 0 20px;padding:0}`
    + `${s} .shop-dier-steps li{flex:1 1 0;min-width:0;padding-top:9px;border-top:3px solid var(--shop-border);font-size:12.5px;color:var(--shop-muted)}`
    + `${s} .shop-dier-steps li[data-done="1"]{border-top-color:color-mix(in srgb,var(--shop-primary) 45%,var(--shop-border))}`
    + `${s} .shop-dier-steps li[aria-current="step"]{border-top-color:var(--shop-primary);color:var(--shop-text);font-weight:600}`
    + `${s} .shop-dier-finder-step{border:0;margin:0;padding:0;min-width:0}`
    + `${s} .shop-dier-finder-step legend{${head};font-size:clamp(24px,2.2vw,30px);line-height:1.15;margin:0 0 16px;padding:0}`
    + `${s} .shop-dier-soorten{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}`
    + `${s} .shop-dier-soorten button{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 6px 14px;border-radius:24px;border:2px solid transparent;background:var(--shop-bg);`
    + 'font:inherit;font-size:15px;font-weight:600;color:var(--shop-text);cursor:pointer;min-width:0}'
    + `${s} .shop-dier-soorten button:hover{border-color:var(--shop-border)}${s} .shop-dier-soorten button[aria-pressed="true"]{border-color:var(--shop-primary)}`
    + `${s} .shop-dier-soort-img{display:block;width:min(92px,100%);aspect-ratio:1 / 1;border-radius:50%;overflow:hidden;background:${soft}}`
    + (nieuw ? `${s} .shop-dier-soort-img:empty{display:none}${s} .shop-dier-soorten button:has(.shop-dier-soort-img:empty){justify-content:center;min-height:72px}${s} .shop-dier-soort-img img{width:100%;height:100%;object-fit:cover;display:block}` : `${s} .shop-dier-soort-img img{width:100%;height:100%;object-fit:cover;display:block}`)
    + `${s} .shop-dier-fases{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}`
    + `${s} .shop-dier-fases button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-height:76px;padding:14px 18px;box-sizing:border-box;border-radius:22px;border:2px solid transparent;`
    + 'background:var(--shop-bg);font:inherit;color:var(--shop-text);text-align:left;cursor:pointer}'
    + `${s} .shop-dier-fases button b{font-size:18px;font-weight:600}${s} .shop-dier-fases button span{font-size:14px;color:var(--shop-muted)}`
    + `${s} .shop-dier-fases button:hover{border-color:var(--shop-border)}${s} .shop-dier-fases button[aria-pressed="true"]{border-color:var(--shop-primary)}`
    + `${s} .shop-dier-kg-out{display:block;${head};font-size:56px;line-height:1;font-variant-numeric:tabular-nums;margin:0 0 12px}${s} .shop-dier-kg-out small{font-size:22px;color:var(--shop-muted)}`
    + `${s} .shop-dier-kg-row{display:flex;align-items:center;gap:12px}`
    + `${s} .shop-dier-kg-row button{flex:none;width:48px;height:48px;border-radius:50%;border:1.5px solid var(--shop-border);background:var(--shop-bg);font:inherit;font-size:22px;font-weight:600;color:var(--shop-text);cursor:pointer}`
    + `${s} .shop-dier-kg-row input{flex:1;min-width:0;height:44px;accent-color:var(--shop-primary)}`
    + `${s} .shop-dier-kg p{margin:10px 0 0;color:var(--shop-muted);font-size:15px}`
    + `${s} .shop-dier-naam{display:flex;flex-direction:column;gap:8px;font-size:14px;color:var(--shop-muted)}`
    + `${s} .shop-dier-naam input{font:inherit;font-size:18px;color:var(--shop-text);padding:13px 18px;border-radius:16px;border:1.5px solid var(--shop-border);background:var(--shop-bg);outline:none;max-width:340px}`
    + `${s} .shop-dier-naam input:focus{border-color:var(--shop-primary)}`
    + `${s} .shop-dier-finder-nav{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:22px;min-height:44px}`
    + `${s} .shop-dier-finder-nav .shop-dier-btn{min-height:48px;padding:0 24px}`
    + `${s} .shop-dier-pet.is-known{display:grid;grid-template-columns:330px minmax(0,1fr);gap:40px;align-items:start}`
    + `${s} .shop-dier-passport{background:var(--shop-surface);border-radius:32px;padding:24px;display:flex;flex-direction:column;align-items:flex-start;gap:18px;position:sticky;top:90px}`
    + `${s} .shop-dier-passport-head{display:flex;align-items:center;gap:16px}`
    + `${s} .shop-dier-passport-img{flex:none;width:88px;height:88px;border-radius:50%;overflow:hidden;background:${soft}}${s} .shop-dier-passport-img img{width:100%;height:100%;object-fit:cover;display:block}`
    + `${s} .shop-dier-passport-title{${head};font-size:32px;line-height:1.05;letter-spacing:-.02em;margin:0 0 8px}`
    + `${s} .shop-dier-passport-facts{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}`
    + `${s} .shop-dier-passport-facts li{background:var(--shop-bg);border-radius:999px;padding:5px 11px;font-size:13.5px}`
    + `${s} .shop-dier-passport-food{margin:0;display:flex;flex-direction:column;gap:4px;font-size:14.5px;line-height:1.5;color:var(--shop-muted)}${s} .shop-dier-passport-food b{font-size:19px;color:var(--shop-text)}`
    + `${s} .shop-dier-row-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px 20px;flex-wrap:wrap;margin-bottom:16px}${s} .shop-dier-row-head .shop-dier-h2{margin:0}`
    + `${s} .shop-dier-row-head a,${s} .shop-dier-link{display:inline-flex;align-items:center;min-height:44px;font-weight:600;font-size:15px;color:var(--shop-text);text-underline-offset:3px}`
    + `${s} .shop-dier-pet-main .shop-dier-grid{grid-template-columns:repeat(auto-fill,minmax(210px,1fr))}`
    + `${s} .shop-dier-grid-wait{min-height:380px;border-radius:28px;background:var(--shop-surface)}`
    + `${s} .shop-dier-refill{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:40px;align-items:start;margin-bottom:80px}`
    + (nieuw ? `${s} .shop-dier-refill:not(:has(.shop-dier-refill-stock)){grid-template-columns:minmax(0,1fr)}@media (min-width:861px){${s} .shop-dier-refill:not(:has(.shop-dier-refill-stock)) .shop-dier-plans{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 56px}}` : '')
    + `${s} .shop-dier-refill-text{font-size:16px;line-height:1.55;color:var(--shop-muted);margin:-12px 0 12px;max-width:52ch}`
    + `${s} .shop-dier-refill-wait{min-height:260px}`
    + `${s} .shop-dier-plans{list-style:none;margin:0 0 8px;padding:0}`
    + (nieuw ? `${s} .shop-dier-plans a{display:grid;grid-template-columns:76px minmax(0,1fr) auto;align-content:center;min-height:76px;gap:2px 18px;padding:16px 0;border-top:1px solid var(--shop-border);color:var(--shop-text);text-decoration:none}` : `${s} .shop-dier-plans a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 18px;padding:16px 0;border-top:1px solid var(--shop-border);color:var(--shop-text);text-decoration:none}`)
    + `${s} .shop-dier-plans li:last-child a{border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-dier-plans a:hover .shop-dier-plan-title{text-decoration:underline;text-underline-offset:3px}`
    + `${s} .shop-dier-plan-title{font-size:16px;font-weight:600}${s} .shop-dier-plan-every{font-size:14.5px;color:var(--shop-muted)}`
    + `${s} .shop-dier-plan-fit{font-size:13.5px;color:var(--shop-muted)}${s} .shop-dier-plan-fit.is-fit{color:#166534;font-weight:600}`
    + (nieuw ? `${s} .shop-dier-plan-foto{grid-column:1;grid-row:1 / span 3;align-self:center;width:76px;height:76px;border-radius:16px;overflow:hidden;background:var(--shop-surface)}${s} .shop-dier-plan-foto img{width:100%;height:100%;box-sizing:border-box;padding:6px;object-fit:contain;mix-blend-mode:multiply;display:block}${s} .shop-dier-plans a>:not(.shop-dier-plan-foto,.shop-dier-plan-price){grid-column:2}${s} .shop-dier-plan-price{grid-column:3;grid-row:1 / span 3;align-self:center;text-align:right;font-size:18px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}` : `${s} .shop-dier-plan-price{grid-column:2;grid-row:1 / span 3;align-self:center;text-align:right;font-size:18px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}`)
    + `${s} .shop-dier-plan-price small{display:block;font-size:12.5px;font-weight:600;color:#166534}`
    + `${s} .shop-dier-refill-stock{background:var(--shop-surface);border-radius:32px;padding:26px 26px 18px}${s} .shop-dier-refill-stock .shop-dier-h2{margin-bottom:12px}`
    + `${s} .shop-dier-muted{font-size:15px;line-height:1.6;color:var(--shop-muted);margin:0 0 8px}`
    + `${s} .shop-dier-stock{list-style:none;margin:0;padding:0}${s} .shop-dier-stock li{padding:14px 0;border-top:1px solid var(--shop-border)}${s} .shop-dier-stock li:first-child{border-top:0;padding-top:4px}`
    + `${s} .shop-dier-stock-top{display:flex;align-items:center;justify-content:space-between;gap:10px}`
    + `${s} .shop-dier-stock-top a{font-size:15.5px;font-weight:600;color:var(--shop-text);text-decoration:none;min-height:44px;display:inline-flex;align-items:center}`
    + `${s} .shop-dier-stock-meta{display:block;font-size:13.5px;color:var(--shop-muted);margin:0 0 10px}`
    + `${s} .shop-dier-meter{display:block;height:8px;border-radius:99px;background:var(--shop-border);overflow:hidden}${s} .shop-dier-meter span{display:block;height:100%;border-radius:99px;background:var(--shop-primary)}`
    + `${s} .shop-dier-stock li[data-low="1"] .shop-dier-meter span{background:var(--shop-accent)}`
    + `${s} .shop-dier-stock-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px;flex-wrap:wrap}${s} .shop-dier-stock-foot b{font-size:15px}`
    + `${s} .shop-dier-stock-foot .shop-dier-btn{min-height:46px;padding:0 20px}${s} .shop-dier-btn:disabled{opacity:.55;cursor:wait}`
    + `${s} .shop-dier-err{font-size:14px;color:var(--shop-sale);margin:8px 0 0}`
    + `${s} .shop-dier-repeat small{display:block;font-size:13px;color:var(--shop-muted);margin-top:2px}${s} .shop-dier-repeat small.is-fit{color:#166534;font-weight:600}`
    + `@media (max-width:1000px){${s} .shop-dier-pet.is-ask{grid-template-columns:1fr;gap:22px}${s} .shop-dier-pet.is-known{grid-template-columns:1fr;gap:28px}${s} .shop-dier-passport{position:static}`
    + `${s} .shop-dier-refill{grid-template-columns:1fr;gap:28px}}`
    + `@media (max-width:640px){${s} .shop-dier-pet{margin-top:18px;margin-bottom:48px}${s} .shop-dier-pet-title{font-size:clamp(32px,10vw,40px)}${s} .shop-dier-pet-intro p{font-size:16px}`
    + `${s} .shop-dier-finder{margin:0 -8px;padding:20px 16px 18px;border-radius:28px}${s} .shop-dier-soorten{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}`
    + `${s} .shop-dier-soorten button{padding:10px 4px 12px;font-size:14.5px}${s} .shop-dier-fases{grid-template-columns:1fr}${s} .shop-dier-fases button{min-height:64px}`
    + `${s} .shop-dier-steps li{font-size:12px}${s} .shop-dier-kg-out{font-size:48px}`
    + `${s} .shop-dier-pet-main .shop-dier-grid{grid-template-columns:repeat(2,minmax(0,1fr))}${s} .shop-dier-passport{padding:20px;border-radius:28px;margin:0 -8px}`
    + `${s} .shop-dier-passport-img{width:72px;height:72px}${s} .shop-dier-passport-title{font-size:28px}`
    + `${s} .shop-dier-refill-stock{margin:0 -8px;padding:20px 16px 12px;border-radius:28px}${s} .shop-dier-plan-price{font-size:16px}}`

    // ── Vragen als lijst met lijnen, nieuwsbrief als kaart in de hoofdkleur, "Alle producten" als brede balk ──
    + (nieuw ? `${s} .shop-pro-faq{padding-inline:16px}@media (min-width:861px){${s} .shop-pro-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.5fr)}}` : `@media (min-width:861px){${s} .shop-pro-faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.5fr)}}`)
    + `${s} .shop-pro-faq-intro .shop-pro-more{border-top:0;padding:0 20px;margin-top:22px;display:inline-flex;min-height:46px;border-radius:999px;border:1.5px solid var(--shop-text);color:var(--shop-text);`
    + 'letter-spacing:0!important;text-transform:none;font-size:15px!important;font-weight:600}'
    + `${s} .shop-pro-faq-intro .shop-pro-more:hover{background:var(--shop-text);color:var(--shop-bg)}`
    + (nieuw ? `${s} .shop-pro-faq-list{border-top:1px solid var(--shop-border)}`
      + `${s} .shop-pro-faq-item{border-bottom:1px solid var(--shop-border)}` : `${s} .shop-pro-faq-list{border-top:0;display:flex;flex-direction:column;gap:10px}`
      + `${s} .shop-pro-faq-item{border-bottom:0;background:var(--shop-surface);border-radius:24px;padding:0 22px}`)
    + `${s} .shop-pro-faq-q{align-items:center;padding:18px 0;min-height:64px;box-sizing:border-box}`
    + `${s} .shop-pro-faq-q span:first-child{font-family:var(--shop-font-body);font-size:17px;font-weight:600;letter-spacing:0;line-height:1.35}`
    + (nieuw ? `${s} .shop-pro-faq-tag{position:relative;width:36px;height:36px;border-radius:50%;background:var(--shop-surface);color:transparent!important;overflow:hidden;text-indent:100%;white-space:nowrap}` : `${s} .shop-pro-faq-tag{position:relative;width:36px;height:36px;border-radius:50%;background:var(--shop-bg);color:transparent!important;overflow:hidden;text-indent:100%;white-space:nowrap}`)
    + `${s} .shop-pro-faq-tag::before,${s} .shop-pro-faq-tag::after{content:"";position:absolute;left:11px;right:11px;top:17px;height:2px;border-radius:2px;background:var(--shop-text)}`
    + `${s} .shop-pro-faq-tag::after{transform:rotate(90deg);transition:transform .2s}`
    + `${s} .shop-pro-faq-q[aria-expanded="true"] .shop-pro-faq-tag{background:var(--shop-primary)}`
    + `${s} .shop-pro-faq-q[aria-expanded="true"] .shop-pro-faq-tag::before,${s} .shop-pro-faq-q[aria-expanded="true"] .shop-pro-faq-tag::after{background:var(--shop-button-text)}`
    + `${s} .shop-pro-faq-q[aria-expanded="true"] .shop-pro-faq-tag::after{transform:rotate(0deg)}`
    + `${s} .shop-pro-faq-a{padding:0 0 20px;font-size:15.5px;line-height:1.65}`
    + (nieuw ? `${s} .shop-pro-news{width:calc(min(var(--shop-max),100%) - 32px);margin:24px auto 0;box-sizing:border-box;border-radius:36px}${s} .shop-pro-news::before{content:none}` : `${s} .shop-pro-news{width:min(var(--shop-max),calc(100% - 32px));margin:24px auto 0;box-sizing:border-box;border-radius:36px}${s} .shop-pro-news::before{content:none}`)
    + `${s} .shop-pro-news-inner{max-width:none;padding:clamp(28px,5vw,60px) clamp(22px,5vw,64px)}`
    + `${s} .shop-pro-news-title{font-size:clamp(28px,3.2vw,42px)!important;line-height:1.1}`
    + `${s} .shop-pro-news input[type="email"]{height:52px;font-size:16px}${s} .shop-pro-news button[type="submit"]{height:52px}`
    + `${s} .shop-home-all{max-width:var(--shop-max);margin:0 auto 24px!important;padding:0 16px}`
    + `${s} .shop-home-all .shop-btn{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;box-sizing:border-box;min-height:72px;padding:0 14px 0 26px;border-radius:28px;`
    + 'background:var(--shop-surface);color:var(--shop-text);font-size:18px;font-weight:600;text-decoration:none;border:0}'
    + `${s} .shop-home-all .shop-btn::after{content:"";flex:none;width:44px;height:44px;border-radius:50%;background:var(--shop-primary) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14M13 6l6 6-6 6'/%3E%3C/svg%3E") no-repeat 50% 50%/20px 20px}`
    + `${s} .shop-home-all .shop-btn:hover{background:color-mix(in srgb,var(--shop-primary) 12%,var(--shop-surface))}`
    + (nieuw ? `@media (max-width:640px){${s} .shop-pro-faq{gap:24px}${s} .shop-pro-faq-q span:first-child{font-size:16px}` : `@media (max-width:640px){${s} .shop-pro-faq{gap:24px}${s} .shop-pro-faq-item{padding:0 18px;border-radius:22px}${s} .shop-pro-faq-q span:first-child{font-size:16px}`)
    + `${s} .shop-pro-news{width:calc(100% - 16px);border-radius:28px}${s} .shop-home-all{padding:0 8px}${s} .shop-home-all .shop-btn{min-height:64px;padding-left:22px;font-size:17px}}`

    // ── Rijen om door te vegen: altijd een eigen scrollvak, nooit breder dan de pagina ──
    // Geplaatst (position:relative), zodat absoluut geplaatste tekst in kaarten (zoals "Oude prijs" voor schermlezers)
    // binnen het scrollvak blijft en de pagina niet breder maakt.
    + `${s}{position:relative}`
    + `${s} .shop-carousel-track{position:relative;width:100%;min-width:0;max-width:100%;overflow:hidden;contain:inline-size}${s} .shop-carousel-track>div{position:relative;max-width:100%;min-width:0}`
    + `${s} .shop-dier-chips{position:relative;overflow:hidden;contain:inline-size}${s} .shop-dier-chips ul{position:relative;max-width:100%}`
    + `${s} .shop-dier-card,${s} .shop-dier-subcats,${s} .shop-dier-choice>div,${s} .shop-dier-thumbs,${s} .shop-pro-sortbar{position:relative}`

    // ── Tikdoelen, kleine tekst en ruimte tegen verspringen ──
    + `${s} .shop-link-arrow{display:inline-flex;align-items:center;min-height:44px}`
    + `${s} .shop-dier-link-btn{min-height:44px}${s} .shop-dier-brand a{display:inline-flex;align-items:center;min-height:44px}`
    + `${s} .shop-dier-footer .shop-donker-knop{min-width:44px;min-height:44px}${s} .shop-pro-sortlabel{font-size:12px!important}`
    + `${s} .shop-pro-news input[type="email"]{flex:1 1 auto;min-height:52px}`
    + `${s} .shop-dier-search input{height:44px!important;min-height:44px!important}${s} aside>button[aria-expanded]{min-height:44px}`
    + `${s} .shop-dier-crumbs a{min-width:44px;justify-content:center}`
    + `${s} main{min-height:100vh}`

    // ── Footer ──
    // Voettekst: licht, op de kleur van de vlakken, met een lijn in de hoofdkleur; de naam van de winkel groot over de volle breedte.
    + (nieuw ? `${s} .shop-dier-footer{background:var(--shop-surface);color:var(--shop-text);margin-top:80px;border-top:6px solid var(--shop-primary);font-size:14.5px}`
      + `${s} .shop-dier-footer a,${s} .shop-dier-footer button{color:inherit}${s} .shop-dier-footer :is(select,.shop-donker-knop){background:transparent!important;color:var(--shop-text)!important;border:1px solid color-mix(in srgb,var(--shop-text) 45%,var(--shop-surface))!important}`
      + `${s} .shop-dier-footer-main{max-width:var(--shop-max);margin:0 auto;padding:60px 16px 40px;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1.5fr) repeat(auto-fit,minmax(150px,1fr));gap:36px}`
      + `${s} .shop-dier-footer-name{${head};font-size:clamp(38px,5vw,72px);line-height:1;letter-spacing:-.03em;margin:0 0 18px}` : `${s} .shop-dier-footer{background:var(--shop-primary);color:color-mix(in srgb,var(--shop-button-text) 80%,transparent);margin-top:80px;font-size:14.5px}`
      + `${s} .shop-dier-footer{border-radius:40px 40px 0 0}${s} .shop-dier-footer-name{font-size:34px!important;letter-spacing:-.02em}`
      + `${s} .shop-dier-footer-cats ul{display:flex;flex-wrap:wrap;gap:8px}`
      + `${s} .shop-dier-footer .shop-dier-footer-cats li a{padding:0 16px;border-radius:999px;background:color-mix(in srgb,var(--shop-button-text) 10%,transparent);color:var(--shop-button-text);font-weight:600}`
      + `${s} .shop-dier-footer .shop-dier-footer-cats li a:hover{background:var(--shop-button-text);color:var(--shop-primary);text-decoration:none}`
      + `${s} .shop-dier-footer a,${s} .shop-dier-footer button{color:inherit}`
      + `${s} .shop-dier-footer-main{max-width:var(--shop-max);margin:0 auto;padding:60px 16px 40px;box-sizing:content-box;display:grid;grid-template-columns:minmax(0,1.5fr) repeat(auto-fit,minmax(150px,1fr));gap:36px}`
      + `${s} .shop-dier-footer-name{${head};font-size:28px;color:var(--shop-button-text);margin:0 0 12px}`)
    + `${s} .shop-dier-footer-about p{line-height:1.6;margin:0 0 16px;max-width:38ch}`
    + `${s} .shop-dier-footer address{font-style:normal;display:grid;gap:4px}${s} .shop-dier-footer address a{text-decoration:none}`
    + (nieuw ? `${s} .shop-dier-footer h2{font-size:14px;font-weight:600;margin:4px 0 14px;font-family:var(--shop-font-body);letter-spacing:0}` : `${s} .shop-dier-footer h2{font-size:14px;font-weight:600;color:var(--shop-button-text);margin:4px 0 14px;font-family:var(--shop-font-body);letter-spacing:0}`)
    + `${s} .shop-dier-footer ul{list-style:none;margin:0;padding:0}${s} .shop-dier-footer li{margin:0}`
    + `${s} .shop-dier-footer li a,${s} .shop-dier-footer address a,${s} .shop-dier-legal a,${s} .shop-dier-legal button{display:inline-flex;align-items:center;min-height:44px}`
    + `${s} .shop-dier-footer select{font-size:16px!important;min-height:44px}`
    + (nieuw ? `${s} .shop-dier-footer li a{text-decoration:none}${s} .shop-dier-footer a:hover{text-decoration:underline}`
      + `${s} .shop-dier-footer-bottom{max-width:var(--shop-max);margin:0 auto;padding:20px 16px 30px;box-sizing:border-box;border-top:1px solid color-mix(in srgb,var(--shop-text) 18%,var(--shop-surface));` : `${s} .shop-dier-footer li a{text-decoration:none}${s} .shop-dier-footer a:hover{color:var(--shop-button-text);text-decoration:underline}`
      + `${s} .shop-dier-footer-bottom{max-width:var(--shop-max);margin:0 auto;padding:20px 16px 30px;box-sizing:content-box;border-top:1px solid color-mix(in srgb,var(--shop-button-text) 16%,transparent);`)
    + 'display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center;font-size:13px}'
    + (nieuw ? `${s} .shop-dier-pay{display:flex;flex-wrap:wrap;gap:6px}${s} .shop-dier-pay li{margin:0;border:1px solid color-mix(in srgb,var(--shop-text) 30%,transparent);border-radius:6px;padding:3px 8px;font-size:12px}` : `${s} .shop-dier-pay{display:flex;flex-wrap:wrap;gap:6px}${s} .shop-dier-pay li{margin:0;border:1px solid color-mix(in srgb,var(--shop-button-text) 30%,transparent);border-radius:6px;padding:3px 8px;font-size:12px}`)
    + `${s} .shop-dier-legal{display:flex;flex-wrap:wrap;align-items:center;gap:0 16px}${s} .shop-dier-legal button{background:none;border:0;padding:0;font:inherit;cursor:pointer;text-decoration:underline}`
    + `${s} .shop-dier-footer-settings{margin-left:auto;display:flex;gap:8px;align-items:center}`
    + (nieuw ? `@media (max-width:700px){${s} .shop-dier-footer{margin-top:56px}}@media (max-width:800px){${s} .shop-retourbalk{bottom:calc(62px + env(safe-area-inset-bottom))!important}}` : `@media (max-width:700px){${s} .shop-dier-footer{border-radius:28px 28px 0 0;margin-top:56px}${s} .shop-dier-footer-about{order:-2}${s} .shop-dier-footer-cats{grid-column:1 / -1;order:-1}}`)
    + `@media (max-width:700px){${s} .shop-dier-footer-main{grid-template-columns:1fr 1fr;padding:44px 16px 28px;gap:28px 20px}${s} .shop-dier-footer-about{grid-column:1 / -1}`
    + `${s} .shop-dier-footer-bottom{padding:18px 16px 26px}${s} .shop-dier-footer-settings{margin-left:0}}`;
}

// Binnenpagina's en rijen in de stijl Dier (waarden voor front/vormCss.js): het overzicht is een dierenpas met een
// gekleurde kopstrook, de rest zijn lijsten met lijnen in plaats van losse kaarten.
export const dierVorm = (s) => vormWaarden(s, {
  'kop-letter': 0.52, kop: 'clamp(36px,4.8vw,66px)', 'kop-dik': 600, 'kop-spatie': '-.03em', 'kop-regel': 1, kop2: 'clamp(22px,2vw,28px)', 'kop2-dik': 600, 'kop2-spatie': '-.015em',
  'vlak-rand': '1.5px solid var(--shop-border)', 'vlak-hoek': '20px', bon: 'color-mix(in srgb,var(--shop-bg) 40%,#fff)', 'bon-rand': '1.5px solid var(--shop-primary)', 'bon-hoek': '20px',
  veld: 'color-mix(in srgb,var(--shop-bg) 40%,#fff)', 'veld-hoek': '12px', 'veld-hoog': '50px', 'knop-hoek': '999px', 'knop-hoog': '52px',
  'foto-hoek': '14px', 'foto-lucht': 0, 'foto-pas': 'cover', 'foto-meng': 'normal', 'merk-hoek': '6px',
})
  + `${s} .shop-bonkop{margin:calc(-1 * var(--v-bon-pad)) calc(-1 * var(--v-bon-pad)) 16px;padding:16px var(--v-bon-pad) 15px;background:var(--shop-primary);color:var(--shop-button-text);border-radius:17px 17px 0 0}`
  + `${s} .shop-stap>.shop-kop2::before{color:var(--shop-accent)}`;
