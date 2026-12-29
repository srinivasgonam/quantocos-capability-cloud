// Line figures: @lucasmarkes/hairline, MIT, (c) 2026 Lucas Marques
import { create } from "./mount.js";
const go = async (el) => {
  const box = el.closest(".fig"), out = box.querySelector(".fig-read"), key = [...box.querySelectorAll("[data-n]")];
  const { default: spec } = await import("./fig-" + el.dataset.fig + ".js");
  create(spec, el, { theme: "dark", play: true, onRead: (t) => {
    if (out && /^(rates|month|days)$/.test(el.dataset.fig)) out.textContent = t === "rest" ? "" : el.dataset.unit ? t.split(" · ")[1] + " " + el.dataset.unit : t;
    const n = t === "rest" ? 0 : parseInt((t.match(/\d+/) || [0])[0], 10);
    for (const k of key) { const [a, b] = k.dataset.n.split("-").map(Number); k.classList.toggle("lit", n >= a && n <= (b || a)); }
  } });
};
const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); go(e.target).catch((x) => console.error(x)); } }, { rootMargin: "300px" });
document.querySelectorAll("[data-fig]").forEach((el) => io.observe(el));
