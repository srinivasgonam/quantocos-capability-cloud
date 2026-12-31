/* Company and About: loose points gather into a pod, a globe and the Quantocos mark as the page scrolls.
   Carried over from the earlier Quantocos site. Runs only on screen. Without script, or with reduced motion, the four lines are a plain list. */
(function () {
  'use strict';
  var d = document, w = window, s = d.querySelector('[data-stars]');
  if (!s || !('IntersectionObserver' in w) || w.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv = s.querySelector('canvas'), cx = cv.getContext('2d'), li = [].slice.call(s.querySelectorAll('li')), dots = [].slice.call(s.querySelectorAll('.stf-n i')); if (!cx) return;
  var N = 0, P = [], shapes = [], W = 0, H = 0, ox = 0, oy = 0, big = 1, mark = null, mx = -999, my = -999, on = false, raf = 0, last = 0, now = 0, at = -1, HUES = [], A = [0, 0, 0], B = [0, 0, 0];
  /* the site's spectrum, in 24 steps */
  var ST = [[45, 212, 191], [134, 239, 172], [242, 213, 130], [251, 146, 60], [248, 113, 113]];
  for (var k = 0; k < 24; k++) { var u = k / 23 * 4, a = Math.min(3, u | 0), f = u - a; HUES.push('rgb(' + ST[a].map(function (v, i) { return Math.round(v + (ST[a + 1][i] - v) * f); }) + ')'); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function dice(a) { return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function build() {
    var dpr = Math.min(w.devicePixelRatio || 1, 1.5), small, rtl = d.documentElement.dir === 'rtl', rnd = dice(7), i; W = cv.clientWidth; H = cv.clientHeight; if (!W) return;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    small = W < 900; N = small ? 1500 : 3400; big = small ? Math.min(W * .8, H * .44) : Math.min(H * .7, W * .44); ox = small ? W / 2 : W * (rtl ? .3 : .7); oy = small ? H * .68 : H / 2 + 30;
    var loose = [], pod = [], ball = [], q = [], cols = 3, sub = 14, rows = Math.ceil(Math.ceil(N / cols) / sub);
    for (i = 0; i < N; i++) {
      loose.push([W * (.02 + rnd() * .96), H * (.03 + rnd() * .94), 0]);
      var c = i % cols, j = (i / cols) | 0; pod.push([ox + (c - 1) * big * .36 + (j % sub - 6.5) * big * .0205, oy + ((j / sub | 0) / rows - .5) * big, 0]);
      var y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), t = i * 2.39996; ball.push([Math.cos(t) * r, y, Math.sin(t) * r]);
      var m = mark && mark.length ? mark[(i * 7919) % mark.length] : [Math.cos(t) * .4, Math.sin(t) * .4]; q.push([ox + (m[0] + (rnd() - .5) / 150) * big * 1.04, oy + (m[1] + (rnd() - .5) / 150) * big * 1.04, 0]);
    }
    shapes = [loose, pod, ball, q]; if (P.length !== N) P = loose.map(function (p) { return { x: p[0], y: p[1], d: rnd(), s: (small ? 1.3 : 1.5) + rnd() * 1.5 }; });
  }
  function goal(k, i, o) {
    var p = shapes[k][i];
    if (k === 2) { var a = now / 5200, c = Math.cos(a), n = Math.sin(a), z = p[2] * c - p[0] * n; o[0] = ox + (p[0] * c + p[2] * n) * big * .47; o[1] = oy + p[1] * big * .47; o[2] = .35 + .325 * (z + 1); }
    else { o[0] = p[0] + (k ? 0 : Math.sin(now / 1700 + i) * 9); o[1] = p[1] + (k ? 0 : Math.cos(now / 2100 + i * 1.7) * 9); o[2] = k ? 1 : .6; }
  }
  function draw(ts) {
    raf = 0; if (!on || d.hidden) return; raf = requestAnimationFrame(draw); if (!shapes.length) return;
    var dt = Math.min(50, ts - (last || ts - 16)), b = s.getBoundingClientRect(), t = clamp(-b.top / Math.max(1, b.height - w.innerHeight), 0, 1), pos = t * 3.35, seg = Math.min(2, pos | 0), f = clamp((pos - seg - .3) / .62, 0, 1), ease = 1 - Math.pow(.84, dt / 16.7), paths = [], i, c; last = now = ts;
    if (pos >= 3) { seg = 2; f = 1; } for (c = 0; c < 24; c++) paths.push([]); cx.clearRect(0, 0, W, H);
    for (i = 0; i < N; i++) {
      var p = P[i], g = clamp(f * 1.45 - p.d * .45, 0, 1); g = g * g * (3 - 2 * g); goal(seg, i, A); if (g) goal(seg + 1, i, B); else B[0] = B[1] = B[2] = 0;
      var x = g ? A[0] + (B[0] - A[0]) * g : A[0], y = g ? A[1] + (B[1] - A[1]) * g : A[1], al = g ? A[2] + (B[2] - A[2]) * g : A[2], lift = Math.sin(g * Math.PI) * 60 * (p.d - .5); y += lift; x += lift * .6;
      var dx = x - mx, dy = y - my, dd = dx * dx + dy * dy; if (dd < 12100) { var h = Math.sqrt(dd) || 1, push = (1 - h / 110) * 42; x += dx / h * push; y += dy / h * push; }
      p.x += (x - p.x) * ease; p.y += (y - p.y) * ease; paths[clamp((((p.x - ox + p.y - oy) / big * .5 + .5) * 24) | 0, 0, 23)].push(p.x, p.y, p.s * (.55 + al * .6));
    }
    for (c = 0; c < 24; c++) { var l = paths[c]; if (!l.length) continue; cx.fillStyle = HUES[c]; cx.beginPath(); for (i = 0; i < l.length; i += 3) cx.rect(l[i], l[i + 1], l[i + 2], l[i + 2]); cx.fill(); }
    var n = Math.min(3, Math.round(seg + f)); if (n !== at) { at = n; li.forEach(function (x, i) { x.classList.toggle('on', i === n); x.classList.toggle('past', i < n); }); dots.forEach(function (x, i) { x.classList.toggle('on', i === n); }); }
  }
  function wake() { if (on && !raf && !d.hidden) { last = 0; raf = requestAnimationFrame(draw); } }
  s.classList.add('live');
  var im = new Image(); im.onload = function () {
    var q = 150, c = d.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), i; c.width = c.height = q; x.drawImage(im, 0, 0, q, q); var px = x.getImageData(0, 0, q, q).data; mark = [];
    for (i = 0; i < q * q; i++) if (px[i * 4 + 3] > 110) mark.push([(i % q) / q - .5, (i / q | 0) / q - .5]); if (W) build();
  };
  new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; if (on) { if (!im.src) im.src = s.dataset.stars; if (W !== cv.clientWidth || Math.abs(H - cv.clientHeight) > 120) build(); wake(); } }, { rootMargin: '200px 0px' }).observe(s);
  d.addEventListener('visibilitychange', wake); w.addEventListener('resize', function () { if (on && (W !== cv.clientWidth || Math.abs(H - cv.clientHeight) > 120)) build(); });
  s.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true }); s.addEventListener('pointerleave', function () { mx = my = -999; });
})();
