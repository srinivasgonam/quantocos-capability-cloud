/* Play sections (see _src/play_blocks.py): something to touch on the left, what it means on the right.
   Loaded only on pages that have one. Each toy runs only while it is on screen. With reduced motion, every toy jumps to its result.
   All wording comes from the page. Every action has a button, so keys and screen readers can do the same things. */
(function () {
  'use strict';
  var d = document, w = window; if (w.qcPlay || !('IntersectionObserver' in w) || !w.PointerEvent || !Element.prototype.animate) return; w.qcPlay = 1;
  var calm = w.matchMedia('(prefers-reduced-motion: reduce)').matches, OUT = 'cubic-bezier(.2,.8,.2,1)', BACK = 'cubic-bezier(.3,1.5,.5,1)';
  var HUE = ['#F2D582', '#FFA477', '#7FE3D4', '#9BE7B0', '#A8B4FF'], POD = { creative: HUE[0], digital: HUE[2], interactive: HUE[1], strategy: HUE[4], automation: HUE[3] };
  function el(tag, cls, par, txt) { var n = d.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; if (par) par.appendChild(n); return n; }
  function sv(tag, at, par, txt) { var n = d.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in at) n.setAttribute(k, at[k]); if (txt != null) n.textContent = txt; if (par) par.appendChild(n); return n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fill(s, v) { for (var k in v) s = s.replace('{' + k + '}', v[k]); return s; }
  function anim(n, kf, o) { if (calm) return { finished: Promise.resolve(), cancel: function () {} }; o.easing = o.easing || OUT; o.fill = o.fill || 'backwards'; return n.animate(kf, o); }
  function later(ms, f) { return setTimeout(f, calm ? 0 : ms); }
  function burst(p, x, y, hue) { if (calm) return; for (var i = 0; i < 2; i++) { var r = el('i', 'pl-ring', p); r.style.cssText = 'left:' + x + 'px;top:' + y + 'px;border-color:' + hue; r.animate([{ transform: 'scale(.2)', opacity: .9 }, { transform: 'scale(' + (2.2 + i) + ')', opacity: 0 }], { duration: 800, delay: i * 110, easing: OUT, fill: 'both' }).onfinish = function (e) { e.target.effect.target.remove(); }; } }

  var TOY = {};
  function start(r) {
    var q = function (s) { return r.querySelector(s); }, kind = r.dataset.play, st = q('[data-pl-stage]'), vis = false, jobs = [], seenF = null;
    var A = {
      r: r, st: st, q: q, btn: q('[data-pl-go]'), li: [].slice.call(r.querySelectorAll('.pl-list > li')), chips: [].slice.call(r.querySelectorAll('[data-pl-chips] > button')),
      data: function (k) { return JSON.parse(r.dataset[k]); }, W: 0, H: 0,
      say: function (t, s, quiet) { var a = q('[data-pl-t]'), b = q('[data-pl-d]'); if (a.textContent === t && b.textContent === s) return; a.textContent = t; b.textContent = s; anim(a.parentNode, [{ opacity: .2, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380 }); if (!quiet) q('[data-pl-say]').textContent = t + '. ' + s; },
      mark: function (n, on, cur) { A.li.forEach(function (x, i) { var o = typeof on === 'function' ? on(i) : i <= n; if (o && !x.classList.contains('on')) anim(x.firstElementChild, [{ transform: 'scale(.3)' }, { transform: 'scale(1.35)', offset: .55 }, { transform: 'none' }], { duration: 460 }); x.classList.toggle('on', o); x.classList.toggle('pl-now', i === (cur == null ? n : cur)); }); },
      /* runs fn every frame while the toy is on screen; fn returns false when nothing moves any more */
      loop: function (fn) {
        var raf = 0, last = 0, want = false;
        function f(t) { raf = 0; if (!vis || d.hidden) return; var dt = Math.min(34, t - (last || t - 16)) / 1000; last = t; if (fn(dt, t / 1000) === false) { want = false; last = 0; } else raf = requestAnimationFrame(f); }
        function go() { want = true; if (!raf && vis) { last = 0; raf = requestAnimationFrame(f); } }
        jobs.push(function () { if (want) go(); }); return go;
      },
      seen: function (f) { seenF = f; },
      at: function (e) { var b = st.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; },
      drag: function (n, down, move, up) {
        n.addEventListener('pointerdown', function (e) {
          if (e.button) return; var p = A.at(e); if (down(p, e) === false) return; try { n.setPointerCapture(e.pointerId); } catch (x) {}
          function mv(x) { if (x.pointerId === e.pointerId) move(A.at(x), x); } function end(x) { if (x.pointerId !== e.pointerId) return; n.removeEventListener('pointermove', mv); n.removeEventListener('pointerup', end); n.removeEventListener('pointercancel', end); up(A.at(x), x); }
          n.addEventListener('pointermove', mv); n.addEventListener('pointerup', end); n.addEventListener('pointercancel', end);
        });
      }
    };
    if (!TOY[kind]) return; r.classList.add('live'); var build = TOY[kind](A);
    if (A.btn) A.btn.hidden = false; var c = q('[data-pl-chips]'); if (c) c.hidden = false;
    function make() { A.W = st.clientWidth; A.H = st.clientHeight; st.textContent = ''; build(A.W, A.H); jobs.forEach(function (j) { j(); }); }
    var made = false;
    r.addEventListener('click', function () { if (!made) { made = true; make(); } }, true);   /* pressed before it was drawn */
    new IntersectionObserver(function (e) { e = e[e.length - 1]; vis = e.isIntersecting; if (vis && !made) { made = true; make(); } if (vis) jobs.forEach(function (j) { j(); }); if (seenF && e.intersectionRatio > .55) { var f = seenF; seenF = null; f(); } }, { threshold: [0, .6], rootMargin: '60px 0px' }).observe(st);
    d.addEventListener('visibilitychange', function () { if (!d.hidden) jobs.forEach(function (j) { j(); }); });
    var wait; w.addEventListener('resize', function () { clearTimeout(wait); wait = setTimeout(function () { if (made && st.clientWidth !== A.W) make(); }, 180); });
  }

  /* ---------- 1. Dominoes: seven working days, then the gate at day eight ---------- */
  TOY.domino = function (A) {
    var T = A.data('say'), D = [], gate, run = 0, down = false, push = A.btn.textContent, p, t;
    function reset() { run++; down = false; A.btn.textContent = push; gate.classList.remove('on'); D.slice().reverse().forEach(function (x, i) { x.r = 0; x.n.classList.remove('on'); x.a && x.a.cancel(); x.a = anim(x.n, [{ transform: 'rotate(' + x.end + 'deg)' }, { transform: 'none' }], { duration: 520, delay: i * 60, easing: BACK }); x.n.style.transform = ''; }); A.mark(-1); }
    function go() {
      if (down) return reset(); down = true; var me = ++run, step = 430; A.btn.textContent = T[3];
      D.forEach(function (x, i) {
        x.a && x.a.cancel(); x.n.style.transform = 'rotate(' + x.end + 'deg)';
        x.a = anim(x.n, [{ transform: 'none', easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'rotate(' + x.hit + 'deg)', offset: .5, easing: 'cubic-bezier(.2,.4,.5,1)' }, { transform: 'rotate(' + x.end + 'deg)' }], { duration: step * 2, delay: i * step });
        later(i * step + step, function () { if (me !== run) return; x.n.classList.add('on'); var k = i < 2 ? 0 : 1; A.mark(k); A.say(fill(T[0], { n: i + 1 }), A.li[k].querySelector('span').textContent, true); });
      });
      later(D.length * step + 60, function () { if (me !== run) return; gate.classList.add('on'); anim(gate, [{ transform: 'none' }, { transform: 'translateX(12px) rotate(3deg)' }, { transform: 'translateX(-6px) rotate(-1.5deg)' }, { transform: 'none' }], { duration: 620 }); burst(A.st, gate.offsetLeft + gate.offsetWidth / 2, gate.offsetTop + gate.offsetHeight / 2, HUE[0]); A.mark(2); A.say(T[1], T[2]); });
    }
    A.btn.addEventListener('click', go); A.st.addEventListener('click', go);
    return function (W, H) {
      run++; down = false; A.btn.textContent = push; D = []; p = Math.min((W - 44) / 9.1, 92); t = p * .3; var base = H - 54, x0 = (W - p * 9.1) / 2 + 6, i;
      el('div', 'dm-floor', A.st).style.top = base + 'px';
      for (i = 0; i < 7; i++) { var h = Math.min(H * .74, p * (1.7 + i * .29)), n = el('div', 'dm', A.st); n.style.cssText = 'left:' + (x0 + i * p) + 'px;top:' + (base - h) + 'px;width:' + t + 'px;height:' + h + 'px;--c:' + HUE[(i * 3) % 5]; el('b', '', n, i + 1); D.push({ n: n, h: h, x: x0 + i * p + t }); }
      gate = el('div', 'dm-gate', A.st); var gh = Math.min(H * .8, p * 4); gate.style.cssText = 'left:' + (x0 + 7 * p) + 'px;top:' + (base - gh) + 'px;width:' + p * 1.75 + 'px;height:' + gh + 'px'; el('b', '', gate, 8);
      /* how far each one can fall before it rests on the next */
      function rest(a, bx, ang) { for (var k = 0; k < 88; k++) { var q = k * Math.PI / 180, X = a.x + a.h * Math.sin(q), Y = a.h * Math.cos(q), c = Math.cos(ang), s = Math.sin(ang), fx = bx - t * c, fy = t * s; if ((X - fx) * -c + (Y - fy) * s <= 0) return k; } return 88; }
      for (i = 6; i >= 0; i--) { var nx = D[i + 1]; D[i].end = nx ? rest(D[i], nx.x, nx.end * Math.PI / 180) : rest(D[i], x0 + 7 * p + t, 0); D[i].hit = nx ? rest(D[i], nx.x, 0) : D[i].end * .9; }
      if (!calm) D.forEach(function (x, i) { anim(x.n, [{ transform: 'translateY(-' + (H * .9) + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: i * 70, easing: 'cubic-bezier(.3,1.3,.5,1)' }); });
    };
  };

  /* ---------- 2. Scale: one month of credits against the chosen work ---------- */
  TOY.scale = function (A) {
    var T = A.data('say'), cap = +A.r.dataset.cap, sum = 0, a = 0, v = 0, parts = null, wake = A.loop(tick), add = A.q('[data-pl-add]'), lines = A.q('[data-pl-lines]');
    function picked() { return A.chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }); }
    function goal() { return clamp((sum - cap) / cap, -1, .6) * .3; }
    function place() {
      if (!parts) return; var P = parts, c = Math.cos(a), s = Math.sin(a); P.beam.setAttribute('transform', 'rotate(' + a * 57.3 + ' ' + P.cx + ' ' + P.cy + ')');
      P.l.style.transform = 'translate(' + (P.cx - P.L * c - P.pw / 2) + 'px,' + (P.cy - P.L * s) + 'px) rotate(' + (-v * 5) + 'deg)'; P.rr.style.transform = 'translate(' + (P.cx + P.L * c - P.pw / 2) + 'px,' + (P.cy + P.L * s) + 'px) rotate(' + (-v * 5) + 'deg)';
    }
    function tick(dt) { var g = goal(); v += ((g - a) * 30 - v * 3.1) * dt; a += v * dt; if (Math.abs(g - a) < .0006 && Math.abs(v) < .002) { a = g; v = 0; place(); return false; } place(); }
    function show(first) {
      var on = picked(); sum = on.reduce(function (n, c) { return n + +c.dataset.cr; }, 0); lines.textContent = '';
      on.forEach(function (c) { var li = el('li', '', lines); li.dataset.pod = c.dataset.pod; el('i', '', li); el('span', '', li, c.querySelector('span').textContent); el('b', '', li, c.dataset.cr); });
      A.q('[data-pl-sum]').hidden = !sum; add.hidden = !sum || typeof QC_LIST === 'undefined' || !QC_LIST; A.q('[data-pl-n]').textContent = sum; A.q('[data-pl-fill]').style.setProperty('--v', Math.min(1, sum / cap)); A.r.classList.toggle('over', sum > cap);
      if (!first || sum) A.say(sum ? T[0] : T[4], !sum ? T[5] : sum < cap ? fill(T[1], { n: cap - sum }) : sum === cap ? T[2] : fill(T[3], { n: sum - cap }));
      if (parts) {
        var keep = {}, x = 0, y = 0; on.forEach(function (c) {
          var id = c.dataset.id, b = parts.B[id], bw = Math.min(parts.pw - 12, 22 + c.dataset.cr * parts.k); keep[id] = 1; if (x && x + bw > parts.pw - 8) { x = 0; y++; }
          if (!b) { b = parts.B[id] = el('i', 'sc-b', parts.pile, c.dataset.cr); b.style.background = POD[c.dataset.pod]; b.style.width = bw + 'px'; if (!first) { anim(b, [{ translate: '0 -' + (A.H * .55) + 'px', rotate: '-14deg' }, { translate: '0 0', rotate: '0deg' }], { duration: 460, easing: 'cubic-bezier(.5,0,1,.7)' }); later(430, function () { v += .25 + c.dataset.cr * .02; wake(); }); } }
          b.style.transform = 'translate(' + (6 + x) + 'px,' + (-y * 27) + 'px)'; x += bw + 4;
        });
        Object.keys(parts.B).forEach(function (id) { if (!keep[id]) { var b = parts.B[id]; delete parts.B[id]; if (calm) b.remove(); else b.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '40px -90px', rotate: '30deg' }], { duration: 340, easing: 'ease-in', fill: 'both' }).onfinish = function () { b.remove(); }; } });
      }
      if (calm) { a = goal(); v = 0; place(); } else wake();
    }
    A.chips.forEach(function (c) { c.addEventListener('click', function () { c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')); show(); }); });
    A.btn.addEventListener('click', function () { A.chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); }); show(); });
    add.addEventListener('click', function () { QC_LIST.add(picked().map(function (c) { return +c.dataset.id; })); });
    A.seen(function () { if (!sum && !calm) A.chips.slice(0, 2).forEach(function (c, i) { later(500 + i * 650, function () { if (c.getAttribute('aria-pressed') !== 'true') c.click(); }); }); });
    return function (W, H) {
      var L = Math.min(W * .31, 270), pw = Math.min(W * .36, 230), cx = W / 2, cy = H * .17, rope = H * .47, s = sv('svg', { width: W, height: H, 'aria-hidden': 'true' }, A.st);
      sv('path', { d: 'M' + (cx - 7) + ' ' + cy + 'h14l9 ' + (H - cy - 44) + 'h-32z', fill: '#2E2E32' }, s); sv('rect', { x: cx - 78, y: H - 48, width: 156, height: 14, rx: 7, fill: '#3B3B40' }, s);
      var bm = sv('g', {}, s); sv('path', { d: 'M' + (cx - L - 8) + ' ' + cy + 'Q' + cx + ' ' + (cy - 26) + ' ' + (cx + L + 8) + ' ' + cy + 'Q' + cx + ' ' + (cy + 4) + ' ' + (cx - L - 8) + ' ' + cy, fill: '#C9911A' }, bm); sv('circle', { cx: cx, cy: cy - 8, r: 13, fill: '#F2D582' }, s);
      parts = { beam: bm, cx: cx, cy: cy, L: L, pw: pw, k: Math.min(2.5, pw / 62), B: {} };
      ['l', 'rr'].forEach(function (k) { var g = parts[k] = el('div', 'sc-pan', A.st); g.style.width = pw + 'px'; g.style.height = rope + 'px'; var u = sv('svg', { width: pw, height: rope + 18, 'aria-hidden': 'true' }, g); sv('path', { d: 'M' + pw / 2 + ' 0L4 ' + rope + 'M' + pw / 2 + ' 0L' + (pw - 4) + ' ' + rope, stroke: '#5a5a60', 'stroke-width': 1.6, fill: 'none' }, u); sv('path', { d: 'M0 ' + rope + 'h' + pw + 'q-8 17-34 17H34Q8 ' + (rope + 17) + ' 0 ' + rope, fill: '#3B3B40' }, u); });
      var wt = el('div', 'sc-w', parts.l, cap); wt.style.bottom = '0'; parts.pile = el('div', 'sc-pile', parts.rr); if (!sum) a = -.3; show(true); place();
    };
  };

  /* ---------- 3. Flip board ---------- */
  TOY.flap = function (A) {
    var R = A.data('rows'), T = A.data('say'), cur = +A.r.dataset.first, rows = [], CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', tm = 0, act = A.r.querySelector('.pl-act');
    var go = el('a', 'btn btn-ghost', act), base = d.querySelector('a.brand'); base = base ? base.getAttribute('href').replace(/\/$/, '') : '';
    function lay(s, cols, n) { var out = [''], k = 0; s.toUpperCase().split(' ').forEach(function (x) { if (out[k] && (out[k] + ' ' + x).length > cols && k < n - 1) out[++k] = ''; out[k] += (out[k] ? ' ' : '') + x; }); while (out.length < n) out.push(''); return out.map(function (x) { return (x + new Array(cols + 1).join(' ')).slice(0, cols); }).join(''); }
    function show(fast) {
      var x = R[cur], me = ++tm, todo = [];
      A.chips.forEach(function (c, i) { c.setAttribute('aria-pressed', String(i === cur)); }); go.href = base + x.u; go.textContent = x.n; A.say(x.n, x.d);
      rows.forEach(function (row, i) { var q = x.r[i] || ['', '', ''], txt = lay(q[0], row.cols, row.n) + (q[1] === '' ? '  ' : (' ' + q[1]).slice(-2)) + q[2]; row.c.forEach(function (c, k) { var g = txt[k] || ' '; if (c.t === g && !fast) return; c.t = g; c.left = calm ? 0 : 3 + (Math.random() * 5 | 0) + (k / 5 | 0) + i * 3; todo.push(c); }); });
      A.li.forEach(function (li, i) { var q = x.r[i]; li.hidden = !q; if (!q) return; li.querySelector('b').textContent = q[0]; li.querySelector('span').textContent = fill(T[3], { n: q[1] }) + ', ' + fill(q[2] > 1 ? T[5] : T[4], { n: q[2] }); }); A.mark(9);
      (function step() { if (me !== tm) return; todo = todo.filter(function (c) { if (c.left > 0) { c.left--; if (c.left < 6) c.n.textContent = CH[Math.random() * 36 | 0]; if (c.left % 3 === 0) c.n.style.transform = 'scaleY(.35)'; else c.n.style.transform = ''; return true; } c.n.textContent = c.t; c.n.style.transform = ''; return false; }); if (todo.length) setTimeout(step, 52); })();
    }
    A.chips.forEach(function (c, i) { c.addEventListener('click', function () { cur = i; show(); }); });
    return function (W) {
      var small = W < 620, n = small ? 2 : 1, cols = small ? 17 : 30, hd = el('div', 'fl-h', A.st); el('span', '', hd, T[0]); el('span', '', hd, T[1]); el('span', '', hd, T[2]); rows = [];
      A.st.style.setProperty('--fc', cols);
      for (var i = 0; i < 5; i++) { var row = el('div', 'fl-r', A.st), o = { cols: cols, n: n, c: [] }; row.setAttribute('aria-hidden', 'true'); [cols * n, 2, 1].forEach(function (m, g) { var b = el('div', 'fl-g g' + g, row); for (var k = 0; k < m; k++) { var f = el('span', 'fl-c', b); o.c.push({ n: el('b', '', f, ' '), t: ' ' }); } }); rows.push(o); }
      show(true);
    };
  };

  /* ---------- 4. Idea machine: three reels and a lever ---------- */
  TOY.slot = function (A) {
    var D = A.data('reels'), T = A.data('say'), sets = [D.who, D.what.map(function (x) { return x[0]; }), D.why], at = [0, 0, 0], reels = [], busy = false, arm, last = null, add = A.q('[data-pl-add]'), RH = 84;
    function pos(k, i) { return 'translateY(' + (-i * RH) + 'px)'; }
    function done() {
      busy = false; var x = D.what[at[1]], f = A.q('[data-pl-facts]'); last = x; f.hidden = false; [x[1], x[2], x[3]].forEach(function (v, i) { f.querySelectorAll('dd')[i].textContent = v; });
      A.say(x[0], fill(T[0], { a: D.who[at[0]] }) + '. ' + fill(T[1], { b: D.why[at[2]] })); add.hidden = typeof QC_LIST === 'undefined' || !QC_LIST; anim(A.q('.pl-card'), [{ transform: 'translateY(-14px)' }, { transform: 'none' }], { duration: 420, easing: 'steps(7,end)' });
      reels.forEach(function (r) { r.box.classList.add('win'); });
    }
    function pull() {
      if (busy || !reels.length) return; busy = true;
      if (arm) anim(arm, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(74deg)', offset: .3 }, { transform: 'rotate(-7deg)', offset: .72 }, { transform: 'rotate(0deg)' }], { duration: 820 });
      reels.forEach(function (r, k) {
        var n = sets[k].length, to; do { to = Math.random() * n | 0; } while (to === at[k] && n > 1); var from = at[k]; at[k] = to; r.box.classList.remove('win'); r.s.style.transform = pos(k, to + n);
        anim(r.s, [{ transform: pos(k, from + n * 4), filter: 'blur(0px)' }, { filter: 'blur(3px)', offset: .25 }, { filter: 'blur(0px)', offset: .8 }, { transform: pos(k, to + n), filter: 'blur(0px)' }], { duration: 1300 + k * 480, delay: 160, easing: 'cubic-bezier(.25,.6,.2,1.03)' });
      });
      later(2500, done);
    }
    A.btn.addEventListener('click', pull); add.addEventListener('click', function () { if (last) { QC_LIST.add([last[4]]); A.q('[data-pl-say]').textContent = T[5]; } }); A.seen(function () { later(500, function () { if (!last) pull(); }); });
    return function (W, H) {
      busy = false; reels = []; var m = el('div', 'sl-m', A.st), win = el('div', 'sl-w', m); win.setAttribute('aria-hidden', 'true');
      sets.forEach(function (s, k) { var b = el('div', 'sl-r', win), t = el('div', 'sl-s', b); for (var c = 0; c < 6; c++) s.forEach(function (x) { el('span', '', t, x); }); t.style.transform = pos(k, at[k] + s.length); reels.push({ box: b, s: t }); });
      el('i', 'sl-line', win); var lv = el('div', 'sl-lv', m); arm = el('div', 'sl-arm', lv); el('i', '', arm); var y0 = 0;
      A.drag(lv, function (p, e) { if (busy) return false; y0 = p.y; e.preventDefault(); }, function (p) { arm.style.transform = 'rotate(' + clamp((p.y - y0) * .55, 0, 74) + 'deg)'; }, function (p) { arm.style.transform = ''; if (p.y - y0 > 50 || Math.abs(p.y - y0) < 5) pull(); });
    };
  };

  /* ---------- 5. Magnifying glass: five mistakes in a poster ---------- */
  TOY.lens = function (A) {
    var T = A.data('say'), found = {}, SP = [[330, 128], [250, 206], [92, 62], [270, 326], [152, 432]], a, b, ring, k = 1, off = [0, 0], pins = [], hint = A.btn.textContent, x = .5, y = .4, tx = .5, ty = .4, wake = A.loop(function (dt) { var f = 1 - Math.pow(.0006, dt); x += (tx - x) * f; y += (ty - y) * f; put(); if (Math.abs(tx - x) + Math.abs(ty - y) < .0015) return false; });
    function art(fix) {
      var g = '<svg viewBox="0 0 800 520" aria-hidden="true" focusable="false"><rect width="800" height="520" fill="#FBF7EC"/><rect x="500" width="300" height="520" fill="#F2B84B"/><circle cx="650" cy="250" r="104" fill="#FBF7EC"/><path d="M596 214h92v62a34 34 0 0 1-34 34h-24a34 34 0 0 1-34-34z" fill="#A87612"/><path d="M688 228h16a22 22 0 0 1 0 44h-16" fill="none" stroke="#A87612" stroke-width="11"/><path d="M622 196c-8-13 8-19 0-32M646 196c-8-13 8-19 0-32M670 196c-8-13 8-19 0-32" fill="none" stroke="#45423C" stroke-width="5" stroke-linecap="round"/>'
        + '<g transform="translate(48 40) scale(' + (fix ? 1 : 1.75) + ' ' + (fix ? 1 : .72) + ')"><circle cx="22" cy="22" r="21" fill="#08080A"/><circle cx="22" cy="22" r="9" fill="#F2B84B"/></g><g font-family="Urbanist,Noto Sans,sans-serif" font-weight="900" fill="#08080A"><text x="48" y="146" font-size="56" letter-spacing="-2">Grand ' + (fix ? 'opening' : 'openning') + '</text></g><g font-family="Noto Sans,sans-serif" fill="#08080A"><text x="48" y="216" font-size="28" font-weight="600">' + (fix ? 'Sunday' : 'Saturday') + ', 14 March 2027</text><text x="48" y="262" font-size="21" fill="#45423C">Fresh coffee, warm bread, good company.</text><text x="48" y="332" font-size="19" fill="' + (fix ? '#08080A' : '#E3DCC8') + '">The first fifty guests get a free cup. Open from 8 am.</text></g><rect x="48" y="396" width="' + (fix ? 236 : 206) + '" height="66" rx="33" fill="#08080A"/><text x="' + (fix ? 166 : 151) + '" y="437" text-anchor="middle" font-family="Noto Sans,sans-serif" font-size="21" font-weight="600" fill="#F3F1EA">' + (fix ? 'Get directions' : 'Click here') + '</text>';
      if (fix) g += '<g fill="none" stroke="#C2410C" stroke-width="4" stroke-linecap="round"><path d="M206 160c60 8 160 8 214 0M48 228c30 5 70 5 100 0M48 344c120 7 330 7 440 0"/><ellipse cx="70" cy="62" rx="42" ry="36"/><rect x="40" y="388" width="252" height="82" rx="41"/></g>';
      return g + '</svg>';
    }
    function put() {
      if (!a) return; var X = x * A.W, Y = y * A.H, R = Math.min(96, A.W * .17), z = 1.42; b.style.transformOrigin = X + 'px ' + Y + 'px'; b.style.transform = 'scale(' + z + ')'; b.style.clipPath = 'circle(' + R / z + 'px at ' + X + 'px ' + Y + 'px)'; ring.style.width = ring.style.height = R * 2 + 'px'; ring.style.transform = 'translate(' + (X - R) + 'px,' + (Y - R) + 'px)';
      SP.forEach(function (s, i) { if (!found[i] && Math.hypot(s[0] * k + off[0] - X, s[1] * k + off[1] - Y) < R * .62) hit(i); });
    }
    function hit(i) { found[i] = 1; var n = Object.keys(found).length; pins[i].classList.add('on'); burst(A.st, SP[i][0] * k + off[0], SP[i][1] * k + off[1], '#C2410C'); A.mark(0, function (j) { return found[j]; }, i); A.say(n < 5 ? fill(T[0], { n: n }) : T[2], n < 5 ? A.li[i].querySelector('span').textContent : T[3]); if (n === 5) A.btn.textContent = T[4]; }
    function go(p) { tx = clamp(p.x / A.W, 0, 1); ty = clamp(p.y / A.H, 0, 1); if (calm) { x = tx; y = ty; put(); } else wake(); }
    A.st.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') go(A.at(e)); }); A.drag(A.st, function (p) { go(p); }, go, function () {});
    A.btn.addEventListener('click', function () { var n = [0, 1, 2, 3, 4].filter(function (i) { return !found[i]; })[0]; if (n == null) { found = {}; pins.forEach(function (p) { p.classList.remove('on'); }); A.mark(-1); A.btn.textContent = hint; A.say(fill(T[0], { n: 0 }), T[1]); tx = .8; ty = .5; wake(); return; } go({ x: SP[n][0] * k + off[0], y: SP[n][1] * k + off[1] }); });
    return function (W, H) {
      a = el('div', 'ln-a', A.st); a.innerHTML = art(false); b = el('div', 'ln-b', A.st); b.innerHTML = art(true); k = Math.min(W / 800, H / 520); off = [(W - 800 * k) / 2, (H - 520 * k) / 2]; pins = SP.map(function (s, i) { var p = el('i', 'ln-p' + (found[i] ? ' on' : ''), A.st, '✓'); p.style.left = s[0] * k + off[0] + 'px'; p.style.top = s[1] * k + off[1] + 'px'; return p; });
      ring = el('div', 'ln-r', A.st); if (!Object.keys(found).length) { x = tx = .8; y = ty = .5; } put();
    };
  };

  /* ---------- 6. Crane: five parts of a page ---------- */
  TOY.crane = function (A) {
    var T = A.data('say'), ART = ['<i style="width:22%"></i><i style="width:14%"></i><i style="width:14%"></i>', '<u style="width:52%"></u><u class="g" style="width:24%"></u>', '<s></s><s></s><s></s>', '<i class="b" style="width:64%"></i><u class="g" style="width:20%"></u>', '<i class="d"></i><i style="width:12%"></i><i style="width:12%"></i><u class="g" style="width:15%"></u>'];
    var n = 0, cx = 0, y = 0, vy = 0, state = 'swing', B = [], rail, rope, cur, bw, bh, t0 = 0, X = 0, wake = A.loop(tick);
    function blk() { cur = el('div', 'cr-b c' + n, A.st); cur.style.width = bw + 'px'; cur.style.height = bh + 'px'; cur.innerHTML = '<em></em><span>' + ART[n] + '</span>'; cur.firstChild.textContent = A.li[n].querySelector('b').textContent; state = 'swing'; y = 62; vy = 0; }
    function put() { cur.style.transform = 'translate(' + (X - bw / 2) + 'px,' + y + 'px)' + (state === 'swing' ? ' rotate(' + (Math.cos(t0 * 1.9) * 3.2) + 'deg)' : ''); rail.style.transform = 'translateX(' + (state === 'swing' ? X : cx + Math.sin(t0 * 1.9) * A.W * .27) + 'px)'; }
    function ground() { return A.H - 30 - bh * (n + 1); }
    function tick(dt) {
      if (!cur) return false; t0 += dt;
      if (state === 'swing') X = cx + Math.sin(t0 * 1.9) * Math.min(A.W * .27, (A.W - bw) / 2 + (A.W > 620 ? 30 : -6));
      else if (state === 'fall') { vy += 2600 * dt; y += vy * dt; if (y >= ground()) { y = ground(); land(); return cur ? undefined : false; } }
      put();
    }
    function land() {
      var o = X - cx; put(); if (Math.abs(o) > bw * .5) { var g = cur; anim(g, [{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: (o > 0 ? 160 : -160) + 'px 120px', rotate: (o > 0 ? 70 : -70) + 'deg', opacity: 0 }], { duration: 560, easing: 'ease-in', fill: 'both' }); setTimeout(function () { g.remove(); }, 560); A.say(A.li[n].querySelector('b').textContent, T[0]); blk(); return; }
      B.push(cur); anim(cur, [{ scale: '1.06 .8' }, { scale: '.98 1.05', offset: .5 }, { scale: '1 1' }], { duration: 360 }); if (!calm) A.st.animate([{ translate: '0 0' }, { translate: '0 5px' }, { translate: '0 -2px' }, { translate: '0 0' }], { duration: 240 });
      A.mark(n); A.say(A.li[n].querySelector('b').textContent, A.li[n].querySelector('span').textContent); n++; if (n < 5) blk(); else { cur = null; end(); }
    }
    function end() {
      rail.classList.add('off'); A.btn.textContent = T[3];
      later(420, function () { B.forEach(function (b, i) { var m = b.style.transform, f = 'translate(' + (cx - bw / 2) + 'px,' + (A.H - 30 - bh * (i + 1)) + 'px)'; b.style.transform = f; anim(b, [{ transform: m }, { transform: f }], { duration: 620, delay: i * 60, easing: BACK }); b.classList.add('fin'); }); burst(A.st, cx, A.H / 2, HUE[2]); A.say(T[1], T[2]); });
    }
    function drop() { if (n >= 5) { n = 0; B.forEach(function (b, i) { anim(b, [{ opacity: 1 }, { opacity: 0, translate: '0 60px' }], { duration: 260, delay: (4 - i) * 40, fill: 'both' }); setTimeout(function () { b.remove(); }, calm ? 0 : 460); }); B = []; A.btn.textContent = T[4]; A.mark(-1); rail.classList.remove('off'); blk(); wake(); return; } if (state !== 'swing') return; if (calm) { X = cx; y = ground(); state = 'fall'; land(); if (cur) put(); return; } state = 'fall'; vy = 60; wake(); }
    A.btn.addEventListener('click', drop); A.st.addEventListener('click', drop);
    return function (W, H) { n = 0; B = []; cx = W / 2; bw = Math.min(W * .62, 400); bh = Math.min(68, (H - 160) / 5); X = cx; el('div', 'cr-top', A.st); rail = el('div', 'cr-rail', A.st); rope = el('i', '', rail); el('div', 'cr-floor', A.st); A.mark(-1); A.btn.textContent = T[4]; blk(); put(); if (!calm) wake(); };
  };

  /* ---------- 7. A phone to turn in your hand ---------- */
  TOY.phone = function (A) {
    var SC = ['<svg viewBox="0 0 200 400"><rect width="200" height="400" fill="#F7F3E8"/><g fill="none" stroke="#4A463D" stroke-width="2.6" stroke-linecap="round"><path d="M22 58l90-2M22 74l60 1M20 96l160-3 2 110-161 2zM20 96l161 108M181 94L22 205M22 230l70-1 1 60-70 1zM108 230l72-2 1 61-72 1zM24 318l152-2 2 38-153 2z"/><path d="M150 262c20 10 24 40 6 58M150 308l5 14 12-8" stroke="#C2410C"/></g></svg>',
      '<svg viewBox="0 0 200 400"><rect width="200" height="400" fill="#FBF7EC"/><rect x="20" y="92" width="160" height="112" rx="16" fill="#F2B84B"/><circle cx="140" cy="140" r="26" fill="#FBF7EC"/><path d="M20 188l48-44 40 36 24-18 48 40v2H20z" fill="#A87612"/><text x="20" y="66" font-family="Urbanist,sans-serif" font-size="26" font-weight="900" fill="#08080A">Find a table</text><rect x="20" y="224" width="74" height="66" rx="14" fill="#7FE3D4"/><rect x="106" y="224" width="74" height="66" rx="14" fill="#A8B4FF"/><rect x="20" y="316" width="160" height="42" rx="21" fill="#08080A"/><text x="100" y="343" text-anchor="middle" font-family="Noto Sans,sans-serif" font-size="15" font-weight="600" fill="#F3F1EA">Book for two</text></svg>',
      '<svg viewBox="0 0 200 400" class="ph-go"><rect width="200" height="400" fill="#151517"/><text x="20" y="66" font-family="Urbanist,sans-serif" font-size="26" font-weight="900" fill="#F3F1EA">Tonight, 8 pm</text><g class="s1"><rect x="20" y="92" width="160" height="82" rx="16" fill="#F2D582"/></g><g class="s2"><rect x="20" y="186" width="160" height="82" rx="16" fill="#FFA477"/></g><g class="s3"><rect x="20" y="280" width="160" height="82" rx="16" fill="#7FE3D4"/></g></svg>',
      '<svg viewBox="0 0 200 400"><rect width="200" height="400" fill="#FBF7EC"/><text x="20" y="66" font-family="Urbanist,sans-serif" font-size="26" font-weight="900" fill="#08080A">Find a table</text><rect x="20" y="92" width="160" height="112" rx="16" fill="#E9E1CE"/><rect x="20" y="224" width="74" height="66" rx="14" fill="#E9E1CE"/><rect x="106" y="224" width="74" height="66" rx="14" fill="#E9E1CE"/><rect x="20" y="316" width="160" height="42" rx="21" fill="#45423C"/><g class="ph-heat"><circle cx="100" cy="336" r="34" fill="#F2B84B" opacity=".75"/><circle cx="60" cy="256" r="26" fill="#FFA477" opacity=".7"/><circle cx="142" cy="140" r="18" fill="#7FE3D4" opacity=".8"/></g></svg>'];
    var ry = -26, rx = 8, vy = 0, vx = 0, body, scr, cur = 0, hold = false, spin = 0, wake = A.loop(function (dt, t) {
      if (spin) { var s = Math.min(spin, 760 * dt); spin -= s; ry += s; if (spin < 1) spin = 0; } else if (!hold) { ry += vy * dt; rx += vx * dt; vy *= Math.pow(.12, dt); vx *= Math.pow(.05, dt); if (Math.abs(vy) < 26) { var home = Math.round(ry / 360) * 360 + Math.sin(t * .8) * 24; ry += (home - ry) * Math.min(1, dt * 2.2); } rx += (6 + Math.sin(t * .6) * 4 - rx) * Math.min(1, dt * 1.4); } put();
    });
    function put() { body.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)'; }
    function pick(i) { cur = i; A.chips.forEach(function (c, k) { c.setAttribute('aria-pressed', String(k === i)); }); A.mark(i); A.say(A.li[i].querySelector('b').textContent, A.li[i].querySelector('span').textContent); if (calm) { scr.innerHTML = SC[i]; return; } ry = ((ry % 360) + 360) % 360; if (ry > 180) ry -= 360; spin = 360; wake(); setTimeout(function () { scr.innerHTML = SC[cur]; }, 230); }
    A.chips.forEach(function (c, i) { c.addEventListener('click', function () { pick(i); }); }); A.btn.addEventListener('click', function () { pick((cur + 1) % 4); });
    var lx, ly, lt; A.drag(A.st, function (p, e) { hold = true; spin = 0; lx = p.x; ly = p.y; lt = e.timeStamp; vy = vx = 0; }, function (p, e) { var dt = Math.max(8, e.timeStamp - lt) / 1000; ry += (p.x - lx) * .55; rx = clamp(rx - (p.y - ly) * .3, -40, 40); vy = clamp((p.x - lx) * .55 / dt, -900, 900); vx = 0; lx = p.x; ly = p.y; lt = e.timeStamp; if (calm) put(); }, function () { hold = false; if (!calm) wake(); });
    return function (W, H) {
      var h = Math.min(H * .86, 410), ww = h / 2, sc = el('div', 'ph-sc', A.st); body = el('div', 'ph', sc); body.style.width = ww + 'px'; body.style.height = h + 'px'; el('div', 'ph-sh', A.st);
      for (var i = 0; i < 9; i++) { var l = el('i', 'ph-e', body); l.style.transform = 'translateZ(' + (i * 2 - 8) + 'px)'; }
      var f = el('div', 'ph-f', body); scr = el('div', 'ph-s', f); scr.innerHTML = SC[cur]; var b = el('div', 'ph-b', body); b.innerHTML = '<i></i><i></i>'; A.mark(cur); put(); if (!calm) wake();
    };
  };

  /* ---------- 8. Fog over a market map ---------- */
  TOY.fog = function (A) {
    var T = A.data('say'), P = [[.2, .28], [.48, .56], [.3, .74], [.63, .24], [.83, .66]], got = {}, g, cv, pins = [], last = null, auto = 0;
    function haze() {
      cv.width = A.W; cv.height = A.H; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#8b8a86'; g.fillRect(0, 0, A.W, A.H);
      for (var i = 0; i < 90; i++) { var x = Math.random() * A.W, y = Math.random() * A.H, r = 50 + Math.random() * 130, q = g.createRadialGradient(x, y, 0, x, y, r), c = i % 2 ? '190,188,182' : '96,95,93'; q.addColorStop(0, 'rgba(' + c + ',.34)'); q.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
      g.globalCompositeOperation = 'destination-out';
    }
    function dab(x, y) { var R = Math.max(46, A.W * .085), q = g.createRadialGradient(x, y, R * .2, x, y, R); q.addColorStop(0, 'rgba(0,0,0,.95)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, R, 0, 6.3); g.fill(); P.forEach(function (p, i) { if (!got[i] && Math.hypot(p[0] * A.W - x, p[1] * A.H - y) < R * .72) hit(i); }); }
    function wipe(p) { var a = last || p, n = Math.max(1, Math.ceil(Math.hypot(p.x - a.x, p.y - a.y) / 16)); for (var i = 1; i <= n; i++) dab(a.x + (p.x - a.x) * i / n, a.y + (p.y - a.y) * i / n); last = p; }
    function hit(i) { got[i] = 1; var n = Object.keys(got).length; pins[i].classList.add('on'); burst(A.st, P[i][0] * A.W, P[i][1] * A.H, HUE[i]); A.mark(0, function (j) { return got[j]; }, i); if (n < 5) A.say(A.li[i].querySelector('b').textContent, A.li[i].querySelector('span').textContent); else { A.say(T[2], T[3]); A.btn.textContent = T[4]; if (!calm) cv.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: 'forwards' }); else cv.style.opacity = 0; } }
    var sweep = A.loop(function (dt) { auto += dt * .62; var u = Math.min(1, auto), y = .14 + u * .76, x = .5 + .43 * Math.sin(u * 21); wipe({ x: x * A.W, y: y * A.H }); if (u >= 1) { auto = 0; last = null; P.forEach(function (p, i) { if (!got[i]) dab(p[0] * A.W, p[1] * A.H); }); return false; } });
    function reset() { got = {}; last = null; auto = 0; cv.getAnimations().forEach(function (a) { a.cancel(); }); cv.style.opacity = ''; pins.forEach(function (p) { p.classList.remove('on'); }); haze(); anim(cv, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 }); A.mark(-1); A.btn.textContent = T[5]; A.say(fill(T[0], { n: 0 }), T[1]); }
    A.btn.addEventListener('click', function () { if (Object.keys(got).length === 5) reset(); else if (calm) P.forEach(function (p) { dab(p[0] * A.W, p[1] * A.H); }); else { last = null; sweep(); } });
    A.st.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !auto) wipe(A.at(e)); }); A.st.addEventListener('pointerleave', function () { if (!auto) last = null; }); A.drag(A.st, function (p) { last = p; wipe(p); }, function (p) { wipe(p); }, function () { last = null; });
    return function (W, H) {
      var s = sv('svg', { viewBox: '0 0 800 470', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, A.st), i; s.setAttribute('class', 'fg-map'); sv('rect', { width: 800, height: 470, fill: '#151517' }, s);
      for (i = 1; i < 10; i++) sv('path', { d: 'M' + i * 80 + ' 0V470M0 ' + i * 52 + 'H800', stroke: 'rgba(243,241,234,.06)' }, s);
      [[160, 132, 70, 0], [384, 263, 0, 1], [240, 348, 54, 2], [504, 113, 48, 3]].forEach(function (c) { for (i = 0; i < 4; i++) if (c[2]) sv('ellipse', { cx: c[0], cy: c[1], rx: c[2] * (1 + i * .36), ry: c[2] * (.7 + i * .25), fill: i ? 'none' : HUE[c[3]], 'fill-opacity': .3, stroke: HUE[c[3]], 'stroke-opacity': .5 - i * .1 }, s); });
      sv('path', { d: 'M40 430C200 380 330 300 420 240S640 80 770 40', stroke: HUE[1], 'stroke-width': 3, 'stroke-dasharray': '2 10', 'stroke-linecap': 'round', fill: 'none' }, s); [[210, 330], [226, 362], [262, 340], [270, 372], [198, 356], [246, 318]].forEach(function (c) { sv('circle', { cx: c[0], cy: c[1], r: 8, fill: HUE[2] }, s); });
      sv('circle', { cx: 664, cy: 310, r: 62, fill: 'none', stroke: '#F2D582', 'stroke-width': 3, 'stroke-dasharray': '10 9' }, s);
      cv = el('canvas', 'fg-c', A.st); g = cv.getContext('2d'); pins = P.map(function (p, i) { var n = el('div', 'fg-p' + (got[i] ? ' on' : ''), A.st, A.li[i].querySelector('b').textContent); n.style.left = p[0] * 100 + '%'; n.style.top = p[1] * 100 + '%'; n.style.setProperty('--c', HUE[i]); return n; }); if (Object.keys(got).length < 5) haze();
    };
  };

  /* ---------- 9. Cables ---------- */
  TOY.cables = function (A) {
    var T = A.data('say'), PR = A.data('pairs'), OR = A.data('order'), C = [], sel = null, hand = null, L = [], R = [], svg, rest = A.btn.textContent, wake = A.loop(tick);
    function done() { return C.filter(function (c) { return c.on; }).length; }
    function draw(c) { var dx = Math.max(24, Math.abs(c.x - c.x0) * .34), p = 'M' + c.x0 + ' ' + c.y0 + 'C' + (c.x0 + dx) + ' ' + (c.y0 + c.s * 1.2) + ' ' + (c.x - dx) + ' ' + (c.y + c.s * 1.2) + ' ' + c.x + ' ' + c.y; c.p.setAttribute('d', p); c.p2.setAttribute('d', p); c.pl.style.transform = 'translate(' + (c.x - 15) + 'px,' + (c.y - 15) + 'px)'; }
    function tick(dt) { var mv = false; C.forEach(function (c) { if (c !== hand) { c.vx += ((c.tx - c.x) * 190 - c.vx * 17) * dt; c.vy += ((c.ty - c.y) * 190 - c.vy * 17) * dt; c.x += c.vx * dt; c.y += c.vy * dt; } var g = clamp(120 - Math.hypot(c.x - c.x0, c.y - c.y0) * .22, 18, 90); c.vs += ((g - c.s) * 120 - c.vs * 6) * dt; c.s += c.vs * dt; draw(c); if (c === hand || Math.abs(c.vx) + Math.abs(c.vy) + Math.abs(c.vs) > 1.2 || Math.abs(c.tx - c.x) > .4) mv = true; }); return mv ? undefined : false; }
    function kick() { if (calm) { C.forEach(function (c) { c.x = c.tx; c.y = c.ty; c.s = 30; draw(c); }); } else wake(); }
    function home(c) { c.tx = c.x0 + Math.min(44, A.W * .07); c.ty = c.y0 + 30; }
    function join(i, j) {
      var c = C[i]; if (c.on) return; if (OR[j] !== i) { home(c); kick(); anim(R[j], [{ transform: 'none' }, { transform: 'translateX(9px)' }, { transform: 'translateX(-7px)' }, { transform: 'none' }], { duration: 320 }); A.say(fill(T[0], { n: done() }), T[1]); return; }
      c.on = true; c.tx = R[j].offsetLeft; c.ty = R[j].offsetTop + R[j].offsetHeight / 2; c.vs = 500; kick(); L[i].classList.add('on'); R[j].classList.add('on'); c.p2.classList.add('on'); burst(A.st, c.tx, c.ty, HUE[i]); A.mark(0, function (k) { return C[k].on; }, i);
      if (done() < 4) A.say(A.li[i].querySelector('b').textContent, A.li[i].querySelector('span').textContent); else { A.say(T[2], T[3]); A.btn.textContent = T[4]; }
    }
    function pick(i) { sel = i; L.forEach(function (n, k) { n.setAttribute('aria-pressed', String(k === i)); }); }
    A.btn.addEventListener('click', function () { if (done() === 4) { C.forEach(function (c, i) { c.on = false; home(c); c.p2.classList.remove('on'); L[i].classList.remove('on'); }); R.forEach(function (n) { n.classList.remove('on'); }); kick(); A.mark(0, function () { return false; }, -1); A.btn.textContent = rest; A.say(fill(T[0], { n: 0 }), A.q('.pl-hint').textContent); return; } var k = 0; C.forEach(function (c, i) { if (!c.on) later(k++ * 420, function () { join(i, OR.indexOf(i)); }); }); });
    return function (W, H) {
      var was = C.map(function (c) { return c.on; }), nw = Math.min(W * .34, 200), row = (H - 40) / 4, nh = Math.min(64, row - 14); C = []; L = []; R = []; svg = sv('svg', { width: W, height: H, 'aria-hidden': 'true' }, A.st); svg.setAttribute('class', 'cb-s');
      PR.forEach(function (p, i) { var n = el('button', 'cb-n l', A.st, p[0]); n.type = 'button'; n.style.cssText = 'left:0;top:' + (20 + i * row + (row - nh) / 2) + 'px;width:' + nw + 'px;height:' + nh + 'px;--c:' + HUE[i]; n.setAttribute('aria-pressed', 'false'); n.addEventListener('click', function () { pick(i); }); L.push(n); });
      OR.forEach(function (o, j) { var n = el('button', 'cb-n r', A.st, PR[o][1]); n.type = 'button'; n.style.cssText = 'left:' + (W - nw) + 'px;top:' + (20 + j * row + (row - nh) / 2) + 'px;width:' + nw + 'px;height:' + nh + 'px;--c:' + HUE[o]; n.addEventListener('click', function () { if (sel != null) { join(sel, j); pick(null); } }); R.push(n); });
      PR.forEach(function (p, i) {
        var y = 20 + i * row + row / 2, c = { x0: nw, y0: y, x: nw, y: y, vx: 0, vy: 0, s: 20, vs: 0, sx: 0, on: false }; c.p = sv('path', { fill: 'none', stroke: HUE[i], 'stroke-width': 6, 'stroke-linecap': 'round' }, svg); c.p2 = sv('path', { fill: 'none', stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg); c.p2.setAttribute('class', 'cb-f'); c.pl = el('div', 'cb-p', A.st); c.pl.style.setProperty('--c', HUE[i]); home(c); C.push(c);
        A.drag(c.pl, function (q, e) { if (c.on) return false; e.preventDefault(); hand = c; pick(i); wake(); }, function (q) { c.x = clamp(q.x, 0, W); c.y = clamp(q.y, 0, H); if (calm) draw(c); }, function (q) { hand = null; c.vx = c.vy = 0; var j = -1; R.forEach(function (n, k) { if (q.x > n.offsetLeft - 46 && q.y > n.offsetTop - 12 && q.y < n.offsetTop + n.offsetHeight + 12) j = k; }); if (j > -1) join(i, j); else { home(c); kick(); } pick(null); });
      });
      was.forEach(function (o, i) { if (o) join(i, OR.indexOf(i)); }); kick();
    };
  };

  /* ---------- 10. Cradle: five balls, five steps ---------- */
  TOY.cradle = function (A) {
    var N = 5, amp = 0, ph = 0, hold = 0, ang = 0, balls = [], top, len, r, x0, side = 0, step = -1, hits = 0, wake = A.loop(tick);
    function put() { balls.forEach(function (b, i) { var q = i === 0 && ang < 0 ? ang : i === N - 1 && ang > 0 ? ang : 0; b.g.setAttribute('transform', 'rotate(' + (-q * 57.3) + ' ' + b.x + ' ' + top + ')'); }); }
    function next() { step = (step + 1) % N; A.mark(step, null, step); A.li.forEach(function (x, i) { x.classList.toggle('on', i <= step); }); A.say(A.li[step].querySelector('b').textContent, A.li[step].querySelector('span').textContent, step < N - 1); balls.forEach(function (b, i) { b.c.classList.toggle('on', i === step); }); }
    function tick(dt) {
      if (hold) return false; ph += dt * 3.1; amp *= Math.pow(.965, dt); var o = ang; ang = -amp * Math.cos(ph) * (side || 1);
      if (o && ang && o < 0 !== ang < 0) { hits++; next(); balls.forEach(function (b, i) { anim(b.f, [{ opacity: 0 }, { opacity: .9, offset: .3 }, { opacity: 0 }], { duration: 260, delay: (ang > 0 ? i : N - 1 - i) * 34 }); }); }
      put(); if (hits > 9) amp *= Math.pow(.35, dt); if (amp < .012) { ang = 0; amp = 0; put(); return false; }
    }
    function swing(a, s) { amp = a; side = s || 1; ph = 0; ang = -a * side; hits = 0; wake(); }
    function calmGo() { next(); }
    A.btn.addEventListener('click', function () { if (calm) calmGo(); else { if (step === N - 1) step = -1; swing(.86); } }); A.seen(function () { if (!calm && step < 0) later(500, function () { if (!amp && !hold) swing(.8); }); });
    A.drag(A.st, function (p) { if (calm) return false; var i = Math.round((p.x - x0) / (2 * r)); if (ang < 0 && i < 1) i = 0; if (i > 0 && i < N - 1 || p.y < top) return false; hold = i <= 0 ? -1 : 1; }, function (p) { ang = hold < 0 ? clamp(Math.atan2(p.x - x0, Math.max(20, p.y - top)), -1.15, 0) : clamp(Math.atan2(p.x - x0 - (N - 1) * 2 * r, Math.max(20, p.y - top)), 0, 1.15); put(); }, function () { var h = hold; hold = 0; swing(Math.abs(ang), h < 0 ? 1 : -1); });
    return function (W, H) {
      r = Math.min(46, W / 16.5); len = Math.min(H * .56, W * .34 + 60); top = H * .1; x0 = W / 2 - (N - 1) * r; balls = []; var s = sv('svg', { width: W, height: H, 'aria-hidden': 'true' }, A.st), df = sv('defs', {}, s), i;
      HUE.forEach(function (h, i) { var g = sv('radialGradient', { id: 'cdg' + i, cx: .35, cy: .28, r: .85 }, df); sv('stop', { offset: 0, 'stop-color': '#fff' }, g); sv('stop', { offset: .35, 'stop-color': h }, g); sv('stop', { offset: 1, 'stop-color': '#3a3020' }, g); });
      sv('path', { d: 'M' + (x0 - r * 3.4) + ' ' + (H - 70) + 'V' + (top + 12) + 'q0-12 12-12H' + (x0 + r * 11.4 - 12) + 'q12 0 12 12V' + (H - 70), fill: 'none', stroke: '#3B3B40', 'stroke-width': 9, 'stroke-linecap': 'round' }, s);
      for (i = 0; i < N; i++) { var x = x0 + i * 2 * r, g = sv('g', {}, s); sv('path', { d: 'M' + x + ' ' + top + 'V' + (top + len), stroke: '#949088', 'stroke-width': 1.6 }, g); sv('circle', { cx: x, cy: top + len, r: r - .6, fill: 'url(#cdg' + i + ')' }, g); var f = sv('circle', { cx: x, cy: top + len, r: r - .6, fill: '#fff', opacity: 0 }, g), c = sv('circle', { cx: x, cy: top + len + r + 24, r: 5, fill: HUE[i] }, s); c.setAttribute('class', 'cd-d'); balls.push({ g: g, x: x, f: f, c: c }); }
      sv('path', { d: 'M' + (x0 - r * 4) + ' ' + (H - 66) + 'H' + (x0 + r * 12), stroke: '#2E2E32', 'stroke-width': 13, 'stroke-linecap': 'round' }, s); put();
    };
  };

  /* ---------- 11. True or false: a deck to swipe ---------- */
  TOY.cards = function (A) {
    var AN = A.data('ans'), T = A.data('say'), k = 0, ok = 0, res = [], deck = [], busy = false;
    function lay() { deck.forEach(function (c, i) { var p = i - k; if (p < 0) return; c.style.zIndex = 9 - p; c.style.transform = 'translateY(' + p * 13 + 'px) scale(' + (1 - p * .05) + ') rotate(' + (p ? (p % 2 ? 2.2 : -2.2) * p * .6 : 0) + 'deg)'; c.style.opacity = p > 3 ? 0 : 1; }); }
    function score() { var n = el('div', 'fc-end', A.st); n.setAttribute('aria-hidden', 'true'); el('b', '', n, ok + ' / ' + deck.length); var u = el('div', '', n); res.forEach(function (g, i) { var x = el('i', g ? 'ok' : 'bad', u); anim(x, [{ transform: 'scale(0)' }, { transform: 'none' }], { duration: 420, delay: 200 + i * 90, easing: BACK }); }); anim(n.firstChild, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: BACK }); }
    function ans(v, dx) {
      if (busy || k >= deck.length) return; var c = deck[k], good = !!AN[k] === v, i = k, from = c.style.transform; busy = true; ok += good; res[i] = good; c.style.transition = 'none'; c.classList.add(v ? 'yes' : 'no'); c.style.pointerEvents = 'none';
      var to = 'translate(' + (v ? 1 : -1) * (A.W * .75 + 120) + 'px,' + (40 - (dx || 0) * .1) + 'px) rotate(' + (v ? 28 : -28) + 'deg)'; anim(c, [{ transform: from, opacity: 1 }, { transform: to, opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.4,.1,.8,.6)', fill: 'both' }); if (calm) c.style.opacity = 0;
      k++; lay(); A.li[i].classList.add(good ? 'ok' : 'bad'); A.mark(0, function (j) { return j < k; }, i); later(300, function () { busy = false; if (k < deck.length) A.say(good ? T[0] : T[1], A.li[i].querySelector('span').textContent); else { score(); A.say(fill(T[2], { n: ok }), ok > 3 ? T[5] : T[6]); if (ok > 3) burst(A.st, A.W / 2, A.H / 2, HUE[0]); } });
    }
    A.chips[0].addEventListener('click', function () { ans(false); }); A.chips[1].addEventListener('click', function () { ans(true); });
    var fresh = [A.q('[data-pl-t]').textContent, A.q('[data-pl-d]').textContent];
    A.btn.addEventListener('click', function () { k = ok = 0; busy = false; A.li.forEach(function (x) { x.classList.remove('ok', 'bad'); }); A.mark(-1); A.st.textContent = ''; make(); A.say(fresh[0], fresh[1]); });
    function make() {
      deck = A.li.map(function (x, i) { var c = el('div', 'fc', A.st); c.style.setProperty('--c', HUE[i]); el('i', '', c, (i + 1) + ' / ' + A.li.length); el('b', '', c, x.querySelector('b').textContent); el('u', 'n', c, T[4]); el('u', 'y', c, T[3]); if (i < k) { c.style.opacity = 0; c.style.pointerEvents = 'none'; }
        var s0 = 0, y0 = 0, dx = 0; A.drag(c, function (p, e) { if (deck[k] !== c || busy) return false; s0 = p.x; y0 = p.y; dx = 0; c.style.transition = 'none'; }, function (p) { dx = p.x - s0; c.style.transform = 'translate(' + dx + 'px,' + (p.y - y0) * .25 + 'px) rotate(' + dx * .06 + 'deg)'; c.classList.toggle('yes', dx > 40); c.classList.toggle('no', dx < -40); }, function (p, e) { c.style.transition = ''; if (Math.abs(dx) > 90 && e.type !== 'pointercancel') ans(dx > 0, dx); else { c.classList.remove('yes', 'no'); lay(); } });
        return c; }); lay(); if (k >= deck.length) { score(); return; } deck.forEach(function (c, i) { anim(c, [{ opacity: 0, translate: '0 -120px' }, { opacity: 1, translate: '0 0' }], { duration: 560, delay: (4 - i) * 70 }); });
    }
    return make;
  };

  /* ---------- 12. From one pixel to the market ---------- */
  TOY.zoom = function (A) {
    var z = 0, to = 0, cur = -1, S = [], rg, trip = 0, wake = A.loop(function (dt) { if (trip) { to = Math.min(5, to + dt * .72); if (to >= 5) trip = 0; } z += (to - z) * (1 - Math.pow(.002, dt)); put(); if (!trip && Math.abs(to - z) < .002) { z = to; put(); return false; } });
    var G = '#F2D582', O = '#FFA477', K = '#7FE3D4', V = '#A8B4FF', P = '#F3F1EA', ART = [
      function () { var s = '', i, j; for (i = 0; i < 6; i++) for (j = 0; j < 6; j++) s += '<rect x="' + (i * 50 - 148) + '" y="' + (j * 50 - 148) + '" width="46" height="46" rx="5" fill="' + (i === 2 && j === 2 ? G : (i + j) % 3 ? '#1D1D20' : '#2E2E32') + '"/>'; return s; },
      function () { return '<text text-anchor="middle" y="112" font-family="Urbanist,sans-serif" font-size="330" font-weight="900" fill="' + G + '">Q</text><path d="M-190 114H190M-190-122H190" stroke="#5a5a60" stroke-dasharray="4 7"/>'; },
      function () { return '<rect x="-118" y="-155" width="236" height="310" rx="16" fill="#FBF7EC"/><text x="-94" y="-104" font-family="Urbanist,sans-serif" font-size="30" font-weight="900" fill="#08080A">Quantocos</text><rect x="-94" y="-80" width="188" height="100" rx="10" fill="#F2B84B"/><g fill="#45423C"><rect x="-94" y="40" width="170" height="9" rx="4"/><rect x="-94" y="58" width="186" height="9" rx="4"/><rect x="-94" y="76" width="120" height="9" rx="4"/></g><rect x="-94" y="104" width="92" height="30" rx="15" fill="#08080A"/>'; },
      function () { return [[-170, -120, 130, 160, '#FBF7EC'], [-20, -150, 190, 108, G], [-20, -24, 90, 160, O], [88, -24, 82, 82, K], [88, 74, 82, 62, V], [-170, 58, 130, 78, '#2E2E32']].map(function (b) { return '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="14" fill="' + b[4] + '"/>'; }).join(''); },
      function () { var s = '', i, j, h = [150, 230, 300, 190, 120]; for (i = 0; i < 5; i++) { s += '<rect x="' + (i * 72 - 178) + '" y="' + (150 - h[i]) + '" width="64" height="' + h[i] + '" rx="7" fill="' + (i === 2 ? '#C9911A' : '#2E2E32') + '"/>'; for (j = 0; j < h[i] / 34 - 1; j++) s += '<path d="M' + (i * 72 - 166) + ' ' + (168 - h[i] + j * 34) + 'h14m12 0h14" stroke="' + ((i + j) % 3 ? '#F2D582' : '#5a5a60') + '" stroke-width="11"/>'; } return s + '<path d="M-200 152H200" stroke="#5a5a60" stroke-width="5" stroke-linecap="round"/>'; },
      function () { var s = '<circle r="158" fill="#151517" stroke="' + K + '" stroke-width="3"/>'; [30, 78, 122].forEach(function (r) { s += '<ellipse rx="' + r + '" ry="158" fill="none" stroke="#45455a"/><ellipse ry="' + r * .32 + '" rx="158" cy="0" fill="none" stroke="#45455a"/>'; }); [[-90, -50, G], [20, -88, O], [92, 10, V], [-30, 64, K], [62, 92, G]].forEach(function (c, i) { s += '<path d="M46-14Q' + (c[0] / 2 + 30) + ' ' + (c[1] / 2 - 60) + ' ' + c[0] + ' ' + c[1] + '" fill="none" stroke="' + c[2] + '" stroke-width="2.5"/><circle cx="' + c[0] + '" cy="' + c[1] + '" r="8" fill="' + c[2] + '"/>'; }); return s + '<circle cx="46" cy="-14" r="12" fill="' + P + '"/>'; }];
    function put() { var n = Math.round(z); S.forEach(function (g, i) { var q = i - z, s = Math.pow(7, q > 0 ? q * 1 : q * 1), o = clamp(1.25 - Math.abs(q) * 1.45, 0, 1); g.style.opacity = o; g.style.visibility = o ? 'visible' : 'hidden'; g.style.transform = 'scale(' + (q > 0 ? 1 + q * 2.6 : Math.max(.02, 1 / (1 - q * 6))) + ') rotate(' + q * -14 + 'deg)'; }); if (rg && !trip === false || rg && d.activeElement !== rg) rg.value = z; if (n !== cur) { cur = n; A.mark(0, function (i) { return i <= n; }, n); A.say(A.li[n].querySelector('b').textContent, A.li[n].querySelector('span').textContent, trip > 0); } }
    function set(v) { trip = 0; to = clamp(v, 0, 5); if (calm) { z = to = Math.round(to); put(); } else wake(); }
    A.btn.addEventListener('click', function () { if (calm) { set((cur + 1) % 6); return; } if (to >= 4.9) { to = z = 0; } trip = 1; wake(); }); A.seen(function () { if (!calm && !to) later(400, function () { if (!to) { trip = 1; wake(); } }); });
    var x0, z0; A.drag(A.st, function (p, e) { if (e.target === rg) return false; x0 = p.x; z0 = to; }, function (p) { set(z0 + (p.x - x0) / A.W * 4); }, function () { set(Math.round(to)); });
    return function (W, H) { var b = Math.min(W, H - 80); cur = -1; S = ART.map(function (f) { var g = el('div', 'zm-s', A.st); g.style.cssText = 'width:' + b + 'px;height:' + b + 'px;left:' + (W - b) / 2 + 'px;top:6px'; g.innerHTML = '<svg viewBox="-200 -200 400 400" aria-hidden="true">' + f() + '</svg>'; return g; }); rg = el('input', 'zm-r', A.st); rg.type = 'range'; rg.min = 0; rg.max = 5; rg.step = .01; rg.value = z; rg.setAttribute('aria-label', A.q('.pl-hint').textContent); rg.addEventListener('input', function () { set(+rg.value); }); rg.addEventListener('keydown', function (e) { var s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (s) { e.preventDefault(); set(Math.round(to) + s); } }); put(); };
  };

  [].forEach.call(d.querySelectorAll('[data-play]'), start);
})();
