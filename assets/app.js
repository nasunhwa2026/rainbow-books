/* ============================================================
   RAINBOW BOOKS 랜딩페이지 동작 + 메타 픽셀 이벤트
   ------------------------------------------------------------
   페이지뷰 외에 세 가지 이벤트를 보냅니다.
     ViewContent      책 카드가 화면에 절반 이상 보일 때 (권별 1회)
     InitiateCheckout 크티 '구매' 버튼 클릭 (value 12,000 KRW)
     Lead             스토어/세트 CTA 클릭 (구매 전 단계의 신호)
   META_PIXEL_ID 가 비어 있으면 아무 것도 보내지 않습니다.
   ============================================================ */
(function () {
  'use strict';

  var CONFIG = window.RB_CONFIG || {};
  var STORE_URL = CONFIG.STORE_URL || 'https://ctee.kr/place/rainbowbooks';

  /* 구매 버튼 클릭에도 Lead를 함께 보내고 싶으면 true로 바꾸세요. */
  var PURCHASE_ALSO_LEAD = false;

  /* ---------- 1. 5권 세트 링크 연결 ---------- */
  var setUrl = (CONFIG.SET_PRODUCT_URL || '').trim();
  if (setUrl) {
    document.querySelectorAll('[data-set-cta]').forEach(function (el) {
      el.setAttribute('href', setUrl);
      var label = el.querySelector('[data-set-label]');
      if (label) label.textContent = '5권 풀세트 구매하기';
    });
    var note = document.querySelector('[data-set-note]');
    if (note) note.textContent = '크티에서 5권 세트로 바로 구매 · PDF & EPUB 즉시 다운로드';
  } else {
    /* 세트 상품이 아직 없을 때: CTA는 전체 스토어로 */
    document.querySelectorAll('[data-set-cta]').forEach(function (el) {
      el.setAttribute('href', STORE_URL);
    });
  }

  /* ---------- 2. 픽셀 도우미 ---------- */
  function track(name, params) {
    if (typeof window.fbq !== 'function') return;
    try {
      window.fbq('track', name, params || {});
    } catch (e) { /* 픽셀이 막혀도 페이지는 그대로 동작 */ }
  }
  var pixelOn = typeof window.fbq === 'function';

  /* ---------- 3. 클릭 이벤트 (위임) ---------- */
  document.addEventListener('click', function (ev) {
    var link = ev.target.closest ? ev.target.closest('[data-track]') : null;
    if (!link) return;

    var kind = link.getAttribute('data-track');
    var name = link.getAttribute('data-content') || link.textContent.trim().slice(0, 60);

    if (kind === 'purchase') {
      var price = Number(link.getAttribute('data-price') || 12000);
      var volume = link.getAttribute('data-volume') || '';
      track('InitiateCheckout', {
        content_name: name,
        content_category: 'ebook',
        content_ids: ['DEEP-REPORT-' + (link.getAttribute('data-volume') || '')],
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
        value: 12000,
        currency: 'KRW'
      });
    }
  }, false);

  /* ---------- 4. 책 카드 노출 (ViewContent) ---------- */
  if (pixelOn && 'IntersectionObserver' in window) {
    var seen = {};
    var titles = {
      '1': '세계 신흥 엘리트 지도',
      '2': 'AI와 인류의 미래',
      '3': '인간 심리와 행동의 비밀',
      '4': '돈과 부의 숨겨진 작동 원리',
      '5': '역사가 반복되는 이유'
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var vol = entry.target.getAttribute('data-volume');
        if (!vol || seen[vol]) return;
        seen[vol] = true;
        track('ViewContent', {
          content_name: titles[vol] || vol,
          content_category: 'ebook',
          content_type: 'product',
          value: 12000,
          currency: 'KRW'
        });
        io.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.book[data-volume]').forEach(function (card) {
      io.observe(card);
    });
  }
})();
