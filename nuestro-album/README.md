# Nuestro álbum

Aplicación estática en HTML, CSS y JavaScript puro. Sin instalación, sin compilación y sin dependencias de npm.
Lo único externo son las tipografías (Google Fonts) y, al reproducir música, las API oficiales de YouTube y Spotify.

## Abrirla en tu computadora

No funciona con doble clic en `index.html` (los módulos de JavaScript necesitan un servidor).

- **VS Code:** instalá la extensión *Live Server*, abrí esta carpeta y tocá **Go Live**.
- **Con Python:** `python -m http.server 8000` dentro de la carpeta y abrí `http://localhost:8000`.

## Estructura

```
index.html          estructura (no hace falta tocarlo)
data/               ▶ TU CONTENIDO
  config.js         portada, fecha especial y títulos de sección
  songs.js          cancionero
  letters.js        cartas
  timeline.js       nuestra historia
  future.js         sueños
assets/images/      tus fotos
css/                variables.css (colores) · global · components · sections · animations
js/                 main · navigation · animations · music-player · letters · timeline · future · utils
```

## Antes de regalarla: lista rápida

- [ ] Revisar el **año** del 17 de julio en `data/config.js` y `data/timeline.js` (puse 2026).
- [ ] Cambiar título, frase y descripción de la portada.
- [ ] Poner tus fotos.
- [ ] Completar canciones (con su enlace), cartas, acontecimientos y sueños.
- [ ] Resolver la privacidad (más abajo).

## Fotografías

1. Copiá la foto en la carpeta correspondiente de `assets/images/`.
2. Cambiá la ruta en el archivo de `data/`, por ejemplo `foto: "assets/images/inicio/nosotros.jpg"`.

Respetá mayúsculas y extensión (`Foto.JPG` no es lo mismo que `foto.jpg` una vez publicado). Usá nombres sin espacios ni tildes.
Para que cargue rápido en el celular: `.jpg` o `.webp` de no más de 1600 px de lado y unos 300 KB (podés usar squoosh.app). Las fotos HEIC del iPhone hay que convertirlas a JPG.

Tamaños recomendados: portada 4:5, portadas de canciones cuadradas, futuro vertical.

## Las canciones

En `data/songs.js` hay 18 espacios. Completá título, artista, portada y pegá en `enlace` el link de **Compartir → Copiar enlace** de Spotify o YouTube. Para llegar a 20 copiá un bloque y cambiá el `id`.

Sobre la reproducción:
- En algunos celulares hay que tocar ▶ dentro del reproductor la primera vez (los navegadores bloquean el autoplay).
- Spotify suele reproducir solo un fragmento si no se inició sesión en ese navegador.
- Algunos videos de YouTube no permiten reproducirse fuera de YouTube: usá "Abrir en la app" o elegí otra versión.
- Se necesita conexión a internet.

## Las 70 cartas

En `data/letters.js` ya están numeradas del 1 al 70. Escribí el texto entre las comillas invertidas:

```js
{
  id: 1,
  titulo: "El título",
  fecha: "2026-08-03",
  categoria: "Para extrañarnos",
  intro: "Una línea para el sobre",
  contenido: `Primer párrafo.

Segundo párrafo.`,
  firma: "Yo",
  foto: "",
},
```

Agregar = copiar un bloque con un `id` nuevo. Eliminar = borrar el bloque. No escribas `${` dentro de una carta.
El buscador encuentra por número, título, texto, categoría y fecha. El sello cambia de color cuando la carta ya se leyó (se guarda solo en ese dispositivo).

Si después de editar aparece "No se pudo abrir el álbum", casi siempre falta una coma o una comilla: la consola del navegador (F12) indica la línea.

## La línea de tiempo y el futuro

`data/timeline.js` y `data/future.js` tienen las instrucciones arriba de todo. La cronología se ordena sola.
La edición se hace en estos archivos: no hay panel de administración, porque en un sitio estático los cambios hechos desde la pantalla quedarían solo en tu dispositivo y ella no los vería.

## Colores y animaciones

- Colores, tipografías y velocidades: `css/variables.css`.
- Pétalos flotantes: `CANTIDAD_PETALOS` en `js/animations.js`.
- Cartas por página y duración del sobre: arriba de `js/letters.js`.
- Si el dispositivo tiene activado "reducir movimiento", las animaciones se desactivan.

## ⚠️ Privacidad: leelo antes de publicar

Una página publicada normalmente es **pública**: quien tenga el enlace ve las fotos y puede leer las cartas. La etiqueta `noindex` solo pide no aparecer en buscadores. Una contraseña hecha en JavaScript tampoco protege, porque los archivos se pueden abrir igual.

La opción gratuita que recomiendo para que sea privada de verdad es **Cloudflare Pages + Cloudflare Access**:

1. Creá una cuenta en Cloudflare y un proyecto en **Workers & Pages** (podés subir la carpeta directamente).
2. Activá **Access** para ese proyecto, cubriendo la dirección principal y no solo las vistas previas.
3. Permití únicamente tu correo y el de ella. Para entrar reciben un código por email.
4. Probá el enlace en una ventana de incógnito: tiene que pedir el código antes de mostrar nada.

El plan gratuito de Access cubre hasta 50 usuarios. Los nombres de los menús pueden cambiar.

## Publicar (alternativas sin privacidad)

- **Netlify:** entrá a app.netlify.com/drop y arrastrá la carpeta. Para actualizar, volvé a subirla desde el proyecto.
- **GitHub Pages:** subí los archivos a un repositorio y en *Settings → Pages* elegí la rama `main`, carpeta raíz. Con cuenta gratuita el repositorio tiene que ser público, así que las cartas quedarían visibles para cualquiera.
- **Hosting tradicional:** subí todo el contenido a `public_html` por FTP.

No hace falta backend ni base de datos.
