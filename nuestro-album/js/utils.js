/** Funciones compartidas por todos los módulos. */

export const sinMovimiento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const $ = (selector) => document.querySelector(selector);

/**
 * Crea un elemento. Ej: el("p", { class: "x" }, "Hola")
 * Usa textContent (nunca innerHTML) para que tus textos se muestren tal cual.
 */
export function el(etiqueta, atributos = {}, ...hijos) {
  const nodo = document.createElement(etiqueta);
  for (const [clave, valor] of Object.entries(atributos)) {
    if (clave.startsWith("on")) nodo.addEventListener(clave.slice(2), valor);
    else if (valor !== false && valor != null) nodo.setAttribute(clave, valor);
  }
  nodo.append(...hijos.flat().filter(Boolean));
  return nodo;
}

/** Imagen con carga diferida y aviso visible si la ruta está mal escrita. */
export function imagen(ruta, alt, clase = "") {
  const img = el("img", { alt, class: clase, loading: "lazy", decoding: "async" });
  ponerImagen(img, ruta);
  return img;
}

export function ponerImagen(img, ruta) {
  img.onerror = () => {
    img.onerror = null;
    console.warn(`No se encontró la imagen: ${ruta}`);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="#F2DDE1"/><text x="200" y="205" text-anchor="middle" font-family="serif" font-size="22" fill="#784D5C">Revisá la ruta de la foto</text></svg>`;
    img.src = "data:image/svg+xml," + encodeURIComponent(svg);
  };
  img.src = ruta;
}

/** "2026-07-17" → "17 de julio de 2026" (sin corrimientos por zona horaria). */
export function fecha(iso) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!partes) return "";
  const [, a, m, d] = partes.map(Number);
  return new Date(a, m - 1, d).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });
}

/** Para buscar sin distinguir mayúsculas ni tildes. */
export const normalizar = (texto) => String(texto ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- Ventanas modales ---------- */
export function abrirModal(modal) {
  modal.classList.remove("cerrando");
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  document.documentElement.style.overflow = "hidden";
}

export function cerrarModal(modal, inmediato = false) {
  if (!modal.open) return;
  const terminar = () => {
    modal.classList.remove("cerrando");
    modal.close();
    document.documentElement.style.overflow = "";
  };
  if (inmediato || sinMovimiento()) return terminar();
  modal.classList.add("cerrando");
  setTimeout(terminar, 250);
}

/** Cierra al tocar el fondo o con Escape, con animación. */
export function prepararModal(modal) {
  modal.addEventListener("close", () => { document.documentElement.style.overflow = ""; });
  modal.addEventListener("click", (e) => { if (e.target === modal) cerrarModal(modal); });
  modal.addEventListener("cancel", (e) => { e.preventDefault(); cerrarModal(modal); });
}

export function botonCerrar(modal) {
  const boton = el("button", { type: "button", class: "icono modal__cerrar", "aria-label": "Cerrar", onclick: () => cerrarModal(modal) }, "✕");
  return boton;
}
