/* =========================================================
   RESURGE — Navigation & floating booking CTA
   Hero / Footerでは非表示。中間のセクションのみ固定表示。
========================================================= */
(() => {
  'use strict';

  const hero = document.getElementById('hero');
  const footer = document.getElementById('footer');
  const header = document.getElementById('site-header');
  const nav = document.getElementById('site-nav');
  const menuButton = document.querySelector('.site-header__menu');
  const mobileCta = document.querySelector('.mobile-cta');

  if (!hero || !footer || !header || !nav || !menuButton || !mobileCta) return;

  // CSSと同じブレークポイントに揃える。
  const compactNav = window.matchMedia('(max-width: 900px)');
  const phone = window.matchMedia('(max-width: 767px)');
  let frame = 0;

  const menuIsOpen = () => menuButton.getAttribute('aria-expanded') === 'true';

  function setMenu(open, returnFocus = false) {
    nav.classList.toggle('is-open', open);
    nav.inert = compactNav.matches && !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');

    if (returnFocus && !header.inert && !menuButton.hidden) menuButton.focus();
  }

  // Heroが画面上端を通過し、Footerが画面下端に入るまで表示する。
  function updateVisibility() {
    frame = 0;
    const heroPassed = hero.getBoundingClientRect().bottom <= 0;
    const footerNearby = footer.getBoundingClientRect().top <= window.innerHeight;
    const show = heroPassed && !footerNearby;

    if (!show && menuIsOpen()) setMenu(false);

    header.classList.toggle('is-visible', show);
    header.inert = !show;

    const showMobileCta = show && phone.matches;
    mobileCta.classList.toggle('is-visible', showMobileCta);
    mobileCta.inert = !showMobileCta;
  }

  // スクロールイベントが連続しても、描画フレームごとに一度だけ判定。
  function scheduleUpdate() {
    if (!frame) frame = window.requestAnimationFrame(updateVisibility);
  }

  function syncBreakpoints() {
    setMenu(false);
    menuButton.hidden = !compactNav.matches;
    mobileCta.hidden = !phone.matches;
    scheduleUpdate();
  }

  menuButton.addEventListener('click', () => {
    if (compactNav.matches && !header.inert) setMenu(!menuIsOpen());
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a') && menuIsOpen()) setMenu(false);
  });

  document.addEventListener('click', (event) => {
    if (menuIsOpen() && !header.contains(event.target)) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuIsOpen()) {
      event.preventDefault();
      setMenu(false, true);
    }
  });

  compactNav.addEventListener('change', syncBreakpoints);
  phone.addEventListener('change', syncBreakpoints);
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);

  // 遅延読み込み画像などでセクションの高さが変化する場合も再判定する。
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(hero);
    observer.observe(document.getElementById('main'));
    observer.observe(footer);
  }

  syncBreakpoints();
  scheduleUpdate();
})();
