# RAINBOW BOOKS — 전자책 소개 페이지 (시즌 1–5 · 전 25권)

레인보우북스의 인사이트 전자책 시리즈를 소개하는 무료 랜딩 페이지입니다.
인스타그램(`@heejin2014`) 프로필 링크나 메타 광고의 도착 페이지로 씁니다.

- 공개 주소: <https://nasunhwa2026.github.io/rainbow-books/>
- 크티 스토어: <https://ctee.kr/place/rainbowbooks/store>
- Google Play Books: 시즌 1 <https://play.google.com/store/books/series?id=-FF8HQAAABCFTM> · 시즌 2 `tfJ8HQAAABDI7M` · 시즌 3 `FPN8HQAAABBp7M` · 시즌 4 `T_N8HQAAABAy7M` · 시즌 5 `cvN8HQAAABAP7M`
  - 권별 링크는 카드의 `btn-play` 버튼 href, 상세 ID는 `season-registry.md`의 GGKEY를 `books.google.com/books?vid=GGKEY:…`의 canonical ID로 풀어 쓴다(GGKEY 직링크는 404).
  - 시즌 1 제1권 Google Play 입문 특가 ₩6,900 (2026-12-23 ~ 2027-01-05) — 특가가 끝나면 히어로/1권 카드의 `promo-*` 요소를 바로 걷어낸다.

## 구성한 상품 (크티 30개)

| 시즌 | 제목 | 권별 가격 | 5권 풀세트 |
| --- | --- | --- | --- |
| 1 | Deep Intelligence Report Ⅰ–Ⅴ | 12,000원 | 39,000원 `119554` |
| 2 | 전쟁과 대공황 | 6,500원 | 24,000원 `120044` |
| 3 | 세계패권 지도 | 6,500원 | 24,000원 `120080` |
| 4 | 미래 독점 자본 | 18,000원 | 65,000원 `120103` |
| 5 | 위기 조기경보 시스템 | 18,000원 | 65,000원 `120135` |

개별 25권 + 세트 5종 = 30개 상품. 상품 ID는 크티 스토어에서 실제 표기와 대조해 확인했습니다.

## 1. 메타 픽셀 켜기 (한 줄)

`index.html` 상단의 설정 블록에서 `META_PIXEL_ID` 값만 채우면 됩니다.

```js
window.RB_CONFIG = {
  META_PIXEL_ID: "123456789012345",   // ← 메타 이벤트 관리자에서 만든 픽셀 ID
  STORE_URL: "https://ctee.kr/place/rainbowbooks/store"
};
```

저장하고 GitHub에 올리면 1~2분 뒤 반영됩니다. 비어 있으면 픽셀 스크립트를 아예 불러오지 않으므로
페이지는 그대로 빠르게 동작합니다.

### 어떤 이벤트가 잡히나요

| 이벤트 | 언제 | 함께 보내는 값 |
| --- | --- | --- |
| `PageView` | 페이지가 열릴 때 | — |
| `ViewContent` | 책 카드가 화면의 50% 이상 보일 때 (권별 1회) | 책 이름, 그 권의 가격 |
| `InitiateCheckout` | 크티 '구매' 버튼(표지·책 카드) 클릭 | 책 이름, 그 권의 가격 |
| `Lead` | 스토어·세트 CTA 클릭 | 위치(헤더/히어로/시즌/하단 등) |

광고 세트에서 최적화할 이벤트는 보통 `InitiateCheckout`(구매 버튼 클릭)을 권합니다.
구매 완료는 크티에서 결제되므로 이 페이지에서는 추적할 수 없습니다. 클릭이 추적 가능한 가장 깊은 지점입니다.

구매 버튼 클릭에도 `Lead`를 같이 보내고 싶으면 `assets/app.js`의
`var PURCHASE_ALSO_LEAD = false;`를 `true`로 바꾸세요.

## 2. 세트 상품 연결

시즌별 세트 카드의 링크는 `index.html`의 `.season-set` 안에 상품별로 직접 들어 있습니다.
세트 상품 주소가 바뀌면 그 `<a href="https://ctee.kr/item/store/…">`만 고치면 됩니다.

## 3. 내용 고칠 때

| 무엇 | 어디 |
| --- | --- |
| 시즌 소개·테마 | `index.html`의 `<section class="season" id="s1~s5">` |
| 책 제목·소개·쪽수 | 각 `<article class="book">` 안 |
| 가격 | `data-price`(숫자)와 카드 안 `<p class="price">` |
| 시즌 강조색 | `<section class="season" style="--season-accent:#…">` |
| 색·글꼴·여백 | `assets/style.css` 맨 위 `:root` 변수 |
| 표지 이미지 | 시즌 1 `assets/cover-1~5.jpg`, 시즌 2~5 `assets/covers/s2-1.webp` … `s5-5.webp` (시즌 1·2는 2026-12-20 확정 새 표지 2:3 비율) |
| 공유 미리보기 이미지 | `assets/og-card-25.jpg` (1200×630) |

## 4. 올리기

```bash
git add -A && git commit -m "내용 수정" && git push
```

GitHub Pages(`main` 브랜치 루트)가 자동으로 다시 배포합니다.

## 구성

```
index.html            페이지 본문 + 픽셀 설정
assets/style.css      디자인 (다크 네이비 #161D2F · 골드 #C59B43 · 크림)
assets/app.js         픽셀 이벤트
assets/cover-*.jpg    시즌 1 표지
assets/covers/        시즌 2~5 표지 (webp)
assets/logo-160.png   헤더 로고
assets/og-card-25.jpg 링크 공유 미리보기 (시즌 1~5)
assets/og-card.jpg    이전 시즌 1 공유 미리보기 (보관)
```

저자 표기는 `RAINBOW BOOKS` / `레인보우`만 사용합니다. 개인 이름·연락처·계좌 등 개인정보는 넣지 않습니다.
