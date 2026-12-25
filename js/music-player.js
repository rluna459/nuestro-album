/**
 * Cancionero + reproductor persistente.
 * Usa las API oficiales de YouTube y Spotify, que se descargan solo al reproducir.
 */
import { canciones } from "../data/songs.js";
import { $, el, imagen, abrirModal, cerrarModal, prepararModal, botonCerrar } from "./utils.js";
import { revelar } from "./animations.js";

const ICONO_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg>';
const ICONO_PAUSA = '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>';

let actual = null;      // canción seleccionada
let control = null;     // { alternar(), destruir() } del proveedor
let sonando = false;
let turno = 0;          // evita que una carga lenta pise a la siguiente

/** Reconoce el enlace: { tipo, id } o null. */
export function leerEnlace(url) {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^(www|m|music)\./, "");
    if (host === "youtu.be") return { tipo: "youtube", id: u.pathname.slice(1) };
    if (host === "youtube.com") {
      const id = u.searchParams.get("v") || /^\/(?:shorts|embed|live)\/([\w-]+)/.exec(u.pathname)?.[1];
      return id ? { tipo: "youtube", id } : null;
    }
    if (host === "open.spotify.com") {
      const m = /\/(track|album|playlist|episode)\/(\w+)/.exec(u.pathname);
      return m ? { tipo: "spotify", id: `spotify:${m[1]}:${m[2]}` } : null;
    }
  } catch { /* enlace vacío o mal escrito */ }
  return null;
}

/* ---------- Carga de las API externas ---------- */
const apis = {};
function cargarApi(nombre, src, registrar) {
  apis[nombre] ??= new Promise((listo, fallo) => {
    registrar(listo);
    const s = el("script", { src });
    s.onerror = () => { delete apis[nombre]; s.remove(); fallo(new Error("Sin conexión")); };
    document.head.append(s);
  });
  return apis[nombre];
}
const apiYouTube = () => cargarApi("yt", "https://www.youtube.com/iframe_api",
  (listo) => { window.onYouTubeIframeAPIReady = () => listo(window.YT); });
const apiSpotify = () => cargarApi("sp", "https://open.spotify.com/embed/iframe-api/v1",
  (listo) => { window.onSpotifyIframeApiReady = listo; });

/* ---------- Estado visual ---------- */
function pintar() {
  document.querySelectorAll(".cancion").forEach((li) => {
    const activa = li.dataset.id === actual?.id;
    li.classList.toggle("activa", activa);
    li.classList.toggle("sonando", activa && sonando);
  });
  const boton = $("#rep-pausa");
  boton.innerHTML = sonando ? ICONO_PAUSA : ICONO_PLAY;   // íconos fijos, sin datos del usuario
  boton.setAttribute("aria-label", sonando ? "Pausar" : "Reproducir");
  boton.disabled = !control;
}
const marcar = (valor) => { sonando = valor; pintar(); };

function detener() {
  turno++;
  try { control?.destruir(); } catch { /* el reproductor ya no existe */ }
  control = null;
  sonando = false;
  $("#rep-marco").replaceChildren();
}

/** Reproduce una canción: {id, titulo, artista, enlace}. */
export async function reproducir(cancion) {
  const fuente = leerEnlace(cancion.enlace);
  detener();
  actual = cancion;
  const mio = turno;
  const marco = $("#rep-marco");
  $("#reproductor").hidden = false;
  document.body.classList.add("con-reproductor");
  $("#rep-titulo").textContent = cancion.titulo;
  $("#rep-artista").textContent = fuente ? cancion.artista || "" : "Falta el enlace de Spotify o YouTube";
  pintar();
  if (!fuente) return;

  const hueco = el("div");
  marco.append(hueco);
  try {
    if (fuente.tipo === "youtube") {
      const YT = await apiYouTube();
      if (mio !== turno) return;
      const player = new YT.Player(hueco, {
        videoId: fuente.id, width: "100%", height: "200",
        playerVars: { autoplay: 1, playsinline: 1, rel: 0 },
        events: {
          onReady: () => { control = { alternar: () => (sonando ? player.pauseVideo() : player.playVideo()), destruir: () => player.destroy() }; pintar(); },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) marcar(true);
            if (e.data === YT.PlayerState.PAUSED) marcar(false);
            if (e.data === YT.PlayerState.ENDED) saltar(1);
          },
        },
      });
    } else {
      const Spotify = await apiSpotify();
      if (mio !== turno) return;
      Spotify.createController(hueco, { uri: fuente.id, width: "100%", height: 80 }, (c) => {
        if (mio !== turno) return c.destroy();
        control = { alternar: () => c.togglePlay(), destruir: () => c.destroy() };
        c.addListener("ready", () => c.play());
        c.addListener("playback_update", (e) => { if (mio === turno && sonando === e.data.isPaused) marcar(!e.data.isPaused); });
        pintar();
      });
    }
  } catch {
    $("#rep-artista").textContent = "No se pudo cargar. Revisá la conexión.";
  }
}

