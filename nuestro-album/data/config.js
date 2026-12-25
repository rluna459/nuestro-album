/**
 * CONFIGURACIÓN GENERAL — portada y textos de cada sección.
 * Cambiá solo lo que está entre comillas.
 */
export const config = {
  /* Nombre que aparece en la pestaña del navegador y en la tapa del álbum */
  nombreAlbum: "Nuestro álbum",

  inicio: {
    /* ▶ FOTO PRINCIPAL: guardá tu foto en assets/images/inicio/ y cambiá esta ruta.
         Ideal: vertical 4:5, por ejemplo 1200×1500 px, en .jpg o .webp */
    foto: "./assets/images/inicio/imagenInicio.jpeg",
    fotoDescripcion: "Nosotros dos",       // texto alternativo (accesibilidad)
    titulo: "Nuestra historia empieza acá",
    frase: "Mi lugar favorito siempre sos vos.",
    descripcion: "Esto es una pequeña cápsula del tiempo solo para nosotros dos. Lo hice para que, en esos días en los que todo va muy rápido o cuando extrañes un poquito, puedas abrir esto y volver a esos instantes en los que fuimos muy felices.",
    /* ▶ FECHA ESPECIAL en formato AAAA-MM-DD. Revisá el año. */
    fechaEspecial: "2022-07-25",
    etiquetaFecha: "Desde el",
    mostrarContadorDeDias: true,
    boton: "Abrir el álbum",
  },

  secciones: {
    cancionero: { titulo: "Cancionero", texto: "Las canciones que suenan a nosotros." },
    cartas:     { titulo: "Libro de cartas", texto: "Elegí un sobre para abrirlo." },
    historia:   { titulo: "Nuestra historia", texto: "Desde el 17 de julio hasta hoy." },
    futuro:     { titulo: "Futuro", texto: "Lo que sueño construir y compartir con vos." },
  },
};
