// 幕 44｜真實畫面：「我自己養的是一隻還在青壯年階段的狗……有一點小徵兆千萬不要猶豫，直接帶去看醫生」
// （v22 改版：狗狗跑太激動會突然慘叫、後腳不敢著地 → 先看獸醫 → 依獸醫建議開始吃保健食品）
// 米色畫面：右邊是拍攝者的直拍影片（assets/footage/footage.json 剪接、build-footage.py 輸出 footage.mp4），
// 左邊是說明字卡：大標「我家的狗狗：」→ 小字「原本無風險因子、無徵兆…」→ 念到「但最近」時大標第二行「最近出現了徵兆」→
// 三張卡依序浮上來，念到哪一張就亮起（橘框），補充說明出現。
// 成片時這一頁分兩層輸出（render.mjs LAYER=base／top），真實影片疊在右邊的影片框裡；單獨打開這一頁時，影片框是空的。
const POINTS = [
  { t: '出現的徵兆', d: '跑太激動時<b>突然慘叫、後腳不敢著地</b>' },
  { t: '第一步：先看獸醫', d: '檢查出<b>後腳髖關節磨損</b>' },
  { t: '第二步：依獸醫建議', d: '開始吃<b>關節保健食品</b>' },
];
// 每一張卡：亮起的時間、補充說明出現的時間（設計時間＝310＋這段開始後的秒數，對到旁白）
const PT = [[319.14, 320.59], [324.61, 327.95], [330.73, 332.85]];
Intro.scene({
  id: '44', title: '真實畫面：我家狗狗的日常保養', start: 310, end: 351.5,
  // ↓ 給分鏡修改板看的白話說明（改動畫時一起更新）
  key: 346.0, keyFromVideo: true,   // 分鏡板的關鍵畫面從成片截（頁面上影片框是空的）
  visuals: ["米色背景；右邊圓角影片框放直拍的真實影片：木平台上吐舌頭 → 沙發上坐著 → 地板曬太陽 → 林間步道 → 草地奔跑三段 → 牽繩散步 → 草地走路（側面） → 沙發上休息兩段 → 床上睡覺", "小標「真實案例 ／ 我家的狗狗」", "大標：「我家的狗狗：」（黑）／「最近出現了徵兆」（橘）", "小字：「原本無風險因子、無徵兆，也沒有用關節保健品」", "卡 1：「出現的徵兆」＋「跑太激動時突然慘叫、後腳不敢著地」", "卡 2：「第一步：先看獸醫」＋「檢查出後腳髖關節磨損」", "卡 3：「第二步：依獸醫建議」＋「開始吃關節保健食品」", "卡 3 右邊的橘色小標籤：「下一集：怎麼看關節保健食品 ▶」"],
  motions: ["310.0 秒｜米色畫面淡入，影片框淡入開始播放", "310.4 秒｜小標逐字打出", "311.0 秒｜大標第一行冒出", "313.54 秒｜小字淡入（念到「原本」）", "318.55 秒｜念到「但最近」時大標第二行冒出", "318.9 秒｜三張卡依序浮上來（先變淡）", "319.14 秒｜卡 1 亮起，補充說明在 320.59 秒（「慘叫」）出現", "324.61 秒｜卡 1 的數字變橘，卡 2 亮起，補充說明在 327.95 秒（「獸醫的判斷」）出現", "330.73 秒｜卡 2 的數字變橘，卡 3 亮起，補充說明在 332.85 秒（「開始讓牠吃」）出現", "334.66 秒｜念到「下一支影片…」時，卡 3 右邊彈出下一集預告標籤", "337.77 秒｜念到「記得」時，卡 3 的數字變橘", "346.8 秒｜最後一句念完約 0.7 秒，直接進收尾幕（不留沒有旁白的空畫面）"],
  sfx: [
    [318.9, "pop-card", "卡 1 浮上：「啵」"],
    [319.02, "pop-card", "卡 2 浮上：「啵」", { pitch: 1.12 }],
    [319.14, "pop-card", "卡 3 浮上：「啵」", { pitch: 1.26 }],
    [319.3, "ding-soft", "卡 1 亮起：輕「叮」"],
    [324.61, "ding-soft", "卡 2 亮起：輕「叮」", { pitch: 1.12 }],
    [330.73, "ding-soft", "卡 3 亮起：輕「叮」", { pitch: 1.26 }],
    [334.66, "pop", "下一集預告出現：「啵」"],
  ],
  mount: [
    { into: '#chrome', html: `<div class="logo" id="logo"><i><img src="brand/wantan-logo-round.png" alt=""></i>汪探<span class="sep">｜</span>WanTan</div>` },
    { into: '#S8', html: `
      <div class="vframe">真實影片</div>
      <div class="abs" style="left:72px;top:140px"><div class="eyebrow" id="e8" data-text="真實案例 ／ 我家的狗狗"></div></div>
      <div class="h abs" style="left:72px;top:190px;font-size:72px"><span class="ln"><span id="h81">我家的狗狗：</span></span><span class="ln"><span id="h82" class="o">最近出現了徵兆</span></span></div>
      <div class="sub8" id="sub8">原本<b>無風險因子、無徵兆</b>，也沒有用關節保健品</div>
      ${POINTS.map((p, k) => `<div class="pt card" id="pt${k}" style="top:${450 + k * 168}px"><div class="nb" id="nb${k}">${k + 1}</div><div><div class="tt">${p.t}</div><div class="dl" id="dl${k}">${p.d}</div></div></div>`).join('')}
      <div class="nx8" id="nx8">下一集：怎麼看<b>關節保健食品</b> ▶</div>` },
  ],
  init() {
    gsap.set(['#S8', '#logo'], { opacity: 0 });
    gsap.set(['#h81', '#h82'], { yPercent: 110 });
    gsap.set('#sub8', { opacity: 0, y: 14 });
    gsap.set('.pt', { opacity: 0, y: 40 });
    gsap.set('.pt .dl', { opacity: 0, x: -14 });
    gsap.set('#nx8', { opacity: 0, scale: .8 });
  },
  animate({ L, E, type }) {
    L(['#S8', '#logo'], { opacity: 1, duration: .6 }, 310);
    type('#e8', 310.4, .6);
    L('#h81', { yPercent: 0, duration: .8, ease: 'power4.out' }, 311.0);
    L('#sub8', { opacity: 1, y: 0, duration: .5, ease: E }, 313.54);
    L('#h82', { yPercent: 0, duration: .8, ease: 'power4.out' }, 318.55);
    for (let k = 0; k < 3; k++) L('#pt' + k, { opacity: .5, y: 0, duration: .5, ease: 'back.out(1.6)' }, 318.9 + k * .12);
    PT.forEach(([on, d0], k) => {
      if (k > 0) {   // 上一張打勾、回到一般樣式
        L('#pt' + (k - 1), { opacity: .75, boxShadow: '0 1px 0 #fff inset,0 50px 90px -40px rgba(107,74,42,.35),0 0 0 1px rgba(107,74,42,.05)', duration: .4 }, on);
        L('#nb' + (k - 1), { backgroundColor: '#F97316', color: '#fff', duration: .3 }, on);
      }
      L('#pt' + k, { opacity: 1, boxShadow: '0 0 0 4px #F97316,0 50px 90px -40px rgba(107,74,42,.35)', duration: .4, ease: E }, on);
      L('#nb' + k, { backgroundColor: '#FDE6D5', color: '#E2620E', duration: .3 }, on);
      L('#dl' + k, { opacity: 1, x: 0, duration: .45, ease: E }, d0);
    });
    L('#nx8', { opacity: 1, scale: 1, duration: .5, ease: 'back.out(1.8)' }, 334.66);   // 「下一支影片也會教大家怎麼看關節保健食品」：卡 3 右邊出現下一集預告
    L('#nb2', { backgroundColor: '#F97316', color: '#fff', duration: .3 }, 337.77);   // 念到「記得」，卡 3 的數字也變橘
  },
});