export const buscarCancion = (id) => canciones.find((c) => c.id === id);

/** Pasa a la canción anterior (-1) o siguiente (1) que tenga enlace. */
function saltar(paso) {
  const lista = canciones.filter((c) => leerEnlace(c.enlace));
  if (!lista.length) {
    const i = canciones.findIndex((c) => c.id === actual?.id);
    return reproducir(canciones[(i + paso + canciones.length) % canciones.length]);
  }
  const i = lista.findIndex((c) => c.id === actual?.id);
  reproducir(lista[i < 0 ? 0 : (i + paso + lista.length) % lista.length]);
}

/* ---------- Ficha de cada canción ---------- */
function abrirFicha(indice) {
  const modal = $("#modal-cancion");
  const c = canciones[indice];
  const mover = (p) => abrirFicha((indice + p + canciones.length) % canciones.length);
  modal.replaceChildren(botonCerrar(modal), el("div", { class: "modal__cuerpo" },
    imagen(c.portada, `Portada de ${c.titulo}`),
    el("h3", { id: "mc-titulo" }, c.titulo),
    el("p", {}, c.artista),
    c.descripcion && el("p", {}, c.descripcion),
    c.dedicatoria && el("p", { class: "dedicatoria" }, c.dedicatoria),
    el("div", { class: "acciones" },
      el("button", { type: "button", class: "boton", onclick: () => { cerrarModal(modal); reproducir(c); } }, "Escuchar"),
      /^https?:\/\//.test(c.enlace) && el("a", { class: "boton boton--suave", href: c.enlace, target: "_blank", rel: "noopener noreferrer" }, "Abrir en la app"),
    ),
    el("div", { class: "acciones" },
      el("button", { type: "button", class: "boton boton--suave", onclick: () => mover(-1) }, "Anterior"),
      el("button", { type: "button", class: "boton boton--suave", onclick: () => mover(1) }, "Siguiente"),
    ),
  ));
  abrirModal(modal);
}

export function iniciarCancionero() {
  prepararModal($("#modal-cancion"));
  const lista = $("#lista-canciones");
  canciones.forEach((c, i) => {
    const tocar = el("button", { type: "button", class: "icono cancion__tocar", "aria-label": `Escuchar ${c.titulo}`, onclick: () => reproducir(c) });
    tocar.innerHTML = ICONO_PLAY;
    const li = el("li", { class: "cancion", "data-id": c.id },
      el("button", { type: "button", class: "cancion__abrir", onclick: () => abrirFicha(i) },
        el("span", { class: "cancion__funda" }, el("span", { class: "cancion__disco" }), imagen(c.portada, "", "sin-revelado")),
        el("strong", {}, c.titulo),
        el("span", { class: "cancion__artista" }, c.artista),
      ),
      tocar,
    );
    lista.append(li);
    revelar(li, (i % 4) * 80);
  });
  if (!canciones.length) lista.append(el("li", {}, "Agregá canciones en data/songs.js"));

  $("#rep-anterior").addEventListener("click", () => saltar(-1));
  $("#rep-siguiente").addEventListener("click", () => saltar(1));
  $("#rep-pausa").addEventListener("click", () => control?.alternar());
  $("#rep-cerrar").addEventListener("click", () => {
    detener();
    actual = null;
    $("#reproductor").hidden = true;
    document.body.classList.remove("con-reproductor");
    pintar();
  });
}
