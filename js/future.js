/** Sección Futuro: tarjetas y vista ampliada. */
import { suenos } from "../data/future.js";
import { $, el, imagen, abrirModal, prepararModal, botonCerrar } from "./utils.js";
import { revelar } from "./animations.js";

export function iniciarFuturo() {
  const modal = $("#modal-sueno");
  const lista = $("#lista-suenos");
  prepararModal(modal);

  suenos.forEach((s, i) => {
    const abrir = () => {
      modal.replaceChildren(botonCerrar(modal), el("div", { class: "modal__cuerpo" },
        imagen(s.imagen, s.alt),
        el("h3", { id: "ms-titulo" }, s.titulo),
        el("p", {}, s.descripcion),
        s.texto && el("p", { class: "dedicatoria" }, s.texto),
      ));
      abrirModal(modal);
    };
    const li = el("li", {}, el("button", { type: "button", class: "sueno", onclick: abrir }, imagen(s.imagen, s.alt), el("span", {}, s.titulo)));
    lista.append(li);
    revelar(li, i * 150);
  });
}
