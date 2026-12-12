/* =========================================================
   ConectaLSA · Presentación (#/presentacion)
   Landing pública dentro de la app: muestra qué es, cómo se usa,
   qué la hace confiable y lleva a empezar.
   - Funciona sin perfil (está en NOPROFILE de main.js).
   - Las imágenes son capturas reales de la app y fotogramas de los
     videos que grabaron las personas sordas: no hay nada inventado.
   - Ninguna seña ni descripción de la cara se inventa acá.
   ========================================================= */
window.App = window.App || {};
(function (App) {
  "use strict";

  /* Íconos institucionales en línea (Font Awesome Free 5 · CC BY 4.0 · fontawesome.com/license).
     Se dibujan con el color del texto, así funcionan en modo oscuro y alto contraste. */
  /* Los dos íconos que adjuntaste, tal como vienen del portal municipal (Font Awesome Free 5,
     CC BY 4.0). Sólo se usan junto a los datos de contacto del pie. */
  var MUI = {
    telefono: '<svg class="mui-ico" viewBox="0 0 512 512" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"/></svg>',
    ubicacion: '<svg class="mui-ico" viewBox="0 0 384 512" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"/></svg>',
    correo: '<span class="lp-pie-ico-txt" aria-hidden="true">@</span>',
    facebook: '<svg class="mui-ico" viewBox="0 0 320 512" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/></svg>',
  };
  var FA = {
    "home": 'M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z',
    "users": 'M96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm448 0c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm32 32h-64c-17.6 0-33.5 7.1-45.1 18.6 40.3 22.1 68.9 62 75.1 109.4h66c17.7 0 32-14.3 32-32v-32c0-35.3-28.7-64-64-64zm-256 0c61.9 0 112-50.1 112-112S381.9 32 320 32 208 82.1 208 144s50.1 112 112 112zm76.8 32h-8.3c-20.8 10-43.9 16-68.5 16s-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48v-28.8c0-63.6-51.6-115.2-115.2-115.2zm-223.7-13.4C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z',
    "escudo": 'M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z',
    "calendario": 'M0 464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V192H0v272zm320-196c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM192 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12h-40c-6.6 0-12-5.4-12-12v-40zM64 268c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zm0 128c0-6.6 5.4-12 12-12h40c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM400 64h-48V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H160V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48H48C21.5 64 0 85.5 0 112v48h448v-48c0-26.5-21.5-48-48-48z',
    "paleta": 'M204.3 5C104.9 24.4 24.8 104.3 5.2 203.4c-37 187 131.7 326.4 258.8 306.7 41.2-6.4 61.4-54.6 42.5-91.7-23.1-45.4 9.9-98.4 60.9-98.4h79.7c35.8 0 64.8-29.6 64.9-65.3C511.5 97.1 368.1-26.9 204.3 5zM96 320c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm32-128c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128-64c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128 64c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z',
    "flecha": 'M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z'
  };
  function fa(nombre) {
    var d = FA[nombre]; if (!d) return "";
    return '<svg class="mui-ico" viewBox="0 0 576 512" aria-hidden="true" focusable="false"><path d="' + d + '"></path></svg>';
  }

  var V = App.views = App.views || {};
  var C = App.CONTENT, esc = App.esc;

  /* Los números se calculan solos: si mañana hay más señas con video, la
     portada se actualiza sin tocar nada. */
  function cuenta() {
    var total = Object.keys(C.ITEMS).length;
    var conVideo = 0, validados = 0;
    try {
      var st = App.Media && App.Media.status ? App.Media.status() : null;
      if (st) { conVideo = st.videos; validados = st.validated; }
    } catch (e) {}
    var niveles = C.LEVELS.length;
    var pasos = 0;
    C.LEVELS.forEach(function (lv) { pasos += (lv.lessons || []).length; });
    return { total: total, videos: conVideo || total, validados: validados, niveles: niveles, pasos: pasos };
  }

  function empezar() {
    App.go(App.profiles && App.profiles().length ? "#/entrar" : "#/bienvenida");
  }

  /* =========================================================
     Animaciones de la presentación (capa aparte, 1.6.0)
     - Solo agrega clases: .lp-anim en el contenedor y .lp-rev / .lp-in
       en los elementos que ya existen. No cambia HTML, textos ni eventos.
     - Si el navegador no tiene IntersectionObserver, si la persona pidió
       «reducir movimiento» (en el sistema o en Ajustes) o si algo falla,
       no se agrega .lp-anim y la página se ve exactamente como antes.
     - Devuelve una función para cortar todo al salir de la pantalla.
     ========================================================= */
  function animarPresentacion(root) {
    var sinNada = function () {};
    var l = root && root.querySelector ? root.querySelector(".landing") : null;
    if (!l) return sinNada;
    if (!("IntersectionObserver" in window)) return sinNada;
    /* Si la persona pidió «reducir animaciones» dentro de la app, no se anima nada.
       Si lo pidió en el sistema (Windows, Chrome), se usa una versión suave:
       solo aparece y desaparece el contenido, sin desplazamientos ni escalas. */
    var suave = false;
    try {
      if (document.documentElement.getAttribute("data-motion") === "reduce") return sinNada;
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) suave = true;
    } catch (e) {}

    /* Qué aparece y con qué retardo, en grupos. El escalonado se corta a 480 ms
       para que ninguna tarjeta tarde en entrar. */
    var PLAN = [
      [".lp-cinta .lp-dato", 60],
      [".lp-sec > .lp-wrap > .lp-eyebrow", 70],
      [".lp-sec > .lp-wrap > h2", 70],
      [".lp-sec > .lp-wrap > .lp-lead", 70],
      [".lp-pasos > .lp-paso", 110],
      [".lp-funciones > .lp-funcion", 80],
      [".lp-tarjetas > .lp-tarjeta", 110],
      [".lp-cita blockquote", 0],
      [".lp-cita cite", 110],
      [".lp-faq > details", 55],
      [".lp-cierre", 0],
      [".lp-pie-grid > div", 80],
      [".lp-pie .lp-firma", 40]
    ];
    var vistos = [], animables = [];
    PLAN.forEach(function (par) {
      var lista = Array.prototype.slice.call(l.querySelectorAll(par[0]));
      lista.forEach(function (el, i) {
        if (vistos.indexOf(el) >= 0) return;
        vistos.push(el); animables.push(el);
        el.classList.add("lp-rev");
        el.style.transitionDelay = Math.min(i * par[1], 480) + "ms";
      });
    });
    if (!animables.length) return sinNada;

    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        revelar(e.target);
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.02 });

    function revelar(el) {
      if (!el || el.classList.contains("lp-in")) return;
      el.classList.add("lp-in");
      io.unobserve(el);
    }

    /* Red de seguridad: si alguna figura queda justo sobre el borde inferior
       (o el navegador no dispara el observador), una pasada al desplazar la
       muestra igual. Nunca queda contenido invisible. */
    var pendiente = false;
    function pasar() {
      pendiente = false;
      var alto = window.innerHeight || 0;
      animables.forEach(function (el) {
        if (el.classList.contains("lp-in")) return;
        var r = el.getBoundingClientRect();
        if (r.top <= alto - 4 && r.bottom >= 0) revelar(el);
      });
    }
    function alDesplazar() {
      if (pendiente) return;
      pendiente = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(pasar);
      else setTimeout(pasar, 60);
    }

    /* La clase se agrega recién ahora, con los elementos ya listos: así no hay
       ningún parpadeo ni queda nada oculto si algo no llega a correr. */
    if (suave) l.classList.add("lp-suave");
    l.classList.add("lp-anim");
    animables.forEach(function (el) { io.observe(el); });
    window.addEventListener("scroll", alDesplazar, { passive: true });
    window.addEventListener("resize", alDesplazar, { passive: true });

    var vivo = true;
    return function () {
      if (!vivo) return;
      vivo = false;
      io.disconnect();
      window.removeEventListener("scroll", alDesplazar);
      window.removeEventListener("resize", alDesplazar);
      animables.forEach(function (el) { el.style.transitionDelay = ""; });
    };
  }

  V.presentacion = function (root) {
    var n = cuenta();
    var hayPerfil = !!(App.profiles && App.profiles().length);
    document.body.classList.add("landing-mode");

    root.innerHTML =
    '<div class="landing">' +

      /* ---------------- BARRA ---------------- */
      '<header class="lp-header"><div class="lp-wrap">' +
        '<a class="lp-marca" href="#/bienvenida" aria-label="ConectaLSA, ir al inicio">' +
          '<img src="icons/logo-blanco.svg" alt="" width="28" height="28">' +
          '<span><b>ConectaLSA</b><small>Lengua de Señas Argentina</small></span>' +
        '</a>' +
        '<img class="muni-logo" src="img/muni/logo-muni-blanco.png" alt="Municipalidad de San Salvador de Jujuy" />' +
        '<button class="lp-btn lp-btn-mini" type="button" data-empezar>Entrar</button>' +
      '</div></header>' +

      /* ---------------- PORTADA ---------------- */
      '<section class="lp-hero">' +
        '<div class="lp-wrap">' +
          '<div>' +
            '<span class="lp-kicker"><span class="dot"></span> Lengua de Señas Argentina · Jujuy</span>' +
            '<h1>Aprender <span class="lp-mark">lengua de señas</span>, con las manos de verdad.</h1>' +
            '<p class="lp-bajada">ConectaLSA es una app gratuita para que chicos y adolescentes aprendan LSA con ' +
              '<b>' + n.videos + ' videos de personas sordas</b>, práctica con la cámara y juegos. Sin cuentas, sin publicidad y sin recolección de datos.</p>' +
            '<div class="lp-acciones">' +
              '<button class="lp-btn lp-btn-solido lp-btn-grande" type="button" data-empezar>Entrar <span class="lp-flecha" aria-hidden="true">→</span></button>' +
              '<button class="lp-btn lp-btn-vidrio" type="button" data-ir="lp-como">Cómo funciona</button>' +
            '</div>' +
            '<div class="lp-micro">' +
              '<span><span class="tick">✓</span> ' + n.niveles + ' niveles · ' + n.total + ' señas</span>' +
              '<span><span class="tick">✓</span> Se usa sin internet después de la primera vez</span>' +
              '<span><span class="tick">✓</span> Sin registro ni publicidad</span>' +
            '</div>' +
          '</div>' +
          '<div class="lp-phones">' +
            '<div class="lp-phone lp-phone-1"><img src="img/landing-app-niveles.jpg" alt="Pantalla de niveles de ConectaLSA" width="352" height="632" loading="lazy" decoding="async"></div>' +
            '<div class="lp-phone lp-phone-2"><img src="img/landing-app-leccion.jpg" alt="Lección con el video de una seña y los botones Lento, Repetir y Espejo" width="352" height="632" decoding="async"></div>' +
            '<div class="lp-phone lp-phone-3"><img src="img/landing-app-deletreo.jpg" alt="Juego para deletrear el nombre con el alfabeto manual" width="352" height="632" loading="lazy" decoding="async"></div>' +
            '<div class="lp-flota"><span class="lp-flota-ico" aria-hidden="true">' + App.ico("estrella-llena") + '</span>' +
              '<span><b>' + n.videos + ' videos</b><small>grabados por personas sordas</small></span></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* ---------------- CINTA DE DATOS ---------------- */
      '<section class="lp-cinta" aria-label="La app en números"><div class="lp-wrap"><div class="lp-datos">' +
        '<div class="lp-dato"><b>' + n.videos + '</b><span>señas con video</span></div>' +
        '<div class="lp-dato"><b>' + n.niveles + '</b><span>niveles, de vocales a meses</span></div>' +
        '<div class="lp-dato"><b>' + n.pasos + '</b><span>lecciones y desafíos</span></div>' +
        '<div class="lp-dato"><b>&lt; 1 MB</b><span>para empezar a usarla</span></div>' +
      '</div></div></section>' +

      /* ---------------- FILETE DE LA GUARDA ---------------- */
      '<div class="lp-filete" role="presentation"></div>' +

      /* ---------------- ROL INSTITUCIONAL ---------------- */
      '<section class="lp-sec tight"><div class="lp-wrap">' +
        '<span class="lp-eyebrow">Quién hace qué</span>' +
        '<h2>Una herramienta del Punto Digital, sostenida por la Municipalidad</h2>' +
        '<div class="lp-rol con-guarda">' +
          '<article><span class="lp-rol-ico" aria-hidden="true">' + fa("home") + '</span><h3>El Punto Digital Jorge Cafrune</h3>' +
            '<p>Es el espacio de inclusión digital de la Dirección de Innovación donde nació el proyecto: allí se grabaron ' +
            'las señas con personas de la comunidad sorda y se prueba la app con chicos y docentes.</p></article>' +
          '<article><span class="lp-rol-ico" aria-hidden="true">' + fa("users") + '</span><h3>La Municipalidad de San Salvador de Jujuy</h3>' +
            '<p>Sostiene el espacio, el equipamiento y la articulación con escuelas. La app es gratuita, no tiene publicidad ' +
            'y no pide datos personales: funciona en el celular de la familia, en la escuela y en el barrio.</p></article>' +
          '<article><span class="lp-rol-ico" aria-hidden="true">' + fa("escudo") + '</span><h3>La comunidad sorda</h3>' +
            '<p>Las 75 señas las enseñan personas sordas y las valida un segundo referente sordo. La app es una herramienta ' +
            'de práctica: no reemplaza a un intérprete ni a un docente sordo.</p></article>' +
        '</div>' +
      '</div></section>' +

      /* ---------------- CÓMO FUNCIONA ---------------- */
      '<section class="lp-sec" id="lp-como"><div class="lp-wrap">' +
        '<span class="lp-eyebrow">Cómo funciona</span>' +
        '<h2>Tres pasos y ya estás señalando</h2>' +
        '<p class="lp-lead">No hay que crear una cuenta ni poner el correo. Se elige un nombre, un dibujito y listo: ' +
          'el progreso queda guardado en ese dispositivo.</p>' +
        '<div class="lp-pasos">' +
          '<article class="lp-paso"><span class="lp-paso-ico" aria-hidden="true">' + App.ico("libro") + '</span><h3>Mirá el video</h3>' +
            '<p>Una persona sorda muestra la seña, de la cabeza a la cintura. Podés verla <b>lenta</b>, <b>repetirla</b> o ponerla <b>en espejo</b>.</p>' +
            '<div class="lp-paso-foto"><img src="img/landing-app-leccion.jpg" alt="Video de la seña con los controles Lento, Repetir y Espejo" width="352" height="632" loading="lazy" decoding="async"></div>' +
          '</article>' +
          '<article class="lp-paso"><span class="lp-paso-ico" aria-hidden="true">' + App.ico("camara") + '</span><h3>Practicá con la cámara</h3>' +
            '<p>La cámara te muestra como en un espejo y sigue tu mano. <b>No graba y no manda nada</b>: la imagen se procesa en el mismo dispositivo.</p>' +
            '<div class="lp-paso-foto"><img src="img/landing-app-camara.jpg" alt="Pantalla de prueba de cámara con el botón Activar cámara y el estado de la mano" width="352" height="632" loading="lazy" decoding="async"></div>' +
          '</article>' +
          '<article class="lp-paso"><span class="lp-paso-ico" aria-hidden="true">' + App.ico("estrella-llena") + '</span><h3>Ganá estrellas</h3>' +
            '<p>Cada lección suma estrellas, racha de días y desafíos. Cuando terminás un nivel, desbloqueás dibujitos nuevos.</p>' +
            '<div class="lp-paso-foto"><img src="img/paso-estrellas.jpg" alt="Tarjeta de nivel con las estrellas ganadas y el progreso" width="352" height="632" loading="lazy" decoding="async"></div>' +
          '</article>' +
        '</div>' +
      '</div></section>' +

      /* ---------------- FUNCIONES ---------------- */
      '<section class="lp-sec tight" style="background:var(--surface-2)"><div class="lp-wrap">' +
        '<span class="lp-eyebrow">Qué tiene adentro</span>' +
        '<h2>Pensada para el aula y para el recreo</h2>' +
        '<div class="lp-funciones">' +
          '<div class="lp-funcion"><span class="lp-fi">' + App.ico("libro") + '</span><div><h3>Diccionario de ' + n.total + ' señas</h3>' +
            '<p>Vocales, colores, días, meses, la familia, saludos y el abecedario completo. Cada seña con su video y su ejemplo.</p></div></div>' +
          '<div class="lp-funcion"><span class="lp-fi">' + App.ico("letras") + '</span><div><h3>Deletreá tu nombre</h3>' +
            '<p>El alfabeto manual, letra por letra, con palabras para practicar: SOL, LUNA, MATE, CASA, FAMILIA.</p></div></div>' +
          '<div class="lp-funcion"><span class="lp-fi">' + App.ico("repaso") + '</span><div><h3>Repaso inteligente</h3>' +
            '<p>La app se acuerda de lo que te costó y te lo vuelve a mostrar, para no olvidarlo.</p></div></div>' +
          '<div class="lp-funcion"><span class="lp-fi">' + App.ico("cara") + '</span><div><h3>«La cara también habla»</h3>' +
            '<p>En lengua de señas, la cara es parte de la seña. La app explica cómo acompañar con el rostro, en cada práctica.</p></div></div>' +
          '<div class="lp-funcion"><span class="lp-fi">' + App.ico("calma") + '</span><div><h3>Se adapta a cada uno</h3>' +
            '<p>Letra más grande, alto contraste, modo oscuro, colores para daltonismo y una versión con menos movimiento.</p></div></div>' +
          '<div class="lp-funcion"><span class="lp-fi">' + App.ico("escudo") + '</span><div><h3>Privacidad de verdad</h3>' +
            '<p>Sin cuentas, sin publicidad y sin analíticas. No se pide el nombre real y no se sube nada a internet.</p></div></div>' +
        '</div>' +
      '</div></section>' +

      /* ---------------- CONFIANZA ---------------- */
      '<section class="lp-sec lp-confianza"><div class="lp-wrap">' +
        '<span class="lp-eyebrow">Por qué es confiable</span>' +
        '<h2>Las señas las enseñan personas sordas</h2>' +
        '<p class="lp-lead">La Ley 27.710 reconoce a la Lengua de Señas Argentina como una lengua natural y originaria. ' +
          'Por eso acá nada se inventa: las señas las graban personas sordas y las revisa un segundo referente sordo. ' +
          'Mientras esa revisión no esté hecha, la app muestra cada video en estado <b>«pendiente de validación»</b> y no lo da por aprobado. ' +
          'Cuando la revisión la hace la misma persona que grabó, lo aclara: <b>«revisión propia»</b>.</p>' +
        '<div class="lp-tarjetas con-guarda">' +
          '<div class="lp-tarjeta"><h3><span class="lp-tick" aria-hidden="true">' + fa("users") + '</span> Grabadas por personas sordas</h3>' +
            '<p>Los ' + n.videos + ' videos los filmaron personas sordas, con un encuadre pensado para que la mano se vea completa.</p>' +
            '<p><b>Estado hoy: ' + (n.videos - n.validados) + ' pendientes</b>' + (n.validados ? ' y ' + n.validados + ' ya validadas' : ' de validación por un segundo referente sordo') + '. La app lo dice en cada video, sin esconderlo, y la revisión no cambia el contenido: sólo confirma que la seña está bien hecha.</p></div>' +
          '<div class="lp-tarjeta"><h3><span class="lp-tick" aria-hidden="true">' + App.ico("camara") + '</span> La cámara no mira la cara</h3>' +
            '<p>La cámara de práctica solo sigue <b>21 puntos de la mano</b> y guarda números, nunca imágenes: no reconoce el rostro, ni la edad, ni el género, ni las emociones.</p>' +
            '<p>La única excepción es el <b>Modo referente</b>, para el equipo que produce los videos: ahí una persona sorda con la clave puede grabarse a propósito y el video queda guardado en ese equipo. La app avisa antes de grabar y nunca se activa solo.</p></div>' +
          '<div class="lp-tarjeta"><h3><span class="lp-tick" aria-hidden="true">' + fa("escudo") + '</span> Todo queda en el equipo</h3>' +
            '<p>El progreso se guarda en el navegador del dispositivo. No hay servidores con datos de los chicos ni cuentas que se puedan filtrar.</p>' +
            '<p>Para el aula: se puede instalar en la computadora y usar sin internet. Los videos se ven la primera vez con conexión y quedan guardados; desde Ajustes se pueden bajar los ' + n.videos + ' de una vez antes de ir a un lugar sin red.</p></div>' +
        '</div>' +
      '</div></section>' +

      /* ---------------- FILETE DE LA GUARDA ---------------- */
      '<div class="lp-filete alt" role="presentation"></div>' +

      /* ---------------- CITA ---------------- */
      '<section class="lp-cita"><div class="lp-wrap">' +
        '<blockquote>Aprender una lengua no es memorizar palabras: es poder <b>hablar con alguien</b>.</blockquote>' +
        '<cite>ConectaLSA · Punto Digital Jorge Cafrune · Municipalidad de San Salvador de Jujuy</cite>' +
      '</div></section>' +

      /* ---------------- PREGUNTAS ---------------- */
      '<section class="lp-sec"><div class="lp-wrap">' +
        '<span class="lp-eyebrow">Preguntas frecuentes</span>' +
        '<h2>Lo que suelen preguntar</h2>' +
        '<div class="lp-faq">' +
          '<details><summary><span class="lp-faq-ico" aria-hidden="true">' + fa("paleta") + '</span><span class="lp-faq-t">¿Cuánto cuesta?</span></summary><p>Nada. Es gratuita y no tiene publicidad ni compras adentro. La impulsa el Punto Digital Jorge Cafrune de la Municipalidad de San Salvador de Jujuy.</p></details>' +
          '<details><summary><span class="lp-faq-ico" aria-hidden="true">' + fa("calendario") + '</span><span class="lp-faq-t">¿Necesito internet?</span></summary><p>Para abrirla la primera vez, sí. Después queda guardada y funciona sin conexión, incluso en computadoras del colegio. Los videos se guardan a medida que se miran.</p></details>' +
          '<details><summary><span class="lp-faq-ico" aria-hidden="true">' + fa("users") + '</span><span class="lp-faq-t">¿Tengo que crear una cuenta?</span></summary><p>No. Se elige un nombre y un dibujito, y el progreso queda en ese dispositivo. No se pide correo, ni teléfono, ni la fecha de nacimiento.</p></details>' +
          '<details><summary><span class="lp-faq-ico" aria-hidden="true">' + fa("escudo") + '</span><span class="lp-faq-t">¿Es lo mismo que un traductor de señas?</span></summary><p>No. ConectaLSA enseña señas: no traduce frases ni reemplaza a un intérprete. Para comunicarse de verdad hace falta una persona.</p></details>' +
          '<details><summary><span class="lp-faq-ico" aria-hidden="true">' + fa("escudo") + '</span><span class="lp-faq-t">¿La cámara graba a mi hijo?</span></summary><p>No. La cámara se usa solo como espejo: la imagen se analiza en el mismo dispositivo y no se guarda ni se envía. La app no tiene acceso a la galería ni al micrófono.</p></details>' +
          '<details><summary><span class="lp-faq-ico" aria-hidden="true">' + fa("home") + '</span><span class="lp-faq-t">¿Se puede usar en el aula?</span></summary><p>Sí. Los niveles están pensados para trabajarse de a uno o en grupo, y hay un modo para que un docente o un referente sordo cargue los videos. Los materiales para imprimir están en la sección de descargas.</p></details>' +
        '</div>' +
      '</div></section>' +

      /* ---------------- CIERRE ---------------- */
      '<section class="lp-sec tight"><div class="lp-wrap"><div class="lp-cierre">' +
        '<h2>¿Empezamos por las vocales?</h2>' +
        '<p>Cinco minutos, cinco señas y un video por cada una. No hace falta nada más.</p>' +
        '<div class="lp-acciones">' +
          '<button class="lp-btn lp-btn-solido" type="button" data-empezar>' + (hayPerfil ? 'Entrar a la app' : 'Crear mi perfil') + ' →</button>' +
          '<a class="lp-btn lp-btn-vidrio" href="#/privacidad">Leer la política de privacidad</a>' +
        '</div>' +
      '</div></div></section>' +

      /* ---------------- PIE ---------------- */
      '<footer class="lp-pie"><div class="lp-wrap">' +
        '<div class="lp-pie-grid">' +
          '<div><h4>Municipalidad de San Salvador de Jujuy</h4>' +
            '<p class="lp-pie-muni">ConectaLSA es una app de Lengua de Señas Argentina para chicos y adolescentes. ' +
            'La desarrolla la Dirección de Innovación de la Municipalidad de San Salvador de Jujuy, con el Punto Digital ' +
            'Jorge Cafrune como espacio donde se graban y se prueban las señas.</p></div>' +
          '<div><h4>La app</h4><ul>' +
            '<li><a href="#/niveles">Niveles</a></li>' +
            '<li><a href="#/diccionario">Diccionario</a></li>' +
            '<li><a href="#/deletreo">Deletreá</a></li>' +
            '<li><a href="#/consejos">Consejos</a></li></ul></div>' +
          '<div><h4>Información</h4><ul>' +
            '<li><a href="#/privacidad">Política de privacidad</a></li>' +
            '<li><a href="#/acerca">Acerca de la app</a></li>' +
            '<li><a href="#/cara">La cara también habla</a></li>' +
            '<li><a href="#/camara">¿Cómo te ve la cámara?</a></li></ul></div>' +
          '<div class="lp-pie-contacto"><h4>Contacto</h4><ul>' +
            /* El Punto Digital es donde se produce la app: primero su dirección y su teléfono.
               La Dirección de Innovación va aparte, con su propio número. */
            '<li><span class="lp-pie-ico" aria-hidden="true">' + MUI.ubicacion + '</span>' +
              '<span><b>Punto Digital Jorge Cafrune</b><br>Av. Snopek esquina Pampa Blanca<br>B° Alto Comedero, San Salvador de Jujuy</span></li>' +
            '<li><a href="tel:+543884438007"><span class="lp-pie-ico" aria-hidden="true">' + MUI.telefono + '</span>' +
              '<span>Punto Digital: 388 443 8007</span></a></li>' +
            '<li><a href="tel:+5493883112736"><span class="lp-pie-ico" aria-hidden="true">' + MUI.telefono + '</span>' +
              '<span>Dirección de Innovación: 388 311 2736</span></a></li>' +
            '<li><a href="https://www.facebook.com/PDJorgeCafrune" target="_blank" rel="noopener">' +
              '<span class="lp-pie-ico" aria-hidden="true">' + MUI.facebook + '</span>' +
              '<span>Punto Digital Jorge Cafrune<span class="lp-pie-fuera" aria-hidden="true">↗</span>' +
              '<span class="lp-solo-lector"> (en Facebook)</span></span></a></li>' +
            '<li><a href="mailto:info@sansalvadordejujuy.gob.ar"><span class="lp-pie-ico" aria-hidden="true">' + MUI.correo + '</span>' +
              '<span>info@sansalvadordejujuy.gob.ar</span></a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="lp-muni">' +
          '<div><img src="img/muni/logo-muni-blanco.png" alt="Municipalidad de San Salvador de Jujuy" /></div>' +
          '<p><strong>Dirección de Innovación · Punto Digital Jorge Cafrune</strong>' +
             'Municipalidad de San Salvador de Jujuy · Provincia de Jujuy, Argentina</p>' +
        '</div>' +
        '<div class="lp-firma"><span>© ' + new Date().getFullYear() + ' Municipalidad de San Salvador de Jujuy.</span>' +
          '<span>Hecho en Jujuy, Argentina · versión ' + esc(App.VERSION || "") + '</span></div>' +
      '</div></footer>' +
    '</div>';

    /* Botón verde para volver arriba: aparece cuando la persona ya bajó.
       Es opcional y no depende de nada: si el navegador no lo soporta, se
       ve igual o simplemente no hace falta. */
    var subir = document.createElement("button");
    subir.type = "button";
    subir.className = "lp-subir";
    subir.setAttribute("aria-label", "Volver arriba");
    subir.innerHTML = '<span aria-hidden="true">↑</span><span class="lp-subir-t">Volver arriba</span>';
    subir.addEventListener("click", function () {
      var sinMovimiento = document.documentElement.getAttribute("data-motion") === "reduce" ||
        (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      window.scrollTo({ top: 0, behavior: sinMovimiento ? "auto" : "smooth" });
    });
    root.appendChild(subir);
    function mirarScroll() {
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      subir.classList.toggle("visible", y > 520);
    }
    window.addEventListener("scroll", mirarScroll, { passive: true });
    mirarScroll();

    // Al salir de la pantalla se devuelve la barra de navegación.
    App.$$("[data-empezar]", root).forEach(function (b) { b.addEventListener("click", empezar); });
    App.$$("[data-ir]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var d = document.getElementById(b.getAttribute("data-ir"));
        if (d) d.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    var limpiarAnimacion = animarPresentacion(root);
    return function () {
      limpiarAnimacion();
      window.removeEventListener("scroll", mirarScroll);
      if (subir.parentNode) subir.parentNode.removeChild(subir);
      document.body.classList.remove("landing-mode");
    };
  };
})(window.App);
