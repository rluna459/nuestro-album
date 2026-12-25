/** Punto de entrada: carga los textos y enciende cada sección. */
import { config } from "../data/config.js";
import { $, fecha, ponerImagen, sinMovimiento } from "./utils.js";
import { iniciarNavegacion } from "./navigation.js";
import { iniciarAnimaciones } from "./animations.js";
import { iniciarCancionero } from "./music-player.js";
import { iniciarCartas } from "./letters.js";
import { iniciarHistoria } from "./timeline.js";
import { iniciarFuturo } from "./future.js";

function iniciarPortada() {
  const c = config.inicio;
  document.title = config.nombreAlbum;
  $("#nav-marca").textContent = config.nombreAlbum;
  $("#carga-nombre").textContent = config.nombreAlbum;
  const foto = $("#inicio-foto");
  foto.alt = c.fotoDescripcion;
  ponerImagen(foto, c.foto);
  $("#inicio-titulo").textContent = c.titulo;
  $("#inicio-frase").textContent = c.frase;
  $("#inicio-descripcion").textContent = c.descripcion;
  $("#inicio-etiqueta").textContent = c.etiquetaFecha;
  $("#inicio-fecha").textContent = fecha(c.fechaEspecial);
  $("#inicio-fecha").dateTime = c.fechaEspecial;
  $("#inicio-boton").textContent = c.boton;

  if (c.mostrarContadorDeDias) {
    const [a, m, d] = c.fechaEspecial.split("-").map(Number);
    const hoy = new Date();
    const dias = Math.round((Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) - Date.UTC(a, m - 1, d)) / 864e5);
    if (dias > 0) $("#inicio-dias").textContent = `${dias} ${dias === 1 ? "día" : "días"} escribiendo esta historia`;
  }

  for (const [nombre, seccion] of Object.entries(config.secciones)) {
    $(`[data-titulo="${nombre}"]`).textContent = seccion.titulo;
    $(`[data-texto="${nombre}"]`).textContent = seccion.texto;
  }
}

/** Si una sección tiene un error en sus datos, las demás siguen funcionando. */
function seguro(funcion) {
  try { funcion(); } catch (error) { console.error(error); }
}

[iniciarPortada, iniciarCancionero, iniciarCartas, iniciarHistoria, iniciarFuturo, iniciarAnimaciones, iniciarNavegacion].forEach(seguro);

/* Retira la tapa de carga (▶ ajustá la espera en milisegundos) */
const carga = $("#carga");
setTimeout(() => {
  carga.classList.add("lista");
  document.body.classList.add("abierto");
  setTimeout(() => carga.remove(), 700);
}, sinMovimiento() ? 0 : 1700);
