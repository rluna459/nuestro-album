/**
 * CANCIONERO — una entrada por canción.
 *
 * CÓMO AGREGAR UNA CANCIÓN: copiá un bloque { ... }, pegalo al final y cambiá el "id".
 * CÓMO QUITARLA: borrá su bloque. El orden de esta lista es el orden en pantalla.
 *
 *   id           único, sin espacios. La línea de tiempo lo usa para vincular canciones.
 *   portada      ruta a una imagen cuadrada (ideal 600×600 px) en assets/images/canciones/
 *   descripcion  opcional ("" la oculta)
 *   dedicatoria  opcional ("" la oculta)
 *   enlace       Spotify: https://open.spotify.com/track/...
 *                YouTube: https://www.youtube.com/watch?v=...  o  https://youtu.be/...
 */
export const canciones = [
  {
    id: "cancion-01",
    titulo: "QUEVEDO || BZRP Music Sessions",
    artista: "Quevedo",
    portada: "./assets/images/canciones/nosotros1.jpeg",
    descripcion: "",
    dedicatoria: "te la dedico por que se lo que nos recuerda la epoca en que nos conocimos ",
    enlace: "https://open.spotify.com/intl-es/track/2tTmW7RDtMQtBk7m2rYeSw?si=00f11a6c7738433d",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-02",
    titulo: "La Bachata",
    artista: "Manuel Turizo",
    portada: "./assets/images/canciones/comida1.jpeg",
    descripcion: "",
    dedicatoria: "Otra mas de la galera de esa epoca tan hermosa que vio nacer nuestro amor y bailamos mientras haciamos tiktoks",
    enlace: "https://open.spotify.com/intl-es/track/5ww2BF9slyYgNOk37BlC4u?si=03a00380dc084982",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-03",
    titulo: "Quiero Decirte",
    artista: "Abraham Mateo",
    portada: "./assets/images/canciones/nosotros4.jpeg",
    descripcion: "",
    dedicatoria: "Una Cancion muy especial que refleja nuestro amor a pesar de tantos golpes duros que pasamos ambos",
    enlace: "https://open.spotify.com/intl-es/track/7dT6ccDqmMHvz5C0d8iUND?si=25d499956df94792",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-04",
    titulo: "Puesto",
    artista: "Babasonicos",
    portada: "./assets/images/canciones/Ella1.jpeg",
    descripcion: "",
    dedicatoria: "Esta Cancion es tan romanticamente seductora, que convierte todos mis mas infimos y fetichosos pensamientos en palabras de amor para vos ",
    enlace: "https://open.spotify.com/intl-es/track/5zpZUFF7YyPG90nkR88RYd?si=75cefefbcaa74d2a",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-05",
    titulo: "Reina",
    artista: "Mora",
    portada: "./assets/images/canciones/ella2.jpeg",
    descripcion: "",
    dedicatoria: "Reina describe lo solo que estuve y me senti hasta que llegaste y me volaste el bocho",
    enlace: "https://open.spotify.com/intl-es/track/0QRHOAeU8JRaVVn3UoZBih?si=4f05904c42604c84",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-06",
    titulo: "Te imagino",
    artista: "Myke Towers",
    portada: "./assets/images/canciones/nosotros3.jpeg",
    descripcion: "",
    dedicatoria: "Esta es mas reciente y cada que la escucho me imagino un futuro mejor al lado tuyo",
    enlace: "https://open.spotify.com/intl-es/track/2zMwhxsn38rjCCnIwpaoh4?si=1915981cfa524eeb",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-07",
    titulo: "Bombon",
    artista: "3AM",
    portada: "./assets/images/canciones/Boberias1.jpeg",
    descripcion: "",
    dedicatoria: "De esta no hay mucho que decir solo con el nombre te daras cuenta lo que significo antes y lo que sigue significando ahora",
    enlace: "https://open.spotify.com/intl-es/track/2HlZA1dIKvNSs9BG0vLuPR?si=c5e3ecbcd07146c6",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-08",
    titulo: "Him & I",
    artista: "G-Eazy and Helsey",
    portada: "./assets/images/canciones/mundial1.jpeg",
    descripcion: "",
    dedicatoria: "Esta cancion es especial, me recuerda que siempre tenes algo nuevo que aprender y que tu emocion siempre la lleva para el mejor momento que una persona puede llegar a sentir gracias a tu espontanidad",
    enlace: "https://open.spotify.com/intl-es/track/2lNdc3jjPV4aWEfKH0gvH2?si=033f87f26a02461b",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-09",
    titulo: "Jurabas Tu",
    artista: "Los del Fuego",
    portada: "./assets/images/canciones/FotoFiesta1.jpeg",
    descripcion: "",
    dedicatoria: "Esta refleja mas el verano, los mates, las tardes nuevas y mas de una millon de experiencias nuevas por descubrir juntos",
    enlace: "https://open.spotify.com/intl-es/track/5ISajXj2M1yvkrC0KsgbR5?si=6c27def3244842e3",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-10",
    titulo: "Romeo y Julieta",
    artista: "Quevedo",
    portada: "./assets/images/canciones/cafayate1.jpeg",
    descripcion: "",
    dedicatoria: "Esta tiene un toque erotismo en la voz de quevedo y me recuerda que siempre somos los dos, que prefiero mil experiencias nuevas a tu lado que mil mujeres como experiencia",
    enlace: "https://open.spotify.com/intl-es/track/4hY6swYPVeFVKFaormmzez?si=c016273d6dcf44ee",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-11",
    titulo: "Por esos ojos",
    artista: "Fuerza Regida",
    portada: "./assets/images/canciones/ella3.jpeg",
    descripcion: "",
    dedicatoria: "Esta su letra lo dice todo, por tus ojos muero y mato",
    enlace: "https://open.spotify.com/intl-es/track/5jHozZMWbrExAFni95mvvH?si=2ba5e7ae29b44d31",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-12",
    titulo: "Rompecabezas de Amor",
    artista: "LPDA",
    portada: "./assets/images/canciones/ella4.jpeg",
    descripcion: "",
    dedicatoria: "Rompecabezas de amor me encanta, describe tanto sentimiento acumulado que como dice la letra :Con caricias de alto nivel, domesticás hasta un león",
    enlace: "https://open.spotify.com/intl-es/track/2w1rgt3mIKrEGsEMalyIqy?si=7f29aebf1c7f4fe7",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-13",
    titulo: "Ella",
    artista: "La Beriso",
    portada: "./assets/images/canciones/ella5.jpeg",
    descripcion: "",
    dedicatoria: "Ella es una cancion perfecta para vos",
    enlace: "https://open.spotify.com/intl-es/track/5pQsZbRuL4PIdOy8P7BqWK?si=f057bcde4dfc4d23",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-14",
    titulo: "Nuestra Cancion",
    artista: "JD Pantoja",
    portada: "./assets/images/canciones/FotoManos.jpeg",
    descripcion: "",
    dedicatoria: "Esta no tiene dedicatoria, porque el significado se lo diste vos cuando en una plaza me la hiciste escuchar por primera vez",
    enlace: "https://open.spotify.com/intl-es/track/0uet57hmtZRdID59DHTzOh?si=c4bd503164f64798",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-15",
    titulo: "Tantas Escaleras",
    artista: "LPDA",
    portada: "./assets/images/canciones/nosotrosverano.jpeg",
    descripcion: "",
    dedicatoria: "En esta me siento muy canavico corazon, porque siempre necesito de vos aun que no parezca, siempre buscare tu voto de confianza",
    enlace: "https://open.spotify.com/intl-es/track/3lI80eOhEnX3QVCYGlE9r8?si=030f06f9c6144425",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-16",
    titulo: "Iris",
    artista: "The Goo Goo Dolls",
    portada: "./assets/images/canciones/ella6.jpeg",
    descripcion: "",
    dedicatoria: "Esta me recuerda tanto la palabra amor su significado puro, y refleja que no es perfecto es simple, a veces las personas lo complicamos pero sigue siendo lo que mas nos mueve",
    enlace: "https://open.spotify.com/intl-es/track/6Qyc6fS4DsZjB2mRW9DsQs?si=8139a192d0bd403e",   // Pegá acá el enlace de Spotify o YouTube
  },
  {
    id: "cancion-17",
    titulo: "Nunca lo olvides",
    artista: "Airbag",
    portada: "./assets/images/canciones/fotonueva.jpeg",
    descripcion: "",
    dedicatoria: "Esta la deje para el final, no tiene sentido buscarle un signicado cuando se que ese significado es el momento juntos escuchando esta cancion",
    enlace: "https://open.spotify.com/intl-es/track/1qAMb1y3o7Olwm8pYTuzyV?si=515669f4f77d4b90",   // Pegá acá el enlace de Spotify o YouTube
  }
];
