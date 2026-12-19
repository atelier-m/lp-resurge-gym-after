/* =========================================================
   RESURGE — Navigation & floating booking CTA
   固定ヘッダー：Hero・Footerでは非表示
   キーボード操作時：固定ヘッダーを表示
   スマホ固定CTA：上記に加え、料金比較表・料金CTA・Campaignでは非表示
========================================================= */
(() => {
  "use strict";

  const hero = document.getElementById("hero");
  const footer = document.getElementById("footer");
  const header = document.getElementById("site-header");
  const nav = document.getElementById("site-nav");
  const menuButton = document.querySelector(".site-header__menu");
  const mobileCta = document.querySelector(".mobile-cta");

  // スマホの固定予約ボタンを非表示にするエリア
  const ctaHiddenAreas = document.querySelectorAll(
    ".price__comparison, .price__cta, #campaign",
  );

  if (!hero || !footer || !header || !nav || !menuButton || !mobileCta) return;

  // CSSと同じブレークポイントに揃える。
  const compactNav = window.matchMedia("(max-width: 900px)");
  const phone = window.matchMedia("(max-width: 767px)");

  let frame = 0;
  let keyboardNavigation = false;

  // PC版のナビゲーションの配置位置を保持
  const desktopNavNext = nav.nextElementSibling;

  const menuIsOpen = () => menuButton.getAttribute("aria-expanded") === "true";

  // メニューの開閉とアクセシビリティ制御
  function setMenu(open, returnFocus = false) {
    nav.classList.toggle("is-open", open);
    nav.inert = compactNav.matches && !open;

    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      open ? "メニューを閉じる" : "メニューを開く",
    );

    if (returnFocus && !header.inert && !menuButton.hidden) {
      menuButton.focus();
    }
  }

  // 固定ヘッダー・固定CTAの表示制御
  function updateVisibility() {
    frame = 0;

    const heroPassed = hero.getBoundingClientRect().bottom <= 0;
    const footerNearby =
      footer.getBoundingClientRect().top <= window.innerHeight;

    const show = heroPassed && !footerNearby;

    // キーボード操作時はヘッダーへのアクセスを可能にする
    const showHeader = show || keyboardNavigation;

    if (!showHeader && menuIsOpen()) {
      setMenu(false);
    }

    header.classList.toggle("is-visible", showHeader);
    header.inert = !showHeader;

    // 非表示対象のエリアが画面内にあるか判定
    const hiddenAreaVisible = Array.from(ctaHiddenAreas).some((area) => {
      const rect = area.getBoundingClientRect();

      return rect.top < window.innerHeight && rect.bottom > 0;
    });

    // スマホの固定予約ボタンの表示制御
    const showMobileCta = show && phone.matches && !hiddenAreaVisible;

    mobileCta.classList.toggle("is-visible", showMobileCta);
    mobileCta.inert = !showMobileCta;
  }

  // 描画フレームごとに一度だけ表示判定
  function scheduleUpdate() {
    if (!frame) {
      frame = window.requestAnimationFrame(updateVisibility);
    }
  }

  // 画面サイズ変更時の表示制御
  function syncBreakpoints() {
    setMenu(false);

    menuButton.hidden = !compactNav.matches;
    mobileCta.hidden = !phone.matches;

    // スマホ・タブレットではメニューの後にナビを配置
    if (compactNav.matches) {
      if (menuButton.nextElementSibling !== nav) {
        menuButton.after(nav);
      }
    } else {
      // PCでは元の配置に戻す
      if (desktopNavNext && nav.nextElementSibling !== desktopNavNext) {
        desktopNavNext.before(nav);
      }
    }

    scheduleUpdate();
  }

  // ハンバーガーメニューの開閉
  menuButton.addEventListener("click", () => {
    if (!compactNav.matches || header.inert) return;

    const open = !menuIsOpen();

    setMenu(open);

    // 開閉ボタンにフォーカスを維持
    menuButton.focus({ preventScroll: true });
  });

  // ナビゲーション選択時にメニューを閉じる
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a") && menuIsOpen()) {
      setMenu(false);
    }
  });

  // メニュー外のクリックで閉じる
  document.addEventListener("click", (event) => {
    if (menuIsOpen() && !header.contains(event.target)) {
      setMenu(false);
    }
  });

  // キーボード操作
  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      keyboardNavigation = true;

      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      updateVisibility();
    }

    if (event.key === "Escape" && menuIsOpen()) {
      event.preventDefault();
      setMenu(false, true);
    }
  });

  // マウス・タッチ操作時は通常の表示制御に戻す
  document.addEventListener("pointerdown", (event) => {
    if (!header.contains(event.target)) {
      keyboardNavigation = false;
      scheduleUpdate();
    }
  });

  // イベント監視
  compactNav.addEventListener("change", syncBreakpoints);
  phone.addEventListener("change", syncBreakpoints);

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);

  // 画像の読み込みなどによるレイアウト変化を監視
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(scheduleUpdate);

    observer.observe(hero);
    observer.observe(document.getElementById("main"));
    observer.observe(footer);
  }

  syncBreakpoints();
  scheduleUpdate();
})();
