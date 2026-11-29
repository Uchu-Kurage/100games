// ゲーム画面の左上に「もどる」ボタン（一覧ページへのリンク）を出す。
// 各ゲームの index.html の </body> の前に1行入れるだけで使える：
//   <script src="../../shared/back.js" defer></script>
// - ボタンはページの左上に置き（スクロールすると一緒に流れる）、その高さぶん body の上に余白を足して、ゲームの表示と重ならないようにする
// - 結果パネルなどの全画面オーバーレイ（z-index 55〜）より下に置く
(function () {
  "use strict";
  if (document.querySelector(".hg-back")) return;

  var css =
    ".hg-back{position:absolute;z-index:50;top:max(8px,env(safe-area-inset-top));left:max(8px,env(safe-area-inset-left));" +
    "display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 16px 0 12px;border-radius:999px;" +
    "background:rgba(255,255,255,.94);color:#2b2620;border:2px solid rgba(0,0,0,.08);box-shadow:0 4px 14px rgba(0,0,0,.14);" +
    "font:800 16px/1 'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Hiragino Sans','Noto Sans JP',system-ui,sans-serif;" +
    "text-decoration:none;-webkit-tap-highlight-color:transparent;transition:transform .12s ease}" +
    ".hg-back:hover{transform:translateY(-1px)}.hg-back:active{transform:scale(.95)}" +
    ".hg-back:focus-visible{outline:3px solid #7048e8;outline-offset:2px}" +
    ".hg-back svg{width:20px;height:20px;flex:none}" +
    "@media (prefers-color-scheme:dark){.hg-back{background:rgba(34,31,39,.94);color:#f1ede8;border-color:rgba(255,255,255,.12)}}" +
    "@media (prefers-reduced-motion:reduce){.hg-back{transition:none}.hg-back:hover,.hg-back:active{transform:none}}" +
    "@media print{.hg-back{display:none}}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var a = document.createElement("a");
  a.className = "hg-back";
  a.href = "../../";
  a.setAttribute("aria-label", "ゲームの いちらんに もどる");
  a.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg><span>もどる</span>';
  document.body.insertBefore(a, document.body.firstChild);

  // ボタンの高さ＋すきまぶん、上に余白を足す（もともとの余白に上乗せ）
  var pad = parseFloat(getComputedStyle(document.body).paddingTop) || 0;
  document.body.style.paddingTop = pad + 60 + "px";
})();
