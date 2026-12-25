/** Apariciones al hacer scroll, parallax y pétalos. Sin bibliotecas externas. */
import { $, sinMovimiento } from "./utils.js";

/* ▶ AJUSTES */
const CANTIDAD_PETALOS = 7;   // 0 para quitarlos

let observador;

/** Los demás módulos llaman a esto para que un elemento aparezca al verse. */
export function revelar(nodo, retraso = 0) {
  if (sinMovimiento() || !("IntersectionObserver" in window)) return;
  observador ??= new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("visible");
      observador.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -8% 0px" });
  nodo.classList.add("revelar");
  nodo.style.transitionDelay = `${retraso}ms`;
  observador.observe(nodo);
}

export function iniciarAnimaciones() {
  if (sinMovimiento()) return;

  const petalos = $("#petalos");
  for (let i = 0; i < CANTIDAD_PETALOS; i++) {
    const p = document.createElement("i");
    p.style.left = `${(i * 97) % 100}%`;
    p.style.animationDuration = `${18 + (i % 4) * 6}s`;
    p.style.animationDelay = `${-i * 4.3}s`;
    petalos.append(p);
  }

  /* Parallax muy sutil: data-parallax="intensidad" */
  const capas = document.querySelectorAll("[data-parallax]");
  let pendiente = false;
  window.addEventListener("scroll", () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      capas.forEach((c) => { c.style.transform = `translateY(${Math.min(window.scrollY, 600) * c.dataset.parallax}px)`; });
      pendiente = false;
    });
  }, { passive: true });
}
