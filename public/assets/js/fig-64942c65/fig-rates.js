import * as HL from "./hl.js";
let spec; const hairline = (s) => { spec = s; };
/**
 * Rates: what each request costs, as a row of blocks on a rail. A block's
 * height is its price in credits. The pointer picks one; it slides out of the
 * row and its neighbours follow a little, staggered from it. Heights never
 * change, because they are the data. The slider is how far the block slides.
 */
const { Cam, facing, fit, prism, proj, rings, mk, pointer, put, register, disposer, solid, tween, tset, tval, tdone } = HL;

const DX = 13, W = 8.5, X0 = 11, Y0 = 6, D = 36, BASE = 4, TOP = 54, REST = 5;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const v = ((stage.dataset && stage.dataset.v) || "17,28,6,14,8,17").split(",").map(Number);
  const N = v.length, max = Math.max(...v), L = 2 * X0 + (N - 1) * DX, big = v.indexOf(max);
  const h = v.map((x) => (TOP * x) / max);
  const S = Math.min(280 / ((L + D) * 0.707), 226 / ((L + D) * 0.354 + TOP * 0.87));
  const C = Cam(45, 0.5, S);
  fit(C, [[0, 0, -BASE], [L, 0, -BASE], [0, D, -BASE], [L, D, -BASE], ...h.map((z, i) => [X0 + i * DX - W / 2, Y0, z])], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);
  const [bo, bi] = rings(0, 0, L, D, 6, 1.8);
  put(solid(g), prism(P, front, bo, bi, -BASE, 0));
  // Along x the blocks never pass each other, so far to near is index order whatever slides out.
  const bars = v.map((_, i) => ({ el: solid(g), tw: tween(i === big ? REST : 0), drawn: NaN }));
  let far = value, picked = -2, now = 0;

  function draw(t) {
    bars.forEach((b, i) => {
      const s = tval(b.tw, t);
      if (s === b.drawn) return;
      b.drawn = s;
      const x = X0 + i * DX, [o, n] = rings(x - W / 2, Y0 + s, x + W / 2, Y0 + W + s, 2.2, 0.8);
      put(b.el, prism(P, front, o, n, 0, h[i]));
    });
  }
  const loop = register(stage, (dt, t) => { now = t; draw(t); return bars.some((b) => !tdone(b.tw, t)); });
  bag.add(loop.unregister);

  const cx = v.map((_, i) => P(X0 + i * DX, Y0 + W / 2, 0)[0]);
  function choose(a) {
    if (a === picked) return;
    picked = a;
    const t = typeof performance === "undefined" ? now : performance.now();
    bars.forEach((b, i) => {
      const d = Math.abs(i - a);
      tset(b.tw, a < 0 ? (i === big ? REST : 0) : far * (d === 0 ? 1 : d === 1 ? 0.28 : 0), t, a < 0 ? 0 : d * 40);
      b.el.sil.classList.toggle("hi", i === (a < 0 ? big : a));
    });
    read.textContent = a < 0 ? "rest" : `${a + 1} · ${v[a]}`;
    loop.wake();
  }
  choose(-1);
  draw(0);
  bag.add(pointer(stage, {
    move: (p) => choose(cx.reduce((m, x, i) => (Math.abs(p[0] - x) < Math.abs(p[0] - cx[m]) ? i : m), 0)),
    leave: () => choose(-1),
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (n) => { far = n; if (picked >= 0) { const a = picked; picked = -2; choose(a); } }, destroy: bag.dispose };
}

hairline({
  name: "rates",
  means: "Each block is a request, as tall as its price in credits; the one under the pointer slides out.",
  rules: [1, 2, 5, 9],
  range: [8, 15, 20],
  tour: [[110, 130], [200, 160], [285, 200], null],
  mount,
});

HL.TABLE[spec.name] = spec.range;
export default { id: spec.name, label: spec.means, rest: "rest", engine: spec.mount, tour: spec.tour };
