/* ============================================================
   RAINBOW BOOKS 랜딩페이지 동작 + 메타 픽셀 이벤트 (시즌 1–5 · 25권)
   ------------------------------------------------------------
   페이지뷰 외에 세 가지 이벤트를 보냅니다.
     ViewContent      책 카드가 화면에 절반 이상 보일 때 (권별 1회)
     InitiateCheckout 크티 '구매' 버튼 클릭 (해당 권 가격)
     Lead             스토어/세트 CTA 클릭 (구매 전 단계의 신호)
   META_PIXEL_ID 가 비어 있으면 아무 것도 보내지 않습니다.
   ============================================================ */
(function () {
  'use strict';

  var CONFIG = window.RB_CONFIG || {};
  var STORE_URL = CONFIG.STORE_URL || 'https://ctee.kr/place/rainbowbooks';

  /* 구매 버튼 클릭에도 Lead를 함께 보내고 싶으면 true로 바꾸세요. */
  var PURCHASE_ALSO_LEAD = false;

  /* ---------- 1. 픽셀 도우미 ---------- */
  function track(name, params) {
    if (typeof window.fbq !== 'function') return;
    try {
      window.fbq('track', name, params || {});
    } catch (e) { /* 픽셀이 막혀도 페이지는 그대로 동작 */ }
  }
  var pixelOn = typeof window.fbq === 'function';

  /* ---------- 2. 클릭 이벤트 (위임) ---------- */
  document.addEventListener('click', function (ev) {
    var link = ev.target.closest ? ev.target.closest('[data-track]') : null;
    if (!link) return;

    var kind = link.getAttribute('data-track');
    var name = link.getAttribute('data-content') || link.textContent.trim().slice(0, 60);

    if (kind === 'purchase') {
      var price = Number(link.getAttribute('data-price') || 0);
      var volume = link.getAttribute('data-volume') || '';
      track('InitiateCheckout', {
        content_name: name,
        content_category: 'ebook',
        content_ids: ['RAINBOW-' + volume],
        content_type: 'product',
        value: price,
        currency: 'KRW',
        num_items: 1
      });
      if (PURCHASE_ALSO_LEAD) {
        track('Lead', { content_name: name, content_category: 'ebook_' + volume });
      }
    } else if (kind === 'store') {
      track('Lead', {
        content_name: name,
        content_category: 'store_click',
        currency: 'KRW'
      });
    }
  }, false);

  /* ---------- 3. 책 카드 노출 (ViewContent) ---------- */
  if (pixelOn && 'IntersectionObserver' in window) {
    var seen = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var card = entry.target;
        var vol = card.getAttribute('data-volume');
        if (!vol || seen[vol]) return;
        seen[vol] = true;
        track('ViewContent', {
          content_name: card.getAttribute('data-title') || vol,
          content_category: 'ebook',
          content_type: 'product',
          value: Number(card.getAttribute('data-price') || 0),
          currency: 'KRW'
        });
        io.unobserve(card);
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.book[data-volume]').forEach(function (card) {
      io.observe(card);
    });
  }
})();
