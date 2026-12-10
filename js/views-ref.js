/* =========================================================
   ConectaLSA · Modo referente
   Para personas sordas referentes y docentes de LSA: grabar o subir los videos de cada seña,
   validarlos (segunda persona), compartirlos entre equipos y entrenar la cámara.
   Los alumnos nunca son grabados: la grabación existe solo en este modo.
   ========================================================= */
window.App = window.App || {};
(function (App) {
  "use strict";
  var V = App.views = App.views || {};
  var C = App.CONTENT, esc = App.esc, Md = App.Media;

  /* =======================================================
     CLAVE DEL MODO REFERENTE
     Es la misma para TODOS los equipos: se escribe una sola vez
     acá, entre las comillas, y se vuelve a subir este archivo.
     No distingue mayúsculas ni espacios de más.
     Si se deja vacía (""), no se pide clave y vale el PIN de
     cada equipo, como antes.
     Sirve para que nadie entre al modo referente sin permiso;
     no es seguridad fuerte: el archivo es público, cualquiera
     que lea el código puede ver la clave.
     ======================================================= */
  var CLAVE_REFERENTE = "JUJUY2026";

  function normalizar(t) { return String(t == null ? "" : t).trim().toUpperCase(); }

  /** Puerta del modo referente: clave compartida y/o PIN del equipo. Devuelve true si se puede pasar. */
  App.refGate = function (root) {
    var R = App.state().ref;
    var clave = normalizar(CLAVE_REFERENTE), hayClave = clave.length > 0, hayPin = !!R.pin;
    if (App.refUnlocked) return true;
    if (!hayClave && !hayPin) return true;
    var pideAmbas = hayClave && hayPin;
    var campoClave = hayClave;
    root.innerHTML = '<a class="link" href="#/perfil">← Perfil</a><section class="stage narrow"><span class="eyebrow">Modo referente</span>' +
      '<h1>' + (campoClave ? 'Ingresá la clave del modo referente' : 'Ingresá el PIN') + '</h1>' +
      '<form class="write" data-f autocomplete="off">' +
        (campoClave ? '<label class="sr" for="ref-clave">Clave del modo referente</label><input id="ref-clave" type="password" maxlength="40" autocomplete="off" placeholder="Clave">' : '') +
        (hayPin && (!campoClave || pideAmbas) ? '<label class="sr" for="pin">PIN de este equipo</label><input id="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="PIN del equipo">' : '') +
        '<button class="btn" type="submit">Entrar</button></form>' +
      '<p class="small muted">' + (campoClave
        ? 'La clave la define el responsable del proyecto y es la misma en todos los equipos: sin ella no se puede grabar, validar ni entrenar la cámara.'
        : 'El PIN evita que se modifiquen los videos por accidente en equipos compartidos.') + '</p></section>';
    /* Freno a la fuerza bruta: 5 intentos fallidos y 30 segundos de espera. */
    var intentos = 0, trabadoHasta = 0;
    function enviar(ev) {
      ev.preventDefault();
      if (Date.now() < trabadoHasta) { App.toast("Esperá unos segundos antes de volver a probar"); return; }
      var okClave = !campoClave || normalizar(App.$("#ref-clave", root) && App.$("#ref-clave", root).value) === clave;
      var okPin = !hayPin || !App.$("#pin", root) || App.$("#pin", root).value === R.pin;
      if (okClave && okPin) { App.refUnlocked = true; App.route(); return; }
      App.fx("bad");
      intentos++;
      if (intentos >= 5) {
        trabadoHasta = Date.now() + 30000; intentos = 0;
        App.toast("Demasiados intentos: esperá 30 segundos");
        var b = App.$("[data-f] button", root); if (b) { b.disabled = true; setTimeout(function () { b.disabled = false; }, 30000); }
      } else {
        App.toast((campoClave && !okClave ? "Clave incorrecta" : "PIN incorrecto") + " (intento " + intentos + " de 5)");
      }
    }
    var formRef = App.$("[data-f]", root);
    formRef.addEventListener("submit", enviar);
    setTimeout(function () { var i = App.$("#ref-clave", root) || App.$("#pin", root); if (i) i.focus(); }, 50);
    return false;
  };

  /* =======================================================
     PANEL DEL REFERENTE
     ======================================================= */
  V.referente = function (root) {
    if (!App.refGate(root)) return;
    var R = App.state().ref, me = App.data.get("ref-name", ""), filter = App.data.get("ref-filter", "todos");
    var total = App.allItems().length;
    root.innerHTML = '<a class="link" href="#/perfil">← Perfil</a><span class="eyebrow" style="margin-top:10px">Modo referente</span><h1>Videos de las señas</h1>' +
      '<p class="muted" style="max-width:72ch">Las señas de ConectaLSA las enseñan <strong>personas sordas</strong>. Desde acá grabás o subís el video de cada seña, otra persona referente lo valida y después lo compartís con todos los equipos.</p>' +
      '<div class="stats"><div class="stat"><span class="stat-ico">' + App.ico("camara") + '</span><strong>' + Md.count() + '/' + total + '</strong><small>con video</small></div><div class="stat"><span class="stat-ico">' + App.ico("check") + '</span><strong>' + Md.validatedCount() + '</strong><small>validados</small></div><div class="stat"><span class="stat-ico">' + App.ico("mano") + '</span><strong>' + Object.keys(App.Vision.Model.labels()).length + '</strong><small>señas en la cámara</small></div></div>' +
      '<div class="card ref-yo" style="margin-top:14px">' +
        '<span class="eyebrow">Paso 1 · Tu nombre</span>' +
        '<h2 style="margin:2px 0 6px;font-size:1.2rem">¿Quién valida los videos?</h2>' +
        '<p class="small" style="margin:0 0 10px;max-width:70ch">Escribí <b>tu</b> nombre acá y tocá <b>Guardar</b>. Es el nombre de la persona que revisa y aprueba cada video: va a aparecer como <b>«Validó: …»</b>. ' +
          'No es el nombre de quien señaló: ese ya está cargado en los 75 videos y se ve abajo, en cada seña.</p>' +
        '<form class="row" data-meform style="gap:8px">' +
          '<label class="sr" for="ref-me">Tu nombre</label>' +
          '<input id="ref-me" type="text" data-me maxlength="40" value="' + esc(me) + '" placeholder="Ej.: Alexis Gonzalez" style="flex:1;min-width:200px;padding:12px 14px">' +
          '<button class="btn" type="submit"><span class="ico">' + App.ico("check-simple") + '</span> Guardar nombre</button>' +
        '</form>' +
        '<p class="small" data-memsg style="margin:8px 0 0">' + (me ? '<span class="ico">' + App.ico("check-simple") + '</span> Listo: vas a figurar como <b>' + esc(me) + '</b>.' : '<span class="muted">Todavía no escribiste tu nombre.</span>') + '</p>' +
      '</div>' +
      '<div class="grid two" style="margin-top:14px">' +
        '<div class="card"><span class="eyebrow">Validaciones de este equipo</span><p style="margin:0 0 6px"><strong>' + Md.validacionesHechas().length + ' de ' + total + '</strong> señas validadas en este navegador.</p>' +
          '<p class="small muted" style="margin:0 0 10px">Validar no es grabar: se mira el video que ya está y se confirma si la seña está bien. Quedan guardadas acá; descargá el archivo para que se carguen al proyecto y las vean todos los equipos.</p>' +
          '<button class="btn ghost" type="button" data-valexp><span class="ico">' + App.ico("descarga") + '</span> Descargar validaciones</button></div>' +
        '<div class="card"><span class="eyebrow">Compartir entre equipos</span><p class="small muted" style="margin-top:0">Descargá un paquete con todos los videos y créditos, y cargalo en los otros equipos.</p><div class="row"><button class="btn" type="button" data-exp><span class="ico">' + App.ico("descarga") + '</span> Exportar paquete</button><label class="btn ghost"><span class="ico">' + App.ico("subir") + '</span> Importar paquete<input type="file" accept=".json,application/json" data-imp hidden></label></div>' +
          '<p class="small muted" style="margin:10px 0 0">Para guardar todo en la compu (sin depender del navegador), bajá los videos en un ZIP:</p>' +
          '<button class="btn ghost" type="button" data-zip><span class="ico">' + App.ico("descarga") + '</span> Descargar todos los videos (ZIP)</button></div>' +
      '</div>' +
      '<details class="card" style="margin-top:14px"><summary><strong><span class="ico">' + App.ico("documento") + '</span> Cómo grabar un buen video</strong></summary><ul>' +
        '<li>Fondo liso y ropa lisa que contraste con la piel. Luz de frente.</li><li>Encuadre de la cabeza a la cintura, con espacio a los costados para el movimiento.</li>' +
        '<li>Empezá y terminá con las manos abajo. Hacé la seña con la expresión facial correspondiente.</li><li>Celular o cámara fija y horizontal, apuntando al centro del pecho: la app recorta el video a 4:3 y lo que queda afuera no se ve. Máximo 6 segundos.</li>' +
        '<li>Antes de grabar, confirmá que la persona dio su consentimiento para publicar el video.</li></ul></details>' +
      '<div class="section-title"><h2>Señas</h2><div class="row chips" data-f></div></div><div data-list></div>' +
      '<div class="grid two" style="margin-top:18px"><a class="card link-card" href="#/entrenar"><span class="tip-ico">' + App.ico("mano") + '</span><strong>Enseñarle señas a la cámara</strong><span class="small muted">Capturá ejemplos de varias personas y medí el falso rechazo.</span></a>' +
        '<div class="card"><span class="eyebrow">PIN del modo referente</span><p class="small muted" style="margin-top:0">' + (R.pin ? "Hay un PIN configurado." : "Sin PIN: cualquiera puede entrar.") + '</p><form class="row" data-pinf><input type="password" inputmode="numeric" maxlength="8" placeholder="Nuevo PIN (vacío = sin PIN)" data-pin style="flex:1;min-width:140px"><button class="btn ghost" type="submit">Guardar PIN</button></form></div></div>';
    /* El nombre se guarda solo mientras se escribe, y también con el botón Guardar. */
    var campoMe = App.$("[data-me]", root), msgMe = App.$("[data-memsg]", root);
    function guardarMe(avisar) {
      var v = (campoMe.value || "").trim();
      App.data.set("ref-name", v); me = v;
      if (msgMe) msgMe.innerHTML = v ? '<span class="ico">' + App.ico("check-simple") + '</span> Listo: vas a figurar como <b>' + esc(v) + '</b>.'
                                     : '<span class="muted">Escribí tu nombre para poder validar.</span>';
      if (avisar) { App.fx("ok"); App.toast(v ? "Guardado: " + v : "Nombre borrado"); }
    }
    campoMe.addEventListener("input", function () { App.data.set("ref-name", this.value.trim()); me = this.value.trim(); });
    campoMe.addEventListener("change", function () { guardarMe(false); });
    App.$("[data-meform]", root).addEventListener("submit", function (e) { e.preventDefault(); guardarMe(true); });
    App.$("[data-valexp]", root).addEventListener("click", function () {
      var lista = Md.validacionesHechas();
      if (!lista.length) { App.toast("Todavía no validaste ninguna seña en este equipo"); return; }
      App.download("conectalsa-validaciones-" + App.today() + ".json", JSON.stringify(lista, null, 2), "application/json");
      App.toast("Descargado: mandalo al equipo del Punto Digital");
    });
    var zipBtn = App.$("[data-zip]", root);
    if (zipBtn) zipBtn.addEventListener("click", function () {
      zipBtn.disabled = true; App.toast("Preparando el ZIP…");
      Md.zipAll().then(function (b) {
        App.download("conectalsa-videos-" + App.today() + ".zip", b);
        App.toast("ZIP descargado: guardalo en la compu");
      }).catch(function (e) { App.toast(e.message || "No se pudo armar el ZIP"); })
        .then(function () { zipBtn.disabled = false; });
    });
    var fEl = App.$("[data-f]", root);
    [["todos", "Todas"], ["sin", "Sin video"], ["pend", "Por validar"], ["ok", "Validadas"]].forEach(function (f) {
      var b = App.el('<button class="chip" type="button" aria-pressed="' + (f[0] === filter) + '">' + f[1] + '</button>');
      b.addEventListener("click", function () { filter = f[0]; App.data.set("ref-filter", filter); App.$$(".chip", fEl).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); draw(); });
      fEl.appendChild(b);
    });
    function draw() {
      var list = App.$("[data-list]", root); list.innerHTML = "";
      C.LEVELS.forEach(function (lv) {
        var rows = lv.items.map(function (id) { return C.ITEMS[id]; }).filter(function (it) {
          var m = Md.info(it.id); return filter === "todos" || (filter === "sin" && !m) || (filter === "pend" && m && !m.validatedBy) || (filter === "ok" && m && m.validatedBy);
        });
        if (!rows.length) return;
        var box = App.el('<div class="card ref-level"><h3><span class="ico">' + App.icoNivel(lv.id) + '</span> ' + esc(lv.title) + '</h3><ul class="ref-list"></ul></div>');
        var ul = App.$("ul", box);
        rows.forEach(function (it) {
          var m = Md.info(it.id);
          var st = !m ? '<span class="tag">Sin video</span>' : m.validatedBy ? '<span class="tag good"><span class="ico">' + App.ico("check-simple") + '</span> ' + esc(m.validatedBy) + (m.selfValidated ? ' · propia' : '') + '</span>' : '<span class="tag warn">Por validar</span>';
          var li = App.el('<li><span class="grow"><strong>' + esc(App.itemTitle(it)) + '</strong> ' + st + (m ? '<br><small class="muted">Seña: ' + esc(m.signer || "—") + (m.source === "file" ? " · archivo de la app" : "") + '</small>' : "") + '</span>' +
            '<a class="btn small" href="#/grabar/' + encodeURIComponent(it.id) + '">' + (m ? "Ver / regrabar" : "Grabar") + '</a></li>');
          ul.appendChild(li);
        });
        list.appendChild(box);
      });
      if (!list.children.length) list.innerHTML = '<p class="muted">No hay señas en este filtro.</p>';
    }
    draw();
    App.$("[data-exp]", root).addEventListener("click", function () {
      if (!Md.count()) { App.toast("Todavía no hay videos"); return; }
      App.toast("Preparando paquete…");
      Md.exportPack().then(function (txt) { App.download("conectalsa-videos-" + App.today() + ".json", txt, "application/json"); });
    });
    App.$("[data-imp]", root).addEventListener("change", function () {
      var f = this.files[0]; if (!f) return; App.toast("Importando…");
      f.text().then(Md.importPack).then(function (n) { App.toast(n + " videos importados"); V.referente(root); }).catch(function (e) { App.toast("No se pudo importar: " + e.message); });
    });
    App.$("[data-pinf]", root).addEventListener("submit", function (e) { e.preventDefault(); R.pin = App.$("[data-pin]", root).value.trim(); App.refUnlocked = true; App.save(); App.toast(R.pin ? "PIN guardado" : "PIN quitado"); V.referente(root); });
  };

  /* =======================================================
     GRABAR / SUBIR / VALIDAR EL VIDEO DE UNA SEÑA
     ======================================================= */
  V.grabar = function (root, params) {
    if (!App.refGate(root)) return;
    var it = C.ITEMS[decodeURIComponent(params[0] || "")]; if (!it) return App.go("#/referente", true);
    var stream = null, rec = null, chunks = [], blob = null, timer = 0, me = App.data.get("ref-name", "");
    function stopAll() { clearInterval(timer); if (rec && rec.state !== "inactive") try { rec.stop(); } catch (e) {} if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
    function view() {
      stopAll();
      var m = Md.info(it.id);
      root.innerHTML = '<a class="link" href="#/referente">← Videos</a><span class="eyebrow" style="margin-top:10px">' + esc(App.level(it.level).title) + '</span><h1>' + esc(App.itemTitle(it)) + '</h1><p class="muted">' + esc(it.uso) + '</p>' +
        '<div class="grid two"><div data-cur></div><div class="stack" data-act></div></div>';
      var cur = App.$("[data-cur]", root), act = App.$("[data-act]", root);
      if (m) {
        cur.appendChild(App.mediaFor(it));
        act.appendChild(App.el('<div class="card"><span class="eyebrow">Video actual</span><p>Seña: <strong>' + esc(m.signer || "—") + '</strong><br>' + (m.validatedBy ? "Validó: <strong>" + esc(m.validatedBy) + "</strong>" : "Todavía no lo validó otra persona.") + '</p></div>'));
        /* Validar = mirar el video que ya está y decir «está bien». No hay que grabar nada.
           Si todavía no escribió su nombre, el campo aparece acá mismo. */
        if (!m.validatedBy) {
          if (!me) {
            act.appendChild(App.el('<div class="card"><span class="eyebrow">Paso 1 · Tu nombre</span>' +
              '<p style="margin:2px 0 8px">Para validar hace falta saber <b>quién</b> valida: es lo que queda escrito en el crédito del video. ' +
              'Escribí <b>tu</b> nombre (la persona que revisa), no el de quien señaló.</p>' +
              '<form class="row" data-nameg style="gap:8px"><input type="text" data-namegi maxlength="40" placeholder="Ej.: Alexis Gonzalez" style="flex:1;min-width:180px;padding:12px 14px" aria-label="Tu nombre">' +
              '<button class="btn" type="submit">Guardar</button></form></div>'));
            App.$("[data-namegi]", act).focus();
            App.$("[data-nameg]", act).addEventListener("submit", function (e) {
              e.preventDefault();
              var v = (App.$("[data-namegi]", act).value || "").trim();
              if (!v) { App.toast("Escribí tu nombre"); return; }
              App.data.set("ref-name", v); me = v; App.fx("ok"); App.toast("Listo: " + v); view();
            });
          } else {
            var esPropia = Md.mismoNombre(me, m.signer);
            act.appendChild(App.el('<p class="small muted" style="margin:0 0 8px">Mirá el video de arriba. Si la seña está bien hecha y se ve completa, tocá el botón verde. ' +
              'Valida: <b>' + esc(me) + '</b>.' + (esPropia ? ' La app va a anotar que la revisaste <b>vos, que también la señalaste</b> (revisión propia).' : '') + '</p>'));
            var vb = App.el('<button class="btn block good" type="button"><span class="ico">' + App.ico("check-simple") + '</span> Validar este video</button>');
            vb.addEventListener("click", function () {
              Md.validate(it.id, me, esPropia).then(function () {
                App.fx("ok"); App.toast(esPropia ? "Validado (revisión propia): " + me : "Validado: " + me); view();
              });
            });
            act.appendChild(vb);
          }
        } else {
          if (m.selfValidated && me && !Md.mismoNombre(me, m.validatedBy)) {
            act.appendChild(App.el('<p class="small muted" style="margin:0 0 8px">Este video lo revisó <b>' + esc(m.validatedBy) + '</b>, la misma persona que lo señaló. ' +
              'Si lo revisás vos, queda como <b>segunda mirada</b>.</p>'));
            var sb = App.el('<button class="btn block good" type="button"><span class="ico">' + App.ico("check-simple") + '</span> Hacer la segunda mirada</button>');
            sb.addEventListener("click", function () {
              Md.validate(it.id, me, false).then(function () { App.fx("ok"); App.toast("Segunda mirada: " + me); view(); });
            });
            act.appendChild(sb);
          }
          var qb = App.el('<button class="btn ghost small" type="button">Quitar la validación</button>');
          qb.addEventListener("click", function () {
            Md.unvalidate(it.id).then(function () { App.toast("Validación quitada"); view(); });
          });
          act.appendChild(qb);
        }
        if (m.source === "local") {
          var dl = App.el('<button class="btn ghost block" type="button"><span class="ico">' + App.ico("descarga") + '</span> Descargar video</button>');
          dl.addEventListener("click", function () { Md.blob(it.id).then(function (b) { App.download("conectalsa-" + it.id + (/mp4/.test(b.type) ? ".mp4" : ".webm"), b); }); });
          act.appendChild(dl);
          var del = App.el('<button class="btn bad block" type="button">Borrar video</button>');
          App.confirmBtn(del, function () { Md.remove(it.id).then(function () { App.toast("Video borrado"); view(); }); });
          act.appendChild(del);
        }
      } else cur.appendChild(App.mediaFor(it));
      var recb = App.el('<button class="btn big block" type="button">⏺ ' + (m ? "Grabar de nuevo" : "Grabar con la cámara") + '</button>');
      recb.addEventListener("click", recorder); act.appendChild(recb);
      var up = App.el('<label class="btn ghost block"><span class="ico">' + App.ico("subir") + '</span> Subir un archivo de video<input type="file" accept="video/*" hidden></label>');
      App.$("input", up).addEventListener("change", function () { var f = this.files[0]; if (!f) return; if (f.size > 25e6) { App.toast("El archivo es muy grande (máx. 25 MB)"); return; } blob = f; review(); });
      act.appendChild(up);
    }
    function recorder() {
      if (!me) { App.toast("Primero escribí tu nombre en el panel del referente"); App.go("#/referente"); return; }
      root.innerHTML = '<button class="link" type="button" data-back>← Cancelar</button><h1 style="margin-top:10px">Grabar: ' + esc(it.label) + '</h1>' +
        '<div class="recorder"><div class="rec-cams" data-cams role="group" aria-label="Elegir cámara"></div>' +
        '<div class="rec-box"><video playsinline muted autoplay></video><div class="rec-frame" aria-hidden="true"><span>cabeza</span><span>cintura</span></div>' +
        '<div class="rec-safe" aria-hidden="true"><i></i><i></i><span>Lo que se ve en la app</span></div>' +
        '<div class="rec-count" hidden></div><span class="rec-dot" hidden>● REC</span></div>' +
        '<p class="small muted" style="margin-top:8px">La app muestra los videos en <strong>4:3</strong>: se ven las <strong>dos franjas de adentro de las líneas</strong>. ' +
        'Hacé la seña dentro de ellas, a la altura del pecho.</p>' +
        '<label class="check"><input type="checkbox" data-ok> La persona que aparece dio su consentimiento para usar este video en ConectaLSA.</label>' +
        '<div class="row"><button class="btn big" type="button" data-go disabled>⏺ Empezar (cuenta 3, graba hasta 6 s)</button><button class="btn ghost" type="button" data-stop hidden>⏹ Terminar</button></div>' +
        '<div class="bar" hidden data-pb><i style="width:0%"></i></div></div>';
      App.$("[data-back]", root).addEventListener("click", view);
      var v = App.$("video", root), go = App.$("[data-go]", root), stopB = App.$("[data-stop]", root), cnt = App.$(".rec-count", root);
      App.$("[data-ok]", root).addEventListener("change", function () { go.disabled = !this.checked || !stream; });
      if (!navigator.mediaDevices || !window.MediaRecorder) { App.toast("Este navegador no permite grabar. Subí un archivo."); return; }
      /* ---------- Cámara: se puede elegir cuál usar ----------
         Sirve para filmar a la persona sorda con la cámara trasera del celular o
         con una webcam conectada, sin tener que mover la compu. */
      var cams = App.$("[data-cams]", root), grabando = false;

      function nombreCam(d, i) {
        var l = (d.label || "").trim();
        if (/back|rear|environment|trasera|posterior/i.test(l)) return "Trasera";
        if (/front|frontal|user|delantera/i.test(l)) return "Frontal";
        if (!l) return "Cámara " + (i + 1);
        return l.length > 26 ? l.slice(0, 24) + "…" : l;
      }
      function pintarCams(actualId, lista) {
        if (!cams) return;
        cams.innerHTML = "";
        var vs = (lista || []).filter(function (d) { return d.kind === "videoinput"; });
        if (vs.length <= 1) {
          cams.innerHTML = '<p class="small muted" style="margin:0"><span class="ico">' + App.ico("camara") + '</span> ' +
            esc(vs.length ? nombreCam(vs[0], 0) : "Cámara del equipo") + '</p>';
          return;
        }
        var t = App.el('<p class="small muted" style="margin:0 0 6px">¿Desde qué cámara filmás? Si no sabés, tocá cada una y mirá la imagen.</p>');
        cams.appendChild(t);
        var fila = App.el('<div class="cam-pills"></div>');
        vs.forEach(function (d, i) {
          var b = App.el('<button class="chip" type="button" aria-pressed="' + (d.deviceId === actualId) + '">' + esc(nombreCam(d, i)) + '</button>');
          b.addEventListener("click", function () {
            if (grabando) { App.toast("Terminá la grabación para cambiar de cámara"); return; }
            abrir({ deviceId: d.deviceId });
          });
          fila.appendChild(b);
        });
        cams.appendChild(fila);
      }
      function listarCams(actualId) {
        if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return Promise.resolve([]);
        return navigator.mediaDevices.enumerateDevices().then(function (ds) { pintarCams(actualId, ds); return ds; })
          .catch(function () { return []; });
      }
      function abrir(opts) {
        opts = opts || {};
        if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
        var pedido = { width: { ideal: 1280 }, height: { ideal: 720 } };
        if (opts.deviceId) pedido.deviceId = { exact: opts.deviceId }; else pedido.facingMode = "user";
        return navigator.mediaDevices.getUserMedia({ video: pedido, audio: false }).then(function (s) {
          stream = s; v.srcObject = s;
          var tr = s.getVideoTracks()[0], conf = (tr && tr.getSettings) ? tr.getSettings() : {};
          var caja = App.$(".rec-box", root);
          if (caja) caja.classList.toggle("espejo", conf.facingMode === "user");
          go.disabled = !App.$("[data-ok]", root).checked;
          return listarCams(conf.deviceId || opts.deviceId || "");
        }).catch(function () {
          App.toast("No se pudo abrir esa cámara. Probá con otra o subí un archivo.");
        });
      }
      abrir();
      /* Cuenta regresiva 3 · 2 · 1 antes de grabar: da tiempo a ponerse en el cuadro
         cuando se graba con el celular apoyado o con la compu de lejos. */
      go.addEventListener("click", function () {
        go.disabled = true; var n = 3;
        function pintar(txt, chico) {
          cnt.hidden = false;
          cnt.innerHTML = '<span>' + txt + '</span>' + (chico ? '<small>' + chico + '</small>' : '');
        }
        pintar(n, "Preparate");
        var t = setInterval(function () {
          n--; App.fx("tick");
          if (n > 0) { pintar(n, "Preparate"); return; }
          clearInterval(t); pintar("¡Ahora!", "");
          setTimeout(function () { cnt.hidden = true; start(); }, 320);
        }, 900);
      });
      function start() {
        chunks = [];
        var mime = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"].filter(function (x) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x); })[0];
        rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 2500000 } : undefined);
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () { grabando = false; blob = new Blob(chunks, { type: rec.mimeType || "video/webm" }); review(); };
        rec.start(200); grabando = true;
        App.$(".rec-dot", root).hidden = false; stopB.hidden = false; App.$("[data-pb]", root).hidden = false;
        var t0 = Date.now();
        timer = setInterval(function () {
          var el = (Date.now() - t0) / 6000; var pb = App.$("[data-pb] i", root); if (pb) pb.style.width = Math.min(100, el * 100) + "%";
          if (el >= 1) { clearInterval(timer); if (rec.state !== "inactive") rec.stop(); }
        }, 100);
        stopB.addEventListener("click", function () { clearInterval(timer); if (rec.state !== "inactive") rec.stop(); });
      }
    }
    function review() {
      if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
      var url = URL.createObjectURL(blob);
      var ext = /mp4/.test(blob.type || "") ? ".mp4" : ".webm";
      var nombre = "conectalsa-" + it.id + "-" + (me || "referente").replace(/[^\wñÑáéíóúÁÉÍÓÚ-]+/g, "_") + ext;
      root.innerHTML = '<h1>¿Quedó bien?</h1><p class="muted">Revisá que se vea la seña completa, con buena luz, y la expresión facial.</p><div class="media"><div class="media-box"><video src="' + url + '" playsinline muted loop autoplay controls></video></div></div>' +
        '<div class="note" style="margin-top:14px"><p style="margin:0 0 6px"><strong>Para no perderlo, guardá primero el archivo.</strong> Se baja a la carpeta <strong>Descargas</strong> de esta compu y queda ahí para siempre, pase lo que pase con el navegador.</p>' +
        '<p class="small muted" style="margin:0">Después, si querés verlo dentro de la app, tocale «Cargar en la app». Eso lo guarda solo en este navegador.</p></div>' +
        '<div class="row" style="margin-top:14px"><button class="btn ghost" type="button" data-re><span class="ico">' + App.ico("recargar") + '</span> Repetir</button>' +
        '<button class="btn big" type="button" data-dl><span class="ico">' + App.ico("descarga") + '</span> 1. Guardar el archivo</button>' +
        '<button class="btn alt" type="button" data-save><span class="ico">' + App.ico("check-simple") + '</span> 2. Cargar en la app</button></div>' +
        '<p class="small muted" data-dlmsg style="margin-top:10px"></p>';
      App.$("[data-re]", root).addEventListener("click", function () { URL.revokeObjectURL(url); view(); });
      App.$("[data-dl]", root).addEventListener("click", function () {
        App.download(nombre, blob);
        var m = App.$("[data-dlmsg]", root);
        if (m) m.innerHTML = '<span class="ico">' + App.ico("check-simple") + '</span> Se guardó <strong>' + esc(nombre) + '</strong> en la carpeta <strong>Descargas</strong>.';
        App.fx("ok");
      });
      App.$("[data-save]", root).addEventListener("click", function () {
        Md.put(it.id, blob, me || "Sin nombre").then(function () { URL.revokeObjectURL(url); App.fx("ok"); App.toast("Cargado en la app. Falta que lo valide otra persona."); view(); })
          .catch(function (e) { App.toast("No se pudo cargar: " + e.message); });
      });
    }
    view();
    return stopAll;
  };
})(window.App);
