import * as HL from "./hl.js";
let spec; const hairline = (s) => { spec = s; };
/**
 * Days: eight steps climbing to the first delivery. The pointer picks a day
 * and a round token hops to that step, which takes the bright edge. At rest
 * the token waits on day eight. The slider is how high the token hops.
 */
const { Cam, circ, facing, fit, lerp, prism, proj, rings, mk, pointer, put, register, disposer, solid, tween, tset, tval, tdone } = HL;

const N = 8, DY = 14, W = 34, RISE = 6.4, LOW = 5, R = 4.6, T = 3.4;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const top = (i) => LOW + i * RISE, y0 = (i) => (N - 1 - i) * DY;
  const C = Cam(45, 0.5, 2.05);
  fit(C, [[0, 0, 0], [W, 0, 0], [0, N * DY, 0], [W, N * DY, 0], [0, 0, top(N - 1) + T], [W, 0, top(N - 1) + T]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);
  // Day eight is the far, tall step and day one the near, low one: far to near.
  const steps = [];
  for (let i = N - 1; i >= 0; i--) {
    const [o, n] = rings(0, y0(i) + 0.6, W, y0(i) + DY - 0.6, 2.6, 1);
    const el = solid(g);
    put(el, prism(P, front, o, n, 0, top(i)));
    steps[i] = el;
  }
  // Every nearer step is lower than the one the token stands on, so the token is painted last.
  const token = solid(g), disc = circ(R, 32), lip = circ(R - 1.1, 32);
  const tw = tween(N - 1);
  let hop = value, from = N - 1, picked = -2, drawn = NaN, now = 0;
  const move = (ring, x, y) => ring.map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
  function draw(t) {
    const p = tval(tw, t);
    if (p === drawn) return;
    drawn = p;
    const a = Math.floor(p), b = Math.min(N - 1, a + 1), f = p - a;
    const span = Math.abs(tw.to - from), gone = span ? Math.abs(p - from) / span : 1;
    const z = Math.max(lerp(top(a), top(b), f), f > 0.02 && f < 0.98 ? top(b) : 0) + Math.sin(Math.PI * Math.min(1, gone)) * hop;
    const y = lerp(y0(a), y0(b), f) + DY / 2;
    put(token, prism(P, front, move(disc, W / 2, y), move(lip, W / 2, y), z, z + T));
  }
  const loop = register(stage, (dt, t) => { now = t; draw(t); return !tdone(tw, t); });
  bag.add(loop.unregister);
  const cx = steps.map((_, i) => P(W / 2, y0(i) + DY / 2, 0)[0]);
  function choose(a) {
    if (a === picked) return;
    picked = a;
    const to = a < 0 ? N - 1 : a, t = typeof performance === "undefined" ? now : performance.now();
    if (to !== tw.to) { from = tval(tw, t); tset(tw, to, t, 0); }
    steps.forEach((s, i) => s.sil.classList.toggle("hi", i === to));
    read.textContent = a < 0 ? "rest" : `day ${a + 1}`;
    loop.wake();
  }
  choose(-1);
  draw(0);
  bag.add(pointer(stage, {
    move: (p) => choose(cx.reduce((m, x, i) => (Math.abs(p[0] - x) < Math.abs(p[0] - cx[m]) ? i : m), 0)),
    leave: () => choose(-1),
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (n) => { hop = n; }, destroy: bag.dispose };
}

hairline({
  name: "days",
  means: "Seven steps of setup and an eighth for delivery; the token hops to the day under the pointer.",
  rules: [1, 5, 8, 9],
  range: [4, 9, 14],
  tour: [[105, 200], [190, 170], [270, 130], null],
  mount,
});

HL.TABLE[spec.name] = spec.range;
export default { id: spec.name, label: spec.means, rest: "rest", engine: spec.mount, tour: spec.tour };
