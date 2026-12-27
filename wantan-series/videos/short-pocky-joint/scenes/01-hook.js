// 幕 01｜開頭：Pocky 的真實畫面鋪滿，上方大字「Pocky 跑一跑／突然慘叫？」，念到「後腳」時彈出橘色標籤「後腳不敢踩地」。
WT.scene('01', {
  enter: 'cut',
  visuals: ['真實畫面鋪滿整個直式畫面：Pocky 在草地上奔跑（目前暫用第一集的畫面）', '上方漸層加深，白色大字：「Pocky 跑一跑」／「突然慘叫？」（橘）', '橘色標籤：「後腳不敢踩地」'],
  mount: S => S.footage() + `<div class="shade"></div>
    <div class="h hook"><span class="ln"><span id="h11">Pocky 跑一跑</span></span><span class="ln"><span id="h12" class="o">突然慘叫？</span></span></div>
    <div class="hpill" id="p1">後腳不敢踩地</div>`,
  init() { gsap.set(['#h11', '#h12'], { yPercent: 110 }); gsap.set('#p1', { opacity: 0, scale: .6, transformOrigin: '0 50%' }); },
  animate(S) {
    S.to('#h11', { yPercent: 0, duration: .5, ease: 'power4.out' }, S.start + .05, '一開始就冒出大字第一行');
    S.to('#h12', { yPercent: 0, duration: .5, ease: 'power4.out' }, S.word('慘叫', 0, -.15), '念到「慘叫」時第二行冒出');
    S.sfx(S.word('慘叫', 0, -.1), 'whimper', '狗狗嗚咽聲', { gain: .7 });
    S.to('#p1', { opacity: 1, scale: 1, duration: .45, ease: 'back.out(2)' }, S.word('後腳'), '「後腳不敢踩地」標籤彈出');
    S.sfx(S.word('後腳'), 'pop', '標籤：「啵」');
  },
});
