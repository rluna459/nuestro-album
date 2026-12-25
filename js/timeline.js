/** Línea de tiempo: ordena por fecha y dibuja cada acontecimiento. */
import { acontecimientos } from "../data/timeline.js";
import { $, el, imagen, fecha } from "./utils.js";
import { revelar } from "./animations.js";
import { reproducir, buscarCancion, leerEnlace } from "./music-player.js";

function botonMusica(a) {
  const cancion = a.cancion && buscarCancion(a.cancion);
  if (a.cancion && !cancion) console.warn(`No existe la canción "${a.cancion}" en songs.js`);
  const pista = cancion || (a.enlaceMusical && { id: a.enlaceMusical, titulo: a.titulo, artista: "", enlace: a.enlaceMusical });
  if (!pista) return null;
  if (!cancion && !leerEnlace(pista.enlace)) {
    return /^https?:\/\//.test(pista.enlace) && el("a", { class: "boton boton--suave", href: pista.enlace, target: "_blank", rel: "noopener noreferrer" }, "Abrir la canción");
  }
  return el("button", { type: "button", class: "boton boton--suave", onclick: () => reproducir(pista) }, cancion ? `Escuchar “${cancion.titulo}”` : "Escuchar la canción");
}

export function iniciarHistoria() {
  const linea = $("#linea-tiempo");
  const ordenados = [...acontecimientos].sort((a, b) => a.fecha.localeCompare(b.fecha));

  for (const a of ordenados) {
    const punto = el("button", {
      type: "button", class: "hito__punto", "aria-label": `Destacar: ${a.titulo}`, "aria-pressed": "false",
      onclick: () => {
        const activo = li.classList.toggle("destacado");
        punto.setAttribute("aria-pressed", String(activo));
        if (activo) li.scrollIntoView({ block: "center", behavior: "smooth" });
      },
    });
    const tarjeta = el("article", { class: "hito__tarjeta" },
      a.foto && imagen(a.foto, a.titulo, `hito__foto hito__foto--${a.formatoFoto || "horizontal"}`),
      el("time", { datetime: a.fecha }, fecha(a.fecha)),
      el("h3", {}, a.titulo),
      a.descripcion && el("p", {}, a.descripcion),
      botonMusica(a),
    );
    const li = el("li", { class: "hito" }, punto, tarjeta);
    linea.append(li);
    revelar(tarjeta);
  }

  const d = new Date();
  const hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  linea.append(el("li", { class: "hito hito--hoy" }, el("span", {}, `Hoy, ${fecha(hoy)}`)));
}
