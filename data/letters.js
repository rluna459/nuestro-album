/**
 * LIBRO DE CARTAS — todas las cartas viven en esta lista.
 *
 * ESCRIBIR UNA CARTA: completá su bloque. El contenido va entre comillas invertidas ` `
 * y respeta los saltos de línea tal como los escribas. Ejemplo:
 *
 *     contenido: `Primer párrafo.
 *
 * Segundo párrafo.`,
 *
 *   (Si dentro del texto necesitás una comilla invertida, escribila así: \` )
 *
 * AGREGAR: copiá un bloque, pegalo al final y usá un "id" nuevo (es el número de la carta).
 * ELIMINAR: borrá el bloque.
 *
 *   titulo     texto libre
 *   fecha      "AAAA-MM-DD", por ejemplo "2026-08-03". "" = sin fecha
 *   categoria  opcional. Si usás categorías, aparecen solas como filtros
 *   intro      opcional, una línea que se ve en el sobre y arriba de la carta
 *   contenido  vacío = el sobre aparece como "todavía sin escribir"
 *   firma      opcional
 *   foto       opcional, ruta en assets/images/cartas/
 */
export const cartas = [
  {
    id: 1,
    titulo: "Cuando el tiempo empezó a correr distinto",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `Amor, a veces me pongo a pensar en cómo era todo antes del 25 de julio de 2022 y la verdad es que ya no me acuerdo ni qué hacía antes de vos. Es loco cómo te acostumbrás a tener a alguien y de repente no te imaginás un día sin hablarle. Me acuerdo de esos primeros meses, de lo nervioso que me ponía y de las ganas de verte a cada rato, y me da una nostalgia re linda. Ya pasó un montón de tiempo desde que nos pusimos de novios y lo que más me gusta es que no se enfrió nada, al contrario. Con vos me siento tranquilo, como en casa. No sé qué va a pasar de acá a unos años, mi bebota, pero sí sé que no me imagino pasando por todo esto con nadie más que no seas vos.`,
    firma: "",
    foto: "",
  },
  {
    id: 2,
    titulo: "Primera Vez",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `¿Te acordás de la primera vez que hablamos? Ni siquiera nos sabíamos el nombre. Vos tenías 16 (0 15 no me acuerdo bien jeje) y yo 18, salíamos de una fiesta y viniste a preguntarme la hora. Nos quedamos charlando afuera como si nada, y después nos volvimos a cruzar en el gimnasio del pueblo. Nadie se iba a imaginar en ese momento que de esa boludez iba a salir todo esto que tenemos hoy. A veces vuelvo a pensar en esa noche y me cago de risa solo de lo raro que es el destino. Si pudiera volver atrás un segundo, me diría a mí mismo que no me apure, que disfrute esa charla, porque sin saberlo estaba hablando con la mujer que me iba a cambiar la vida.`,
    firma: "",
    foto: "",
  },
  {
    id: 3,
    titulo: "La manera en la que me ganás siempre",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `No sé si te das cuenta, pero yo te miro un montón cuando estás distraída y ya te saqué la ficha en todo. Cuando te mandás una y te llevás las dos manos juntas a la nariz, o cuando digo alguna incoherencia y me levantás la ceja como diciendo "¿qué decís?"... te juro que me morís de ternura, mami. Pero la que no falla nunca es cuando estás enojada, ya sabés que no tenés razón y empezás a levantar la ceja izquierda con esa carita de que te estás aguantando la risa para ver si yo también me río. Ahí ya me ganaste, no te puedo seguir peleando ni un segundo más. Sos demasiado vos, y eso es lo que me tiene loco.`,
    firma: "",
    foto: "",
  },
  {
    id: 4,
    titulo: "Donde sea, pero siempre juntos",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `Mi gorda mía, una de las cosas que más agradezco de nosotros es que no somos vuelteros. No necesitamos armar un plan re elaborado ni gastar fortunas para pasarla bien. A veces hacemos lo mismo de siempre y a veces se nos ocurre probar algo nuevo, pero la verdad es que el plan es lo de menos.Yo con vos la paso bien igual si salimos a algún lado o si nos quedamos tirados sin hacer nada. Con el tiempo entendí que no importa dónde estemos, si estás vos al lado mío ya estoy bien. Gracias por hacer que hasta los días más aburridos valgan la pena.`,
    firma: "",
    foto: "",
  },
  {
    id: 5,
    titulo: "Mirar el mundo a través de tus ojos",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `Todavía me acuerdo de la primera vez que fuiste al shopping de Salta y la cara que ponías mirando todo. Me dio una alegría enorme verte así de contenta, como descubriendo algo re nuevo. Me encanta cuando te puedo mostrar cosas que no conocías o cuando descubrimos juntos algo por primera vez.

No quiero que pierdas nunca esas ganas de sorprenderte con las cosas, Nazarena. Ver cómo disfrutás vos me hace disfrutar el doble a mí. Ojalá podamos seguir conociendo un millón de lugares más, siempre agarrados de la mano como ese día.`,
    firma: "",
    foto: "",
  },
  {
    id: 6,
    titulo: "Nuestros códigos y nuestras risas",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `Me encanta que tengamos nuestras propias boludeces que nadie más entiende. Con vos me río distinto, más de verdad, porque no hay que caretear nada. Nos miramos y ya sabemos qué está pensando el otro, y eso no se consigue con cualquiera, mi reina.

Me mato de risa cuando arrancamos a jodernos con nuestras madres —vos con la mía y yo con la tuya— hasta que te termino ganando porque te quedás sin respuesta rápida. Te quiero matar cuando te hacés la seria, pero en el fondo me encanta. Gracias por ser mi novia, pero sobre todo por ser mi mejor amiga para pelotudear.`,
    firma: "",
    foto: "",
  },
  {
    id: 7,
    titulo: "Sin miedo a lo que siento por vos",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `Muchas veces te dije que no quería descubrir qué es exactamente lo que más me gusta de vos, porque me da miedo encontrar algo puntual y que algún día eso se termine. Capaz suena medio tonto, pero es lo que siento de verdad: vos siendo simplemente vos ya me enamorás.

Con el tiempo me di cuenta de que no es una sola cosa, sos vos entera. Tu carácter, tus locuras, tus gestos, cómo me cuidás y cómo sos cuando nadie te mira. No necesito hacer una lista de por qué te amo, amor. Te amo porque sos Nazarena y porque estar con vos es lo más real que tengo.`,
    firma: "",
    foto: "",
  },
  {
    id: 8,
    titulo: "El recuerdo que siempre voy a guardar",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `Hay cosas que no te olvidás nunca más en la vida, y para mí la primera vez que estuvimos juntos, cuando hicimos el amor por primera vez, es una de esas. No te lo digo por cursi, te lo digo porque me acuerdo de sentir que no existía nada más alrededor, solamente vos y yo.

Todavía hoy, cada vez que te abrazo de noche o nos quedamos quietos sin hablar, se me viene ese recuerdo y me da una sensación re linda. Gracias por haber confiado así en mí, mi bebota, y por hacerme sentir siempre tan cerca tuyo.`,
    firma: "",
    foto: "",
  },
  {
    id: 9,
    titulo: "Nuestro propio equipo",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `Si me pongo a pensar en todo lo que compartimos, somos un re equipo, mami. Miramos Naruto, vemos Avengers, hinchamos por Boca y nos prendemos en cualquier cosa que se nos cruce. Todo es más divertido cuando lo compartimos.

Y cuando pienso más adelante, me encanta que los dos queramos lo mismo: nuestra casa, una familia y nuestros dos hijos. Capaz hoy todavía falta para llegar a eso, pero saber que estamos los dos en la misma y que te imagino en mi futuro me da un montón de paz.`,
    firma: "",
    foto: "",
  },
  {
    id: 10,
    titulo: "Aunque el camino a veces cueste",
    fecha: "",        // "AAAA-MM-DD"
    categoria: "",
    intro: "",
    contenido: `Sé que no todo fue color de rosas desde el 2022 y que pasamos por momentos complicados, días pesados y peleas como cualquier pareja. Pero ¿sabés qué es lo loco? Que cuando intento acordarme bien de qué peleábamos o qué fue tan difícil, me cuesta un montón traerlo a la cabeza.

Siento que eso pasa porque lo bueno que vivimos tapa todo lo demás. Al final del día siempre elegimos hablarnos y seguir para adelante juntos. Si alguna vez vuelve a tocar una etapa fea, acordate de que ya pasamos varias y acá seguimos, más firmes que nunca.`,
    firma: "",
    foto: "",
  }
];
