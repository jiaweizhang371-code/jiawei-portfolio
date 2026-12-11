/* An original, object-led printmaker's table. No external drawing library. */
(function () {
  'use strict';
  var count = 0;

  function tag(x, y, text) {
    return '<g class="tscene-callout" transform="translate(' + x + ' ' + y + ')">' +
      '<circle class="tscene-point-ring" r="9"/><circle class="tscene-point" r="3"/>' +
      '<text class="tscene-label" x="18" y="5">' + text + '</text></g>';
  }
  function mount(container, options) {
    if (!container) return;
    options = options || {};
    var targets = Object.assign({drawing:'#/topic/drawing', gallery:'#/gallery', tools:'#/topic/tools', printing:'#/topic/printing', experience:'#/workshop/classic'}, options.targets);
    if (container._tsceneDispose) container._tsceneDispose();
    var key = 'tscene-' + (++count);
    container.classList.add('tscene-container');
    container.innerHTML = '<section class="tscene-table" aria-labelledby="' + key + '-title">' +
      '<div class="tscene-heading"><span>THE PRINTMAKER’S TABLE</span><h2 id="' + key + '-title">案上，一张年画的开始。</h2></div>' +
      '<div class="tscene-surface"><svg class="tscene-scene" viewBox="0 0 1100 530" role="group" aria-label="年画工作案：刻刀、木版、印刷工具、作品和印章" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
      '<pattern id="' + key + '-grain" width="350" height="90" patternUnits="userSpaceOnUse"><path d="M-10 15C60 4 80 27 148 15S265 6 363 15M-12 43C83 33 106 54 198 43S276 35 359 42M-8 73C47 64 84 81 155 73S274 61 357 70" fill="none" stroke="#8e6446" stroke-width="1" opacity=".27"/></pattern>' +
      '<pattern id="' + key + '-handle" width="20" height="48" patternUnits="userSpaceOnUse"><path d="M5 0Q2 20 6 48M13 0Q17 22 12 48" fill="none" stroke="#765036" stroke-width=".8" opacity=".4"/></pattern>' +
      '</defs>' +

      '<a href="#/topic/drawing" class="tscene-object tscene-block" data-tscene-link="drawing" aria-label="木版 · 起稿刻版" tabindex="0">' +
      '<title>木版 · 起稿刻版</title><rect class="tscene-hit" x="-16" y="-16" width="397" height="290" rx="4"/>' +
      '<g class="tscene-form"><path d="M6 10H363V225L355 233H0V18Z" fill="#8d6042" opacity=".13" transform="translate(6 8)"/>' +
      '<path d="M0 9L8 0H365V219L356 229H0Z" fill="#956b49"/><path d="M0 9H356V229H0Z" fill="#b28c65"/>' +
      '<path d="M0 9H356V229H0Z" fill="url(#' + key + '-grain)"/><path d="M356 9L365 0V219L356 229Z" fill="#805b40"/>' +
      '<path d="M14 22H342V214H14Z" fill="none" stroke="#d6bc95" stroke-width="1.5"/>' +
      '<g fill="none" stroke="#e8d6b3" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M51 123C96 57 199 45 271 113C220 180 103 184 51 123ZM271 113L321 68L307 118L324 168Z" stroke-width="5"/>' +
      '<path d="M100 80Q123 125 98 165M189 64Q205 36 223 74M174 178Q197 205 215 171M116 82Q142 112 119 152M145 74Q176 108 152 164M178 73Q208 112 185 169M210 80Q237 113 217 158M241 94Q259 117 246 138M278 112L306 98M278 121L310 142" stroke-width="2.8"/>' +
      '<circle cx="83" cy="116" r="6" stroke-width="3"/><path d="M57 130Q68 139 81 134M40 188Q113 211 184 195M231 39Q269 29 306 42M36 52Q49 39 67 45" stroke-width="2"/>' +
      '<path d="M135 115l9 10-7 12M167 106l9 11-7 13M198 111l9 11-7 13M229 116l8 10-7 12" stroke-width="2"/>' +
      '</g><path d="M24 18l12-3M24 212l10-4M324 215l9-3M21 93l10-2" stroke="#79563d" opacity=".5"/></g>' + tag(24, 254, '木版') + '</a>' +

      '<a href="#/gallery" class="tscene-object tscene-paper" data-tscene-link="gallery" aria-label="纸上年画 · 作品画廊" tabindex="0">' +
      '<title>纸上年画 · 作品画廊</title><rect class="tscene-hit" x="-16" y="-16" width="422" height="335" rx="4"/>' +
      '<g class="tscene-form"><path d="M1 1H390V284H1Z" fill="#8a795b" opacity=".11" transform="translate(7 9)"/>' +
      '<path d="M-3 4L381-6L393 274L7 287Z" fill="#dfd6c0"/><path d="M0 0H386V278H0Z" fill="#fffaf0" stroke="#ddd4c1" stroke-width="1"/>' +
      '<image class="tscene-print" x="18" y="15" width="350" height="245" preserveAspectRatio="xMidYMid meet"/>' +
      '<path d="M14 269H371" stroke="#d7cebc" stroke-width=".8"/></g>' + tag(27, 307, '纸上年画') + '</a>' +

      '<a href="#/topic/tools" class="tscene-object tscene-knives" data-tscene-link="tools" aria-label="刻刀 · 工具材料" tabindex="0">' +
      '<title>刻刀 · 工具材料</title><rect class="tscene-hit" x="-15" y="-19" width="345" height="134" rx="4"/>' +
      '<g class="tscene-form"><g transform="rotate(-5 145 18)">' +
      '<path d="M11 10C2 10-2 16 0 24L11 31H166L175 25V16L165 10Z" fill="#8a7354" opacity=".12" transform="translate(3 5)"/>' +
      '<path d="M14 7C3 7-2 14 1 21L12 29H167L175 22V14L165 7Z" fill="#a88157"/>' +
      '<path d="M14 7C3 7-2 14 1 21L12 29H167L175 22V14L165 7Z" fill="url(#' + key + '-handle)"/><path d="M28 12H153" stroke="#d2b48b" stroke-width="2"/>' +
      '<path d="M164 8H183V28H164Z" fill="#554b3b"/><path d="M183 12H271L296 18L271 23H183Z" fill="#9a9a8b"/><path d="M184 13H271L291 18H184Z" fill="#d4d3c5"/><path d="M271 13L281 18L271 23" fill="none" stroke="#777a70"/></g>' +
      '<g transform="translate(30 43) rotate(4 140 15)"><path d="M13 0C3 0-3 10 2 18L13 23H141L152 17V6L141 0Z" fill="#c19a6d"/>' +
      '<path d="M13 0C3 0-3 10 2 18L13 23H141L152 17V6L141 0Z" fill="url(#' + key + '-handle)"/><path d="M21 5H129" stroke="#ddc29b" stroke-width="1.5"/>' +
      '<path d="M141 0H159V23H141Z" fill="#5d5140"/><path d="M159 5H226L252 11L226 18H159Z" fill="#a4a69a"/><path d="M159 6H226L247 11H159Z" fill="#dfded0"/><path d="M225 6L234 11L225 18" fill="none" stroke="#7b7d71"/></g></g>' + tag(18, 99, '刻刀') + '</a>' +

      '<a href="#/topic/printing" class="tscene-object tscene-brush" data-tscene-link="printing" aria-label="印刷工具 · 套印染填" tabindex="0">' +
      '<title>印刷工具 · 套印染填</title><rect class="tscene-hit" x="-15" y="-13" width="317" height="189" rx="4"/>' +
      '<g class="tscene-form"><ellipse cx="211" cy="93" rx="62" ry="35" fill="#8c806b" opacity=".1"/>' +
      '<ellipse cx="210" cy="87" rx="61" ry="34" fill="#c6bda9"/><path d="M150 84Q153 117 210 120Q265 117 271 84" fill="#d8d0bc"/>' +
      '<ellipse cx="210" cy="82" rx="61" ry="31" fill="#e9e1ce" stroke="#b7ad96" stroke-width="1.2"/><ellipse cx="210" cy="82" rx="46" ry="22" fill="#ae4b36"/>' +
      '<path d="M174 76Q196 64 219 70" stroke="#c66b52" stroke-width="2" fill="none"/>' +
      '<g transform="rotate(-17 104 45)"><path d="M5 18H111V56H5Z" fill="#8c7b5e" opacity=".12" transform="translate(2 6)"/>' +
      '<path d="M17 9L91 9L111 27L108 57L0 57L-2 27Z" fill="#4b4a3d"/><path d="M1 27H109V57H1Z" fill="#3c3d32"/>' +
      '<path d="M7 29V57M15 28V57M23 29V57M31 28V57M40 29V57M49 29V57M58 29V57M67 29V57M76 28V57M85 28V57M94 29V57M102 30V57" stroke="#6c6a56" stroke-width="1.2"/>' +
      '<path d="M14 8H96L102 24H7Z" fill="#b59464"/><path d="M18 11H92" stroke="#d4bd90" stroke-width="2"/>' +
      '<path d="M100 12H242Q252 12 252 20Q252 28 242 28H104" fill="#b59160"/><path d="M111 17H239" stroke="#d2b886" stroke-width="1.5"/><path d="M231 12V28" stroke="#9d794d"/></g></g>' + tag(18, 156, '套色') + '</a>' +

      '<a href="#/workshop/classic" class="tscene-object tscene-seal" data-tscene-link="experience" aria-label="印章 · 自由刻印" tabindex="0">' +
      '<title>印章 · 自由刻印</title><rect class="tscene-hit" x="-18" y="-18" width="135" height="152" rx="4"/>' +
      '<g class="tscene-form"><path d="M3 13L74 10L91 24L87 91L15 95L0 83Z" fill="#70513a" opacity=".12" transform="translate(6 5)"/>' +
      '<path d="M0 11L70 0L88 13L18 24Z" fill="#bc6046"/><path d="M18 24L88 13V82L18 94Z" fill="#a13e2b"/><path d="M0 11L18 24V94L0 80Z" fill="#783e2f"/>' +
      '<path d="M25 30L80 22V75L25 85Z" fill="none" stroke="#efd6b5" stroke-width="1.4"/>' +
      '<g fill="none" stroke="#efd6b5" stroke-width="3.4" stroke-linecap="square"><path d="M34 40L71 34M42 39V50L64 47V59L38 63M34 73L71 67M53 35V73M33 50L34 73M72 45V67"/></g></g>' + tag(8, 122, '试印') + '</a>' +
      '</svg><span class="tscene-number" aria-hidden="true">凤印 / 工艺案台</span></div><p class="tscene-cue">点一点案上的朱砂小印<span aria-hidden="true"> · </span>看工具，也可动手试印</p></section>';
    var svg = container.querySelector('.tscene-scene');
    container.querySelector('.tscene-print').setAttribute('href', options.image || 'images/tradition.jpg');
    container.querySelectorAll('[data-tscene-link]').forEach(function (link) {
      link.setAttribute('href', targets[link.getAttribute('data-tscene-link')]);
    });
    function arrange() {
      var mobile = container.clientWidth < 590;
      container.classList.toggle('tscene-compact',mobile);
      svg.setAttribute('viewBox', mobile ? '0 0 600 900' : '0 0 1100 530');
      var positions = mobile ? {
        block: 'translate(85 355) rotate(-5 180 110)',
        paper: 'translate(96 34) rotate(4 190 130) scale(.95)',
        knives: 'translate(39 666) rotate(-8 150 35) scale(.88)',
        brush: 'translate(264 735) rotate(-9 125 70) scale(.82)',
        seal: 'translate(78 775) rotate(7 45 45) scale(.78)'
      } : {
        block: 'translate(74 68) rotate(-6 180 110)',
        paper: 'translate(618 37) rotate(5 190 130)',
        knives: 'translate(105 361) rotate(6 150 35)',
        brush: 'translate(520 347) rotate(-6 125 70)',
        seal: 'translate(931 365) rotate(7 45 45)'
      };
      Object.keys(positions).forEach(function (part) {
        container.querySelector('.tscene-' + part).setAttribute('transform', positions[part]);
      });
    }
    arrange();
    var observer = new ResizeObserver(function () {
      if (container.isConnected) arrange();
      else observer.disconnect();
    });
    observer.observe(container);
    container._tsceneDispose = function () { observer.disconnect(); };
  }
  window.ToolScene = { mount: mount };
})();
