/** Navegación por secciones usando la parte # de la dirección. */
import { $, cerrarModal } from "./utils.js";

const SECCIONES = ["inicio", "cancionero", "cartas", "historia", "futuro"];

function mostrar(primeraVez = false) {
  const pedido = location.hash.slice(1);
  if (pedido === "contenido") return;              // enlace "saltar al contenido"
  const actual = SECCIONES.includes(pedido) ? pedido : "inicio";

  document.querySelectorAll("dialog[open]").forEach((d) => cerrarModal(d, true));
  document.querySelectorAll("[data-vista]").forEach((vista) => {
    const activa = vista.dataset.vista === actual;
    vista.hidden = !activa;
    vista.classList.toggle("entrando", activa && !primeraVez);
  });
  document.querySelectorAll("[data-nav]").forEach((enlace) => {
    if (enlace.dataset.nav === actual) enlace.setAttribute("aria-current", "page");
    else enlace.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "instant" });
  if (!primeraVez) $("#contenido").focus({ preventScroll: true });
}

export function iniciarNavegacion() {
  window.addEventListener("hashchange", () => mostrar());
  mostrar(true);
}
