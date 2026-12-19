(() => {
  "use strict";

  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  const targets = document.querySelectorAll(
    ".concept__content, .concept__visual, .feature__visual, .feature__content, .facility__main, .facility__item, .plan, .trainer-profile, .trainer-profile__content, .flow-step, .access__street, .access-map, .campaign__background, .campaign__brand, .campaign__title, .campaign__offer",
  );

  function reveal(target) {
    requestAnimationFrame(() => {
      target.classList.add("is-revealed");
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        observer.unobserve(entry.target);
        reveal(entry.target);
      });
    },
    {
      threshold: 0,
      rootMargin: "0px 0px -64px 0px",
    },
  );

  // 画像の読み込みとアニメーションの初期設定
  targets.forEach((target) => {
    const img = target.matches("img") ? target : target.querySelector("img");

    if (img) {
      img.loading = "eager";
    }

    target.classList.add("will-reveal");
  });

  // 初期状態が描画されてから監視を開始
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      targets.forEach((target) => {
        observer.observe(target);
      });
    });
  });
})();
