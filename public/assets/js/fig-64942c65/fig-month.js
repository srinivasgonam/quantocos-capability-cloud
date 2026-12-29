import * as HL from "./hl.js";
let spec; const hairline = (s) => { spec = s; };
/**
 * Month: 120 credits as twelve stacks of ten on a tray. The pointer moves
 * through the month from left to right and the stacks run down, the nearest
 * first. The bright one is the stack being spent. The slider is how tall a
 * credit is.
 */
const { Cam, circ, clamp, facing, fit, prism, proj, rings, spring, stepS, mk, pointer, put, register, disposer, solid } = HL;

const COLS = 4, ROWS = 3, PITCH = 26, R = 10, PAD = 17, BASE = 4, ALL = 120, REST = 72, FLAT = 0.7;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const L = 2 * PAD + (COLS - 1) * PITCH, D = 2 * PAD + (ROWS - 1) * PITCH;
  const C = Cam(45, 0.5, 2.02);
  fit(C, [[0, 0, -BASE], [L, 0, -BASE], [0, D, -BASE], [L, D, -BASE], [PAD, PAD, 32]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);
  const [bo, bi] = rings(0, 0, L, D, 9, 2.2);
  put(solid(g), prism(P, front, bo, bi, -BASE, 0));
  const at = (x, y, r) => circ(r, 40).map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
  // Far to near is also last spent to first spent, so what is left stands at the back.
  const cells = [];
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) cells.push([i, j]);
  cells.sort((a, b) => a[0] + a[1] - b[0] - b[1] || a[0] - b[0]);
  let tall = value;
  const goal = (left, k) => Math.max(FLAT, clamp(left - k * 10, 0, 10) * tall);
  const stacks = cells.map(([i, j], k) => {
    const x = PAD + i * PITCH, y = PAD + j * PITCH;
    return { ring: at(x, y, R), inner: at(x, y, R - 1.6), el: solid(g), sp: spring(goal(REST, k)), drawn: NaN };
  });
  function draw() {
    for (const s of stacks) {
      const h = Math.max(FLAT, s.sp.x);
      if (h === s.drawn) continue;
      s.drawn = h;
      put(s.el, prism(P, front, s.ring, s.inner, 0, h));
    }
  }
  const loop = register(stage, (dt) => { let m = false; for (const s of stacks) m = stepS(s.sp, dt) || m; draw(); return m; });
  bag.add(loop.unregister);

  let left = -1, over = false;
  function show(n) {
    if (n === left) return;
    left = n;
    const cur = clamp(Math.ceil(n / 10) - 1, 0, stacks.length - 1);
    stacks.forEach((s, k) => { s.sp.t = goal(n, k); s.el.sil.classList.toggle("hi", k === cur); });
    loop.wake();
  }
  show(REST);
  read.textContent = "rest";
  draw();
  bag.add(pointer(stage, {
    move: (p) => { over = true; const n = Math.round(ALL * (1 - clamp((p[0] - 70) / 260, 0, 1))); show(n); read.textContent = `${n} left`; },
    leave: () => { over = false; show(REST); read.textContent = "rest"; },
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (n) => { tall = n; const k = left; left = -1; show(over ? k : REST); }, destroy: bag.dispose };
}

hairline({
  name: "month",
  means: "A month of 120 credits in twelve stacks; moving across spends them, nearest first.",
  rules: [1, 4, 5, 8],
  range: [1.6, 2.5, 3.1],
  tour: [[90, 160], [180, 160], [290, 170], null],
  mount,
});

HL.TABLE[spec.name] = spec.range;
export default { id: spec.name, label: spec.means, rest: "rest", engine: spec.mount, tour: spec.tour };
