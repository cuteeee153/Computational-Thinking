// 幕 06｜品牌：大大的頻道 logo＋「汪探｜WanTan」＋slogan（slogan 待製作人確定），停格到結尾。
const SLOGAN = '養狗的大小疑問，汪探幫你查';   // 暫定，製作人確定後替換
WT.scene('06', {
  enter: 'fade',
  visuals: ['米色畫面中間：大大的頻道 logo', '「汪探｜WanTan」', `橘色 slogan：「${SLOGAN}」（暫定）`],
  mount: () => `<div class="brand6"><i id="lg6"><img src="brand/wantan-logo.svg" alt=""></i><b id="nm6">汪探<span class="sep">｜</span>WanTan</b><div class="sl" id="sl6">${SLOGAN}</div></div>`,
  init() { gsap.set('#lg6', { scale: .6, opacity: 0 }); gsap.set(['#nm6', '#sl6'], { opacity: 0, y: 24 }); },
  animate(S) {
    S.to('#logo', { opacity: 0, duration: .3 }, S.start);
    S.to('#lg6', { scale: 1, opacity: 1, duration: .8, ease: 'back.out(1.8)' }, S.start + .15, 'logo 彈出');
    S.sfx(S.start + .15, 'boing', 'logo：小彈簧');
    S.to('#nm6', { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, S.start + .5, '頻道名稱浮上');
    S.to('#sl6', { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }, S.start + .85, 'slogan 浮上');
    S.sfx(S.start + .85, 'chime', 'slogan：「叮鈴」', { gain: .6 });
  },
  key: S => S.end - .2,
});
