/**
 * NUESTRA HISTORIA — un bloque por acontecimiento.
 * No importa el orden en que los escribas: se ordenan solos por fecha.
 *
 *   fecha          "AAAA-MM-DD" (obligatoria)
 *   titulo         obligatorio
 *   descripcion    opcional
 *   foto           opcional: ruta en assets/images/historia/  ("" = sin foto)
 *   formatoFoto    opcional: "horizontal" | "vertical" | "cuadrada"
 *   cancion        opcional: el "id" de una canción de songs.js, ej. "cancion-01"
 *   enlaceMusical  opcional: enlace de Spotify o YouTube (si no usás "cancion")
 *
 * AGREGAR: copiá el ejemplo comentado de abajo, quitá los // y completalo.
 * ELIMINAR o EDITAR: borrá o modificá su bloque.
 */
export const acontecimientos = [
  {
    fecha: "2026-07-25",   // ▶ Revisá el año
    titulo: "25 de julio Donde todo comenzo",
    descripcion: "Me acuerdo de ese dia, una larga llamada vio nacer tantas cosas, entre ellas la pregunta de si querias ser mi novia y el primer te amo tan espontaneo",
    foto: "./assets/images/inicio/imagenInicio.jpeg",
    formatoFoto: "horizontal",
    cancion: "",
    enlaceMusical: "",
  },
  
  // {
  //   fecha: "AAAA-MM-DD",
  //   titulo: "",
  //   descripcion: "",
  //   foto: "",
  //   formatoFoto: "vertical",
  //   cancion: "",
  //   enlaceMusical: "",
  // },
];
