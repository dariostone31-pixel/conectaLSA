/* =========================================================
   ConectaLSA · Contenidos propios
   Estructura de niveles equivalente a la de ComuSeñas (vocales, consonantes,
   colores, días, meses, saludos y cortesía) con textos, organización y videos PROPIOS.
   Los videos los graban y validan referentes sordos desde el Modo referente
   (o se cargan como archivos en media/senas/ y se declaran en C.MEDIA).
   ========================================================= */
window.App = window.App || {};
(function (App) {
  "use strict";
  var C = App.CONTENT = {};

  /* ---------- Señas ---------- */
  var ITEMS = C.ITEMS = {};
  function add(level, kind, label, o) {
    o = o || {};
    var id = o.id || (kind === "letra" ? "letra-" + label.toLowerCase() : App_slug(label));
    ITEMS[id] = { id: id, level: level, kind: kind, label: label, write: o.write || label, alt: o.alt || [], uso: o.uso || "",
      cara: o.cara || "", aiLabel: kind === "letra" ? label : id };
  }
  function App_slug(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[¿?¡!]/g, "").trim().replace(/\s+/g, "-"); }

  var EJ = { A: "Ana", E: "Elena", I: "Iván", O: "Omar", U: "Úrsula", B: "Bruno", C: "Carla", D: "Diego", F: "Flor", G: "Gabi", H: "Hugo", J: "Juana", K: "Karen", L: "Lucas", M: "Mora", N: "Nico", "Ñ": "Ñandú", P: "Paula", Q: "Quique", R: "Rocío", S: "Sofi", T: "Tomás", V: "Vale", W: "Walter", X: "Ximena", Y: "Yanina", Z: "Zoe" };
  "A E I O U".split(" ").forEach(function (l) { add("vocales", "letra", l, { uso: "Vocal. Ejemplo para deletrear: " + EJ[l] + "." }); });
  [["cons1", "B C D F G"], ["cons2", "H J K L M"], ["cons3", "N Ñ P Q R S"], ["cons4", "T V W X Y Z"]].forEach(function (g) {
    g[1].split(" ").forEach(function (l) { add(g[0], "letra", l, { uso: "Consonante. Ejemplo para deletrear: " + EJ[l] + "." }); });
  });
  /* La LL salió del abecedario español en 2010 (la RAE la sacó como letra), pero muchas escuelas
     la siguen enseñando. Se suma como seña aparte, con su propio id «ll» y su video ll.mp4.
     No es parte del deletreo: aparece en el nivel 7 como una seña más. Pendiente de validación. */
  add("cons3", "palabra", "LL", { uso: "Dígrafo. Muchas escuelas todavía lo enseñan como letra aparte." });
  /* La RR, igual que la LL: salió del abecedario español en 2010 y muchas escuelas la siguen enseñando.
     Va como seña aparte, con su propio id «rr» y su video rr.mp4. Pendiente de validación. */
  add("cons3", "palabra", "RR", { uso: "Dígrafo. Muchas escuelas todavía lo enseñan como letra aparte." });
  [["Rojo", "Como el semáforo cuando hay que frenar."], ["Azul", "Como el cielo de una tarde despejada."], ["Amarillo", "Como el sol o un limón."], ["Verde", "Como el pasto o una hoja."],
   ["Blanco", "Como la nieve o una hoja de papel."], ["Negro", "Como el cielo de noche."], ["Gris", "Como una nube de lluvia."], ["Marrón", "Como la tierra o el chocolate.", ["cafe", "café"]],
   ["Naranja", "Como la fruta del mismo nombre."], ["Violeta", "Como una berenjena.", ["morado", "lila"]], ["Rosa", "Como un chicle de frutilla.", ["rosado"]], ["Celeste", "Como la bandera argentina."]
  ].forEach(function (c) { add("colores", "palabra", c[0], { uso: c[1], alt: c[2] }); });
  [["Lunes", "El primer día de la semana laboral."], ["Martes", "El segundo día de la semana."], ["Miércoles", "La mitad de la semana."], ["Jueves", "Falta poco para el fin de semana."],
   ["Viernes", "El último día de la semana laboral."], ["Sábado", "Primer día del fin de semana."], ["Domingo", "Último día del fin de semana."]
  ].forEach(function (c) { add("dias", "palabra", c[0], { uso: c[1] }); });
  [["Enero", "Pleno verano y vacaciones."], ["Febrero", "Mes de carnaval."], ["Marzo", "Empiezan las clases."], ["Abril", "Otoño."], ["Mayo", "El 25 es feriado patrio."], ["Junio", "Empieza el invierno."],
   ["Julio", "Vacaciones de invierno."], ["Agosto", "Mes de la Pachamama."], ["Septiembre", "Llega la primavera.", ["setiembre"]], ["Octubre", "Primavera en flor."], ["Noviembre", "Se acerca fin de año."], ["Diciembre", "Fiestas y fin de las clases."]
  ].forEach(function (c) { add("meses", "palabra", c[0], { uso: c[1], alt: c[2] }); });
  [["Hola", "Para saludar a cualquier persona.", null, "saludo"], ["Chau", "Para despedirte.", ["adios", "adiós"], "saludo"], ["Buen día", "Saludo de la mañana.", ["buenos dias", "buenos días"], "saludo"],
   ["Buenas tardes", "Saludo después del mediodía.", null, "saludo"], ["Buenas noches", "Saludo al anochecer o para despedirte de noche.", null, "saludo"], ["¿Cómo estás?", "Para preguntar cómo está la otra persona.", ["como estas", "como andas", "cómo andás"], "pregunta"], ["Bien", "Para responder que estás bien.", null, "afirmar"]
  ].forEach(function (c) { add("saludos1", "frase", c[0], { uso: c[1], alt: c[2], cara: c[3] }); });
  [["Gracias", "Para agradecer.", null, "saludo"], ["Por favor", "Para pedir algo con amabilidad.", null, "tranquila"], ["Perdón", "Para disculparte.", ["disculpa", "disculpá", "perdon"], "tranquila"], ["De nada", "Para responder a un «gracias».", null, "saludo"],
   ["Mucho gusto", "Cuando conocés a alguien.", ["encantado", "encantada"], "saludo"], ["Me llamo", "Para decir tu nombre (después lo deletreás).", null, "tranquila"], ["¿Cómo te llamás?", "Para preguntar el nombre.", ["como te llamas", "cual es tu nombre"], "pregunta"], ["Nos vemos", "Para despedirte hasta la próxima.", ["hasta luego"], "saludo"]
  ].forEach(function (c) { add("saludos2", "frase", c[0], { uso: c[1], alt: c[2], cara: c[3] }); });

  /* ---------- Consejos (propios). Equivalen a los «advices» de ComuSeñas, ampliados. ---------- */
  C.CONSEJOS = [
    { id: "parametros", ico: "🧩", title: "Las partes de una seña", short: "Forma, orientación, lugar, movimiento y cara.",
      body: ["Cada seña combina cinco elementos al mismo tiempo. Si cambia uno, puede cambiar el significado.", "**Configuración:** la forma de la mano.", "**Orientación:** hacia dónde mira la palma.", "**Ubicación:** dónde se hace (frente a la cara, al pecho, en el espacio).", "**Movimiento:** cómo se desplaza la mano.", "**Rasgos no manuales:** expresión de la cara, mirada y postura."] },
    { id: "espacio", ico: "🔲", title: "El espacio para señar", short: "Frente a tu cuerpo, de la cintura a la cabeza.",
      body: ["Las señas se hacen en un espacio imaginario frente a tu cuerpo, desde la cintura hasta un poco arriba de la cabeza.", "Para practicar con la cámara, alejate lo suficiente para que se vean tu mano y tu cara.", "Las letras del alfabeto manual se hacen a la altura del hombro de tu mano dominante, con la palma hacia la otra persona."] },
    { id: "cara", ico: "🙂", title: "Cara y mirada", short: "La expresión también es lengua.",
      body: ["En LSA la cara no es un adorno: marca preguntas, emociones e intensidad.", "En una pregunta como «¿Cómo te llamás?», la expresión de pregunta es parte de la seña.", "Mantené el contacto visual con la persona con la que conversás.", "La cámara de la app mira solo la mano: la expresión la evalúa una persona."] },
    { id: "mano", ico: "✋", title: "Tu mano dominante", short: "Usá siempre la misma.",
      body: ["La mano dominante es la que más usás (con la que escribís). Hace las señas de una mano y el deletreo.", "Si sos zurdo o zurda, señá con la izquierda: es correcto.", "Lo importante es no cambiar de mano en medio de una conversación.", "En Ajustes podés elegir tu mano dominante y ver los videos en espejo."] },
    { id: "camara", ico: "📷", title: "Practicar con la cámara", short: "Luz de frente y la mano en el recuadro.",
      body: ["Buscá luz de frente (una ventana o una lámpara delante tuyo, no detrás).", "Mostrá la mano completa dentro del recuadro, sin tapar dedos.", "La app te avisa si hay poca luz o si estás muy cerca o muy lejos.", "La cámara de práctica **no graba**: analiza cada imagen en el momento y la descarta. (El Modo referente es aparte: ahí se graba a propósito, con la clave y con aviso.)", "Si sabés que la hacés bien y no te reconoce, no es tu culpa: tocá «Marcar como lograda»."] }
  ];

  /* Imágenes de los consejos («Para señar mejor»).
     Las prepara el equipo con personas reales o dibujos simples: NO son señas
     inventadas ni imágenes hechas con IA. Si un archivo todavía no está,
     la app simplemente muestra el consejo sin imagen. */
  /* Interruptor: se pone en true cuando las imágenes ya están subidas a
     img/consejos/. Mientras esté en false, la app no las pide (así no hay
     pedidos de archivos que todavía no existen). */
  C.CONSEJO_IMG_ACTIVAS = true;
  C.CONSEJO_IMG = {
    parametros: { src: "img/consejos/parametros.jpg",
      alt: "Dibujo de una mano en el centro y cinco recuadros alrededor: forma de la mano, orientación, lugar, movimiento y expresión de la cara." },
    espacio: { src: "img/consejos/espacio.jpg",
      alt: "Silueta de una persona de frente con un rectángulo punteado que va desde la cintura hasta arriba de la cabeza, y una cámara que encuadra ese rectángulo." },
    cara: { src: "img/consejos/cara.jpg",
      alt: "Dos caras iguales: una con las cejas levantadas y la boca en forma de o, como para preguntar, y otra sonriendo." },
    mano: { src: "img/consejos/mano.jpg",
      alt: "Dos manos abiertas sobre un fondo claro: la derecha marcada en azul y la izquierda en gris tenue." },
    camara: { src: "img/consejos/camara.jpg",
      alt: "Una persona sentada frente a una ventana, con la computadora delante y una mano dentro del recuadro de la cámara." }
  };

  /* ---------- Niveles (equivalentes funcionales a los de ComuSeñas, organización propia) ---------- */
  C.LEVELS = [
    { id: "vocales", n: 1, title: "Vocales", ico: "🅰️", color: "#C5D52F", tip: "mano", groups: [["A", "E", "I"], ["O", "U"]] },
    { id: "colores", n: 2, title: "Colores", ico: "🎨", color: "#C43E8E", tip: "parametros", groups: [["rojo", "azul", "amarillo", "verde"], ["blanco", "negro", "gris", "marron"], ["naranja", "violeta", "rosa", "celeste"]] },
    { id: "dias", n: 3, title: "Días de la semana", ico: "📆", color: "#2D2A63", tip: "espacio", groups: [["lunes", "martes", "miercoles", "jueves"], ["viernes", "sabado", "domingo"]] },
    { id: "saludos1", n: 4, title: "Saludos y cortesía 1", ico: "👋", color: "#B45309", tip: "cara", groups: [["hola", "chau", "buen-dia"], ["buenas-tardes", "buenas-noches", "como-estas", "bien"]] },
    { id: "cons1", n: 5, title: "Consonantes B a G", ico: "🔡", color: "#C5D52F", tip: "camara", groups: [["B", "C", "D"], ["F", "G"]] },
    { id: "cons2", n: 6, title: "Consonantes H a M", ico: "🔡", color: "#B4C42A", tip: "mano", groups: [["H", "J", "K"], ["L", "M"]] },
    { id: "cons3", n: 7, title: "Consonantes N a S", ico: "🔡", color: "#DCE77A", tip: "espacio", groups: [["N", "Ñ", "P", "Q"], ["R", "S", "ll", "rr"]] },
    { id: "cons4", n: 8, title: "Consonantes T a Z", ico: "🔡", color: "#2D2A63", tip: "camara", groups: [["T", "V", "W"], ["X", "Y", "Z"]] },
    { id: "meses", n: 9, title: "Meses del año", ico: "🗓️", color: "#0F766E", tip: "parametros", groups: [["enero", "febrero", "marzo", "abril"], ["mayo", "junio", "julio", "agosto"], ["septiembre", "octubre", "noviembre", "diciembre"]] },
    { id: "saludos2", n: 10, title: "Saludos y cortesía 2", ico: "🤝", color: "#C5D52F", tip: "cara", groups: [["gracias", "por-favor", "perdon", "de-nada"], ["mucho-gusto", "me-llamo", "como-te-llamas", "nos-vemos"]] }
  ];
  // Normaliza ids de los grupos y arma las lecciones: una por grupo + «Desafío del nivel».
  C.LEVELS.forEach(function (lv) {
    lv.lessons = lv.groups.map(function (g, i) {
      var ids = g.map(function (x) { return /^[A-ZÑ]$/.test(x) ? "letra-" + x.toLowerCase() : x; });
      return { id: "l" + (i + 1), title: ids.map(function (id) { return ITEMS[id].label; }).join(", "), items: ids };
    });
    var all = []; lv.lessons.forEach(function (l) { all = all.concat(l.items); });
    lv.items = all;
    lv.lessons.push({ id: "desafio", title: "Desafío del nivel", items: all, challenge: true });
    lv.desc = all.length + " señas · " + (lv.lessons.length - 1) + " lecciones + desafío";
  });

  /* Palabras para deletrear (juego) */
  C.DELETREO = ["SOL", "LUNA", "MATE", "CASA", "AMIGO", "ESCUELA", "FAMILIA", "GRACIAS", "NUBE", "SEÑA"];

  /* ---------- La cara también habla ----------
     Lo pidió la comunidad sorda: como la app no analiza el rostro, cada
     práctica tiene que recordar cómo acompañar con la cara. Son expresiones
     generales de la lengua de señas (no una seña inventada). */
  C.CARAS = [
    { id: "tranquila", name: "Cara tranquila",
      como: "Cejas y boca en reposo, mirada al frente. La cara acompaña sin llamar la atención.",
      cuando: "Para nombrar cosas: colores, días, meses, letras y la mayoría de las palabras.",
      ejemplo: "Azul · Lunes · la letra M" },
    { id: "pregunta", name: "Cara de pregunta",
      como: "Cejas levantadas y un poco hacia adentro, ojos más abiertos, boca en «o». La cabeza puede inclinarse apenas.",
      cuando: "En toda la seña que pregunta. La cara hace la pregunta tanto como las manos.",
      ejemplo: "¿Cómo estás? · ¿Cómo te llamás?" },
    { id: "afirmar", name: "Cara de afirmar",
      como: "Cejas relajadas y un movimiento corto de cabeza para arriba y abajo, al mismo tiempo que la seña.",
      cuando: "Para responder que sí, que estás bien o que entendiste.",
      ejemplo: "Bien · Sí · De acuerdo" },
    { id: "saludo", name: "Cara de saludo",
      como: "Sonrisa suave y mirada a los ojos de la otra persona, con las cejas apenas levantadas al empezar.",
      cuando: "Al saludar, agradecer o despedirte.",
      ejemplo: "Hola · Gracias · Nos vemos" },
    { id: "enfasis", name: "Cara de intensidad",
      como: "Ojos entrecerrados, mejillas marcadas y un movimiento más rápido o más amplio de la mano.",
      cuando: "Cuando algo es mucho, muy grande o muy fuerte. La cara marca la intensidad.",
      ejemplo: "Mucho · Muy lejos · ¡Qué lindo!" }
  ];

  /** Qué expresión le toca a cada seña. Si no tiene una indicada, va la tranquila. */
  App.caraDe = function (it) {
    if (!it) return C.CARAS[0];
    var id = it.cara || (it.label && it.label.indexOf("?") >= 0 ? "pregunta" : "tranquila");
    for (var i = 0; i < C.CARAS.length; i++) if (C.CARAS[i].id === id) return C.CARAS[i];
    return C.CARAS[0];
  };
  /** Cara sugerida al deletrear: va tranquila, salvo que la palabra sea una pregunta. */
  App.caraDePalabra = function (palabra) {
    var t = String(palabra || "");
    return t.indexOf("?") >= 0 ? App.caraDe({ cara: "pregunta" }) : C.CARAS[0];
  };

  /* Videos cargados como archivos. Ej.: C.MEDIA["hola"] = { src: "media/senas/hola.mp4", signer: "…", validatedBy: "…" }
     Van en media/senas/<id>.mp4. Mientras "validatedBy" esté vacío, la app muestra «Pendiente de validación». */
  C.MEDIA = {
    "letra-a": { src: "media/senas/letra-a.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-e": { src: "media/senas/letra-e.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-i": { src: "media/senas/letra-i.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-o": { src: "media/senas/letra-o.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-u": { src: "media/senas/letra-u.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "rojo": { src: "media/senas/rojo.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "azul": { src: "media/senas/color-azul.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "amarillo": { src: "media/senas/color-amarillo.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "verde": { src: "media/senas/verde.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "blanco": { src: "media/senas/blanco.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "negro": { src: "media/senas/negro.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "gris": { src: "media/senas/gris.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "marron": { src: "media/senas/marron.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "naranja": { src: "media/senas/naranja.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "violeta": { src: "media/senas/violeta.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "rosa": { src: "media/senas/rosa.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "celeste": { src: "media/senas/celeste.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "lunes": { src: "media/senas/lunes.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "martes": { src: "media/senas/martes.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "miercoles": { src: "media/senas/miercoles.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "jueves": { src: "media/senas/jueves.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "viernes": { src: "media/senas/viernes.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "sabado": { src: "media/senas/sabado.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "domingo": { src: "media/senas/domingo.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "hola": { src: "media/senas/hola.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "chau": { src: "media/senas/chau.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "buen-dia": { src: "media/senas/buen-dia.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "buenas-tardes": { src: "media/senas/buenas-tardes.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "buenas-noches": { src: "media/senas/buenas-noches.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "como-estas": { src: "media/senas/como-estas.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "bien": { src: "media/senas/bien.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-h": { src: "media/senas/letra-h.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-j": { src: "media/senas/letra-j.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-k": { src: "media/senas/letra-k.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-l": { src: "media/senas/letra-l.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-m": { src: "media/senas/letra-m.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "gracias": { src: "media/senas/gracias.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "por-favor": { src: "media/senas/por-favor.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "perdon": { src: "media/senas/perdon.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "de-nada": { src: "media/senas/de-nada.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "mucho-gusto": { src: "media/senas/mucho-gusto.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "me-llamo": { src: "media/senas/yo-me-llamo.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "ll": { src: "media/senas/ll.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "como-te-llamas": { src: "media/senas/como-te-llamas.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "nos-vemos": { src: "media/senas/nos-vemos.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-b": { src: "media/senas/letra-b.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-c": { src: "media/senas/letra-c.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-d": { src: "media/senas/letra-d.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-f": { src: "media/senas/letra-f.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-g": { src: "media/senas/letra-g.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-n": { src: "media/senas/letra-n.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-ñ": { src: "media/senas/letra-ñ.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-p": { src: "media/senas/letra-p.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-q": { src: "media/senas/letra-q.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-r": { src: "media/senas/letra-r.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-s": { src: "media/senas/letra-s.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-t": { src: "media/senas/letra-t.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-v": { src: "media/senas/letra-v.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-w": { src: "media/senas/letra-w.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-x": { src: "media/senas/letra-x.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-y": { src: "media/senas/letra-y.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "letra-z": { src: "media/senas/letra-z.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "enero": { src: "media/senas/enero.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "febrero": { src: "media/senas/febrero.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "marzo": { src: "media/senas/marzo.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "abril": { src: "media/senas/abril.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "mayo": { src: "media/senas/mayo.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "junio": { src: "media/senas/junio.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "julio": { src: "media/senas/julio.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "agosto": { src: "media/senas/agosto.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "septiembre": { src: "media/senas/septiembre.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "octubre": { src: "media/senas/octubre.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "noviembre": { src: "media/senas/noviembre.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "diciembre": { src: "media/senas/diciembre.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
    "rr": { src: "media/senas/rr.mp4", signer: "Alexis Joel Gonzalez", validatedBy: "" },
  };

  /* ---------- Ayudantes ---------- */
  App.level = function (id) { for (var i = 0; i < C.LEVELS.length; i++) if (C.LEVELS[i].id === id) return C.LEVELS[i]; return null; };
  App.lesson = function (lv, lid) { lv = typeof lv === "string" ? App.level(lv) : lv; if (!lv) return null; for (var i = 0; i < lv.lessons.length; i++) if (lv.lessons[i].id === lid) return lv.lessons[i]; return null; };
  App.levelProgress = function (lid) {
    var lv = App.level(lid), p = App.P(); if (!lv || !p) return { done: 0, total: 0, pct: 0, stars: 0, max: 0 };
    var done = 0, stars = 0;
    lv.lessons.forEach(function (l) { var s = p.stars[lv.id + "/" + l.id] || 0; if (s) done++; stars += s; });
    return { done: done, total: lv.lessons.length, pct: done / lv.lessons.length, stars: stars, max: lv.lessons.length * 3 };
  };
  App.nextLesson = function () {
    var p = App.P(); if (!p) return null;
    for (var i = 0; i < C.LEVELS.length; i++) {
      var lv = C.LEVELS[i];
      for (var j = 0; j < lv.lessons.length; j++) if (!p.stars[lv.id + "/" + lv.lessons[j].id]) return { level: lv, lesson: lv.lessons[j] };
    }
    return null;
  };
  App.itemTitle = function (it) { return it.kind === "letra" ? "Letra " + it.label : it.label; };
  App.allItems = function () { return Object.keys(ITEMS).map(function (k) { return ITEMS[k]; }); };
})(window.App);
