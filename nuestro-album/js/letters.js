/** Libro de cartas: sobres, búsqueda, categorías, apertura y lectura. */
import { cartas } from "../data/letters.js";
import { $, el, imagen, fecha, normalizar, abrirModal, prepararModal, botonCerrar, sinMovimiento } from "./utils.js";
import { revelar } from "./animations.js";

const POR_PAGINA = 12;          // ▶ sobres por página
const APERTURA_MS = 1900;       // ▶ duración de la animación del sobre
const CLAVE = "album-cartas-leidas";

let filtradas = cartas;
let pagina = 0;
let categoria = "";
let espera;

/* Recuerda en este dispositivo qué cartas ya se abrieron. */
function leidas() {
  try { return new Set(JSON.parse(localStorage.getItem(CLAVE)) || []); } catch { return new Set(); }
}
function marcarLeida(id) {
  try { localStorage.setItem(CLAVE, JSON.stringify([...leidas().add(id)])); } catch { /* sin almacenamiento */ }
}

const escrita = (c) => Boolean(c.contenido?.trim());

function pintarSobres() {
  const lista = $("#lista-cartas");
  const total = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA));
  pagina = Math.min(pagina, total - 1);
  const vistas = leidas();

  lista.replaceChildren(...filtradas.slice(pagina * POR_PAGINA, (pagina + 1) * POR_PAGINA).map((c, i) => {
    const li = el("li", {},
      el("button", { type: "button", class: `sobre${vistas.has(c.id) ? " leida" : ""}`, onclick: () => abrirCarta(c, true) },
        el("span", { class: "sobre__papel", "aria-hidden": "true" }, el("span", { class: "sobre__sello" }, String(c.id))),
        el("strong", {}, c.titulo || `Carta ${c.id}`),
        c.intro && el("small", {}, c.intro),
        el("small", {}, escrita(c) ? fecha(c.fecha) || "Sin fecha" : "Todavía sin escribir"),
      ));
    revelar(li, (i % 4) * 70);
    return li;
  }));

  $("#estado-cartas").textContent = filtradas.length
    ? `${filtradas.length} ${filtradas.length === 1 ? "carta" : "cartas"}`
    : "Ninguna carta coincide. Probá con otra palabra.";
  $("#pagina-actual").textContent = `Página ${pagina + 1} de ${total}`;
  $("#pagina-anterior").disabled = pagina === 0;
  $("#pagina-siguiente").disabled = pagina >= total - 1;
}

function filtrar() {
  const q = normalizar($("#buscar-carta").value.trim());
  filtradas = cartas.filter((c) => {
    if (categoria && c.categoria !== categoria) return false;
    if (!q) return true;
    if (/^\d+$/.test(q)) return String(c.id) === q;
    return normalizar([c.titulo, c.intro, c.contenido, c.categoria, fecha(c.fecha)].join(" ")).includes(q);
  });
  pagina = 0;
  pintarSobres();
}

/** Muestra la carta. Con animar=true, primero se abre el sobre. */
function abrirCarta(carta, animar) {
  const modal = $("#modal-carta");
  clearTimeout(espera);

  if (animar && !sinMovimiento()) {
    const saltear = () => { clearTimeout(espera); mostrarContenido(carta); };
    modal.replaceChildren(botonCerrar(modal),
      el("div", { class: "apertura", onclick: saltear, title: "Tocá para saltear" },
        el("div", { class: "apertura__sobre" },
          el("div", { class: "apertura__fondo" }), el("div", { class: "apertura__hoja" }),
          el("div", { class: "apertura__frente" }), el("div", { class: "apertura__solapa" }))));
    abrirModal(modal);
    espera = setTimeout(() => modal.open && mostrarContenido(carta), APERTURA_MS);
  } else {
    mostrarContenido(carta);
  }
}

function mostrarContenido(carta) {
  const modal = $("#modal-carta");
  const lista = filtradas.includes(carta) ? filtradas : cartas;
  const i = lista.indexOf(carta);
  const boton = (texto, destino) => el("button", {
    type: "button", class: "boton boton--suave", disabled: !destino && "",
    onclick: () => abrirCarta(destino, false),
  }, texto);

  modal.replaceChildren(botonCerrar(modal), el("article", { class: "carta" },
    el("p", { class: "carta__meta" }, [`Carta ${carta.id}`, fecha(carta.fecha), carta.categoria].filter(Boolean).join(", ")),
    el("h3", {}, carta.titulo || `Carta ${carta.id}`),
    carta.intro && el("p", {}, el("em", {}, carta.intro)),
    carta.foto && imagen(carta.foto, `Foto de la carta ${carta.id}`),
    el("div", { class: "carta__texto" }, escrita(carta) ? carta.contenido.trim() : "Esta carta todavía no fue escrita."),
    carta.firma && el("p", { class: "carta__firma" }, carta.firma),
    el("div", { class: "carta__nav" }, boton("Carta anterior", lista[i - 1]), boton("Carta siguiente", lista[i + 1])),
  ));
  abrirModal(modal);
  if (escrita(carta)) marcarLeida(carta.id);
}

export function iniciarCartas() {
  const modal = $("#modal-carta");
  prepararModal(modal);
  modal.addEventListener("close", () => { clearTimeout(espera); pintarSobres(); });
  modal.addEventListener("keydown", (e) => {
    const nav = modal.querySelectorAll(".carta__nav button");
    if (e.key === "ArrowLeft") nav[0]?.click();
    if (e.key === "ArrowRight") nav[1]?.click();
  });

  const categorias = [...new Set(cartas.map((c) => c.categoria).filter(Boolean))];
  if (categorias.length) {
    const filtros = $("#filtros-cartas");
    for (const nombre of ["", ...categorias]) {
      filtros.append(el("button", {
        type: "button", "aria-pressed": String(nombre === ""),
        onclick: (e) => {
          categoria = nombre;
          [...filtros.children].forEach((b) => b.setAttribute("aria-pressed", String(b === e.currentTarget)));
          filtrar();
        },
      }, nombre || "Todas"));
    }
  }

  const cambiar = (paso) => {
    pagina += paso;
    pintarSobres();
    $("#estado-cartas").scrollIntoView({ block: "center" });
  };
  $("#buscar-carta").addEventListener("input", filtrar);
  $("#pagina-anterior").addEventListener("click", () => cambiar(-1));
  $("#pagina-siguiente").addEventListener("click", () => cambiar(1));

  const repetidos = cartas.map((c) => c.id).filter((id, i, t) => t.indexOf(id) !== i);
  if (repetidos.length) console.warn("Hay cartas con el mismo id:", repetidos);
  pintarSobres();
}
