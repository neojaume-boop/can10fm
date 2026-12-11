/*
 * can10fm · funcionamiento de la web
 * No hace falta tocar este archivo para cambiar contenidos: usa los archivos de la carpeta data/.
 */
(function () {
  "use strict";

  var D = window.CAN10 || {};
  var config = D.config || {};
  var programas = D.programas || [];
  var parrilla = D.parrilla || [];
  var eventos = D.eventos || [];
  var patrocinadores = D.patrocinadores || [];
  var equipo = D.equipo || [];
  var PALETA = [["#FF6A2B", "#15131A"], ["#2B3BFF", "#FFFFFF"], ["#FFD23F", "#15131A"], ["#15131A", "#F6F1E9"], ["#E1251B", "#FFFFFF"]];
  programas.forEach(function (p, i) {
    if (!p.color) { p.color = PALETA[i % PALETA.length][0]; p.color_texto = PALETA[i % PALETA.length][1]; }
  });
  var banners = D.banners || {};
  var TEXTOS = D.textos || {};

  var app = document.getElementById("app");
  var footer = document.getElementById("footer");
  var audio = document.getElementById("radio");

  // ---------- Idioma ----------
  var lang = leerIdioma();

  function leerIdioma() {
    var l = null;
    try { l = window.localStorage.getItem("can10fm-idioma"); } catch (e) { /* navegador sin almacenamiento */ }
    if (l !== "es" && l !== "ca") l = config.idioma_por_defecto === "ca" ? "ca" : "es";
    return l;
  }
  function guardarIdioma(l) {
    try { window.localStorage.setItem("can10fm-idioma", l); } catch (e) { /* sin almacenamiento: no pasa nada */ }
  }
  function t(clave) {
    var tx = TEXTOS[lang] || TEXTOS.es || {};
    return tx[clave] !== undefined ? tx[clave] : ((TEXTOS.es || {})[clave] || "");
  }
  function tr(obj) { // texto bilingüe de los datos
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.es || "";
  }

  // ---------- Utilidades ----------
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function minutos(hhmm) {
    var p = String(hhmm || "0:0").split(":");
    var m = parseInt(p[0], 10) * 60 + parseInt(p[1] || 0, 10);
    return isNaN(m) ? 0 : m;
  }
  function finMin(slot) { var f = minutos(slot.fin); return f === 0 ? 1440 : f; }
  function diaHoy() { var d = new Date().getDay(); return d === 0 ? 7 : d; } // 1 = lunes … 7 = domingo
  function minAhora() { var n = new Date(); return n.getHours() * 60 + n.getMinutes(); }
  function hoyISO() {
    var n = new Date();
    return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0");
  }
  function programa(id) {
    for (var i = 0; i < programas.length; i++) if (programas[i].id === id) return programas[i];
    return null;
  }
  function telHref(tel) { return "tel:+34" + String(tel || "").replace(/\D/g, ""); }
  function presentadores(p) {
    return p && p.presentadores && p.presentadores.length ? p.presentadores.join(", ") : "";
  }
  function slotsDia(dia) {
    return parrilla.filter(function (s) { return s.dia === dia; })
      .sort(function (a, b) { return minutos(a.inicio) - minutos(b.inicio); });
  }
  function horarioPrograma(id) {
    var dias = t("dias");
    var s = parrilla.filter(function (x) { return x.programa === id; })
      .sort(function (a, b) { return a.dia - b.dia || minutos(a.inicio) - minutos(b.inicio); });
    if (!s.length) return t("por_confirmar");
    var grupos = [], idx = {};
    s.forEach(function (x) {
      var k = x.inicio + "–" + x.fin;
      if (idx[k] === undefined) { idx[k] = grupos.length; grupos.push({ franja: k, dias: [] }); }
      grupos[idx[k]].dias.push(x.dia);
    });
    return grupos.map(function (g) { return textoDias(g.dias) + " " + g.franja; }).join(" · ");
  }

  function textoDias(ds) {
    var dias = t("dias");
    var seguidos = ds.every(function (d, i) { return i === 0 || d === ds[i - 1] + 1; });
    if (ds.length >= 3 && seguidos) return dias[ds[0] - 1] + " " + t("a_dia") + " " + dias[ds[ds.length - 1] - 1].toLowerCase();
    var nombres = ds.map(function (d, i) { return i === 0 ? dias[d - 1] : dias[d - 1].toLowerCase(); });
    if (nombres.length === 1) return nombres[0];
    return nombres.slice(0, -1).join(", ") + " " + t("y") + " " + nombres[nombres.length - 1];
  }

  // Qué suena ahora y qué viene después
  function ahoraYDespues() {
    var hoy = diaHoy(), m = minAhora(), ahora = null, despues = null;
    slotsDia(hoy).forEach(function (s) {
      if (minutos(s.inicio) <= m && m < finMin(s)) ahora = s;
      else if (!despues && minutos(s.inicio) > m) despues = s;
    });
    if (!despues) {
      for (var i = 1; i <= 7 && !despues; i++) {
        var d = ((hoy - 1 + i) % 7) + 1, ls = slotsDia(d);
        if (ls.length) despues = { slot: ls[0], dia: d };
      }
    } else {
      despues = { slot: despues, dia: hoy };
    }
    return { ahora: ahora, despues: despues };
  }

  // ---------- Bloques reutilizables ----------
  function logoHTML(oscuro) {
    return '<span class="logo' + (oscuro ? " on-dark" : "") + '" role="img" aria-label="can10fm"><span aria-hidden="true">can</span><b aria-hidden="true">10</b><span aria-hidden="true">fm</span></span>';
  }
  var ICON_PLAY = '<svg class="i-play" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 1.5v11l9-5.5z" fill="currentColor"/></svg>';
  var ICON_PAUSE = '<svg class="i-pause" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor"/></svg>';
  var ICON_PHONE = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5h3l1.5 4-2 1.5a10 10 0 0 0 4.5 4.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 3 4.5a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/></svg>';

  function liveCardHTML() {
    var ad = ahoraYDespues();
    var p = ad.ahora ? programa(ad.ahora.programa) : null;
    var titulo = p ? p.nombre : t("emision_continua");
    var host = "";
    if (p) {
      var pr = presentadores(p);
      host = (pr ? t("con") + " " + esc(pr) + " · " : "") + t("hasta_las") + " " + esc(ad.ahora.fin);
    }
    var next = "";
    if (ad.despues) {
      var pn = programa(ad.despues.slot.programa);
      var cuando = (ad.despues.dia !== diaHoy() ? t("dias")[ad.despues.dia - 1] + " " : "") + ad.despues.slot.inicio;
      next = '<div class="live-next"><span>' + t("a_continuacion") + "</span><span>" + esc(cuando) + " · " + esc(pn ? pn.nombre : "") + "</span></div>";
    }
    return '<div class="live-card js-live">' +
      '<p class="live-kicker"><span class="dot" aria-hidden="true"></span>' + t("en_directo") + " · " + esc(config.frecuencia || "") + "</p>" +
      "<div><p class=\"live-label\">" + t("ahora_suena") + '</p><h2 class="live-title">' + esc(titulo) + "</h2>" +
      (host ? '<p class="live-host">' + host + "</p>" : "") + "</div>" +
      '<div class="live-controls"><button type="button" class="play-big js-play" aria-pressed="false" aria-label="' + esc(t("reproducir_directo")) + '">' + ICON_PLAY + ICON_PAUSE + "</button>" +
      '<div class="bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div></div>' +
      '<p class="live-status js-status" role="status" aria-live="polite"></p>' +
      next +
      (config.telefono_directo ? '<a class="btn btn-light" href="' + telHref(config.telefono_directo) + '">' + ICON_PHONE + t("llama_directo") + " · " + esc(config.telefono_directo) + "</a>" : "") +
      "</div>";
  }

  function adHTML(slot, clase) {
    var b = banners[slot];
    var inner;
    if (b && b.imagen) {
      var img = '<img src="' + esc(b.imagen) + '" alt="' + esc(b.texto || t("publicidad")) + '" loading="lazy">';
      inner = b.web ? '<a href="' + esc(b.web) + '" target="_blank" rel="sponsored noopener">' + img + "</a>" : img;
    } else {
      inner = '<a class="ad-empty" href="#/patrocinadores"><strong>' + t("anunciate") + "</strong><span>" + t("anunciate_texto") + "</span></a>";
    }
    return '<div class="ad-slot ' + clase + (b && b.imagen ? "" : " is-empty") + '">' + inner + "</div>";
  }
  function adBlock(slots, extraClase) {
    return '<aside class="wrap ad' + (extraClase ? " " + extraClase : "") + '" aria-label="' + esc(t("publicidad")) + '"><span class="ad-label">' + t("publicidad") + "</span>" + slots + "</aside>";
  }

  function scheduleHTML(dia) {
    var ls = slotsDia(dia);
    if (!ls.length) return '<p class="empty-note">' + t("parrilla_vacia") + "</p>";
    var ad = ahoraYDespues();
    var esHoy = dia === diaHoy();
    return '<div class="schedule">' + ls.map(function (s) {
      var p = programa(s.programa) || { nombre: s.programa };
      var now = esHoy && ad.ahora === s;
      return '<div class="slot' + (now ? " is-now" : "") + '">' +
        '<span class="slot-time">' + (now ? t("ahora") : esc(s.inicio + "–" + s.fin)) + "</span>" +
        '<span class="slot-name"><a href="#/programas/' + esc(p.id || "") + '">' + esc(p.nombre) + "</a></span>" +
        '<span class="slot-host">' + esc(presentadores(p) || tr(p.descripcion)) + "</span></div>";
    }).join("") + "</div>";
  }

  function programCardHTML(p, detalle) {
    var art = p.imagen ? '<img src="' + esc(p.imagen) + '" alt="" loading="lazy">' : esc(p.etiqueta || p.nombre);
    var pr = presentadores(p);
    var body = "<h3>" + esc(p.nombre) + "</h3>" +
      '<p class="card-meta">' + esc(horarioPrograma(p.id)) + "</p>";
    if (detalle) {
      if (pr) body += '<p class="card-meta">' + t("presenta") + ": <strong>" + esc(pr) + "</strong></p>";
      if (tr(p.descripcion)) body += "<p>" + esc(tr(p.descripcion)) + "</p>";
    }
    if (p.patrocinador) body += '<p class="card-sponsor">' + t("patrocinado_por") + " <strong>" + esc(p.patrocinador) + "</strong></p>";
    var tag = detalle ? "article" : "a";
    var attrs = detalle ? ' id="prog-' + esc(p.id) + '"' : ' href="#/programas/' + esc(p.id) + '"';
    return "<" + tag + ' class="card"' + attrs + '><div class="card-art" style="background:' + esc(p.color || "#15131A") + ";color:" + esc(p.color_texto || "#FFFFFF") + '"' + (p.imagen ? "" : ' aria-hidden="true"') + ">" + art + '</div><div class="card-body">' + body + "</div></" + tag + ">";
  }

  function equipoHTML(m) {
    var foto = m.foto
      ? '<img src="' + esc(m.foto) + '" alt="' + esc(m.nombre) + '" loading="lazy">'
      : '<span aria-hidden="true">' + esc(m.nombre.split(" ").map(function (w) { return w.charAt(0); }).join("").slice(0, 2)) + "</span>";
    var progs = (m.programas || []).map(function (id) {
      var p = programa(id);
      return p ? '<li><a href="#/programas/' + esc(id) + '">' + esc(p.nombre) + '</a><span class="card-meta"> · ' + esc(horarioPrograma(id)) + "</span></li>" : "";
    }).join("");
    return '<article class="card team-card"><div class="team-photo">' + foto + '</div><div class="card-body"><h3>' + esc(m.nombre) + "</h3>" +
      (tr(m.cargo) ? '<p class="card-meta">' + esc(tr(m.cargo)) + "</p>" : "") +
      (progs ? '<ul class="team-progs">' + progs + "</ul>" : "") + "</div></article>";
  }

  function eventosOrdenados() {
    var hoy = hoyISO();
    var prox = eventos.filter(function (e) { return e.fecha >= hoy; }).sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; });
    var pas = eventos.filter(function (e) { return e.fecha < hoy; }).sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; });
    return { prox: prox, pas: pas };
  }
  function eventHTML(e, esProximo) {
    var p = String(e.fecha).split("-");
    var dia = parseInt(p[2], 10), mes = t("meses_cortos")[parseInt(p[1], 10) - 1] || "";
    var poster = e.cartel
      ? '<img src="' + esc(e.cartel) + '" alt="' + esc(tr(e.titulo)) + '" loading="lazy">'
      : '<span class="poster-fallback" aria-hidden="true">' + esc(tr(e.titulo)) + "<small>" + esc(e.lugar || "") + "</small></span>";
    var meta = [e.horario, e.lugar, e.gratis ? t("entrada_gratuita") : ""].filter(Boolean).map(esc).join(" · ");
    return '<article class="event' + (esProximo ? " is-next" : "") + '">' +
      '<div class="poster">' + poster + "</div>" +
      '<div class="event-info"><span class="date-badge"><span class="d">' + dia + '</span><span class="m">' + esc(mes) + "</span></span>" +
      "<div><h3 class=\"event-title\">" + esc(tr(e.titulo)) + "</h3>" +
      '<p class="event-meta">' + meta + "</p>" +
      (tr(e.descripcion) ? '<p class="event-meta">' + esc(tr(e.descripcion)) + "</p>" : "") +
      "</div></div></article>";
  }

  function sponsorHTML(s) {
    var cont = s.logo ? '<img src="' + esc(s.logo) + '" alt="' + esc(s.nombre) + '" loading="lazy">' : esc(s.nombre);
    return s.web
      ? '<a class="sponsor" href="' + esc(s.web) + '" target="_blank" rel="sponsored noopener">' + cont + "</a>"
      : '<div class="sponsor">' + cont + "</div>";
  }
  function sponsorsHTML() {
    var main = patrocinadores.filter(function (s) { return s.nivel === "principal"; });
    var small = patrocinadores.filter(function (s) { return s.nivel !== "principal"; });
    var cta = '<a class="sponsor sponsor-cta" href="#/patrocinadores">' + t("quieres_patrocinar") + "</a>";
    var h = "";
    if (main.length) h += '<h3 class="sponsors-tier">' + t("principales") + '</h3><div class="sponsors sponsors--main">' + main.map(sponsorHTML).join("") + "</div>";
    h += '<h3 class="sponsors-tier">' + t("colaboradores") + '</h3><div class="sponsors sponsors--small">' + small.map(sponsorHTML).join("") + cta + "</div>";
    return h;
  }

  function mailto() { return config.email ? "mailto:" + config.email : "#/contacto"; }

  // ---------- Páginas ----------
  function paginaInicio() {
    var ev = eventosOrdenados();
    var lista = ev.prox.length ? ev.prox.slice(0, 3) : ev.pas.slice(0, 3);
    var destacados = equipo.filter(function (m) { return m.portada; }).slice(0, 4);

    return '' +
      '<section class="wrap hero">' +
        '<div class="hero-text"><p class="kicker">' + esc(config.frecuencia || "") + " · " + t("lema") + "</p>" +
        "<h1>" + t("hero_titulo") + '</h1><p class="lead">' + t("hero_texto") + "</p>" +
        '<div class="hero-ctas"><a class="btn" href="#/programacion">' + t("hero_programacion") + '</a><a class="btn" href="#/festivales">' + t("hero_festivales") + "</a></div></div>" +
        liveCardHTML() +
      "</section>" +

      adBlock(adHTML("portada-arriba", "ad-slot--top") + adHTML("movil", "ad-slot--mobile")) +

      '<section class="section section-white"><div class="wrap">' +
        '<div class="section-head"><h2 class="h-section">' + t("programacion_hoy") + '</h2><div class="day-tabs" role="tablist" aria-label="' + esc(t("programacion_semana")) + '">' +
        t("dias_cortos").map(function (d, i) {
          var sel = i + 1 === diaHoy();
          return '<button type="button" role="tab" data-dia="' + (i + 1) + '" aria-selected="' + sel + '" aria-label="' + esc(t("dias")[i]) + '">' + esc(d) + "</button>";
        }).join("") + "</div></div>" +
        '<div class="js-schedule" role="tabpanel">' + scheduleHTML(diaHoy()) + "</div>" +
        '<p style="margin-top:24px"><a href="#/programacion">' + t("ver_semana") + "</a></p>" +
      "</div></section>" +

      (destacados.length ? '<section class="section wrap"><div class="section-head"><h2 class="h-section">' + t("equipo_titulo") + '</h2><a href="#/programas">' + t("programas_titulo") + " →</a></div>" +
        '<div class="cards">' + destacados.map(equipoHTML).join("") + "</div></section>" : "") +

      '<section class="section section-dark"><div class="wrap">' +
        '<div class="section-head"><div><p class="kicker">' + t("festivales_lugar") + '</p><h2 class="h-section">' + t("festivales_titulo") + '</h2></div><a href="#/festivales">' + t("ver_todos") + "</a></div>" +
        (ev.prox.length ? "" : '<p class="notice">' + t("sin_proximos") + "</p>") +
        '<div class="events">' + lista.map(function (e) { return eventHTML(e, ev.prox.length > 0); }).join("") + "</div>" +
      "</div></section>" +

      '<div style="padding-top:56px">' + adBlock(adHTML("portada-medio", "ad-slot--mid"), "ad--desktop") + "</div>" +

      (config.ivoox ? '<section class="section wrap split"><div><h2 class="h-section">' + t("podcasts_titulo") + '</h2><p class="lead" style="margin-top:14px">' + t("podcasts_texto") + '</p></div><a class="btn btn-dark" href="' + esc(config.ivoox) + '" target="_blank" rel="noopener">' + t("podcasts_boton") + "</a></section>" : "") +

      '<section class="section section-white"><div class="wrap"><div class="section-head"><h2 class="h-section">' + t("patrocinadores_titulo") + '</h2><a href="#/patrocinadores">' + t("quieres_patrocinar") + "</a></div>" + sponsorsHTML() + "</div></section>" +

      '<section class="section participa"><div class="wrap split"><div><h2>' + t("participa_titulo") + "</h2><p>" + t("participa_texto") + '</p></div><a class="btn btn-dark" href="' + esc(mailto()) + '">' + t("participa_boton") + "</a></div></section>";
  }

  function paginaProgramacion() {
    var dias = t("dias");
    var h = '<section class="wrap page-title"><h1>' + t("programacion_semana") + "</h1></section>" +
      '<section class="section wrap">';
    for (var d = 1; d <= 7; d++) {
      h += '<div class="week-day"><h2>' + esc(dias[d - 1]) + "</h2>" + scheduleHTML(d) + "</div>";
    }
    return h + "</section>";
  }

  function paginaProgramas() {
    return '<section class="wrap page-title"><h1>' + t("programas_titulo") + "</h1></section>" +
      (equipo.length ? '<section class="section wrap" style="padding-bottom:24px"><h2 class="h-sub">' + t("equipo_titulo") + '</h2><div class="cards">' + equipo.map(equipoHTML).join("") + "</div></section>" : "") +
      '<section class="section wrap"><h2 class="h-sub">' + t("menu_programas") + '</h2><div class="prog-detail">' + programas.filter(function (p) { return p.listar !== false; }).map(function (p) { return programCardHTML(p, true); }).join("") + "</div></section>";
  }

  function paginaFestivales() {
    var ev = eventosOrdenados();
    return '<section class="wrap page-title"><p class="kicker">' + t("festivales_lugar") + "</p><h1>" + t("festivales_titulo") + "</h1></section>" +
      '<section class="section wrap">' +
        '<h2 class="h-sub">' + t("proximos") + "</h2>" +
        (ev.prox.length ? '<div class="events" style="margin-bottom:56px">' + ev.prox.map(function (e) { return eventHTML(e, true); }).join("") + "</div>" : '<p class="notice">' + t("sin_proximos") + "</p>") +
        (ev.pas.length ? '<h2 class="h-sub">' + t("anteriores") + '</h2><div class="events">' + ev.pas.map(function (e) { return eventHTML(e, false); }).join("") + "</div>" : "") +
      "</section>";
  }

  function paginaPatrocinadores() {
    return '<section class="wrap page-title"><h1>' + t("patrocinadores_titulo") + "</h1></section>" +
      '<section class="section wrap">' + sponsorsHTML() + "</section>" +
      '<section class="section participa"><div class="wrap split"><div><h2>' + t("quieres_patrocinar") + "</h2><p>" + t("patrocinar_texto") + '</p></div><a class="btn btn-dark" href="' + esc(mailto()) + '">' + t("patrocinar_boton") + "</a></div></section>";
  }

  function paginaContacto() {
    var items = "";
    if (config.telefono_directo) items += '<div class="contact-item"><h2>' + t("telefono") + '</h2><a href="' + telHref(config.telefono_directo) + '">' + esc(config.telefono_directo) + "</a></div>";
    if (config.email) items += '<div class="contact-item"><h2>' + t("correo") + '</h2><a href="mailto:' + esc(config.email) + '">' + esc(config.email) + "</a></div>";
    if (config.direccion) items += '<div class="contact-item"><h2>' + t("direccion") + "</h2><p>" + esc(config.direccion) + "</p></div>";
    if (config.facebook) items += '<div class="contact-item"><h2>' + t("siguenos") + '</h2><a href="' + esc(config.facebook) + '" target="_blank" rel="noopener">Facebook</a></div>';
    return '<section class="wrap page-title"><h1>' + t("contacto_titulo") + "</h1></section>" +
      '<section class="section wrap" style="padding-top:24px"><p class="lead">' + t("contacto_texto") + '</p><div class="contact-grid">' + items + "</div></section>";
  }

  function paginaLegal() {
    return '<section class="wrap page-title"><h1>' + t("aviso_legal") + "</h1></section>" +
      '<section class="section wrap legal" style="padding-top:8px">' + t("legal_html") + "</section>";
  }

  function pagina404() {
    return '<section class="section wrap"><h1 class="h-section">' + t("no_encontrada") + '</h1><p style="margin-top:24px"><a class="btn" href="#/">' + t("volver_inicio") + "</a></p></section>";
  }

  function pieHTML() {
    var redes = [];
    if (config.facebook) redes.push('<li><a href="' + esc(config.facebook) + '" target="_blank" rel="noopener">Facebook</a></li>');
    if (config.instagram) redes.push('<li><a href="' + esc(config.instagram) + '" target="_blank" rel="noopener">Instagram</a></li>');
    if (config.ivoox) redes.push('<li><a href="' + esc(config.ivoox) + '" target="_blank" rel="noopener">Podcasts</a></li>');
    if (config.app) redes.push('<li><a href="' + esc(config.app) + '" target="_blank" rel="noopener">' + t("descarga_app") + "</a></li>");
    return '<div class="wrap footer-grid">' +
      "<div>" + logoHTML(true) + '<p style="margin-top:10px">' + t("lema") + " · " + esc(config.frecuencia || "") + "</p></div>" +
      "<div><h2>" + t("contacto_titulo") + "</h2><ul>" +
        (config.telefono_directo ? '<li><a href="' + telHref(config.telefono_directo) + '">' + esc(config.telefono_directo) + "</a></li>" : "") +
        (config.email ? '<li><a href="mailto:' + esc(config.email) + '">' + esc(config.email) + "</a></li>" : "") +
        (config.direccion ? "<li>" + esc(config.direccion) + "</li>" : "") +
      "</ul></div>" +
      (redes.length ? "<div><h2>" + t("siguenos") + "</h2><ul>" + redes.join("") + "</ul></div>" : "") +
      "<div><h2>can10fm</h2><ul>" +
        '<li><a href="#/programacion">' + t("menu_programacion") + "</a></li>" +
        '<li><a href="#/festivales">' + t("menu_festivales") + "</a></li>" +
        '<li><a href="#/patrocinadores">' + t("menu_patrocinadores") + "</a></li>" +
      "</ul></div>" +
      "</div>" +
      '<div class="wrap footer-bottom"><span>© ' + new Date().getFullYear() + " can10fm. " + t("derechos") + '</span><a href="#/legal">' + t("aviso_legal") + "</a></div>";
  }

  // ---------- Router ----------
  var RUTAS = {
    "": paginaInicio,
    "programacion": paginaProgramacion,
    "programas": paginaProgramas,
    "festivales": paginaFestivales,
    "patrocinadores": paginaPatrocinadores,
    "contacto": paginaContacto,
    "legal": paginaLegal
  };
  var primeraCarga = true;

  function rutaActual() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var partes = h.split("/");
    return { base: partes[0] || "", sub: partes[1] || "" };
  }

  function render() {
    var r = rutaActual();
    var fn = RUTAS.hasOwnProperty(r.base) ? RUTAS[r.base] : pagina404;
    app.innerHTML = fn();
    footer.innerHTML = pieHTML();
    textosFijos(r.base);
    sincronizarReproductor();
    cerrarMenu();

    if (r.base === "programas" && r.sub) {
      var el = document.getElementById("prog-" + r.sub);
      if (el) { el.scrollIntoView(); el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
    } else if (!primeraCarga) {
      window.scrollTo(0, 0);
      app.focus({ preventScroll: true });
    }
    primeraCarga = false;
  }

  function textosFijos(base) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-t")); });
    document.querySelectorAll("[data-t-label]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-t-label"))); });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    document.querySelectorAll(".main-nav a").forEach(function (a) {
      var dest = a.getAttribute("href").replace(/^#\/?/, "");
      if (dest === base) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.querySelectorAll(".js-freq").forEach(function (el) { el.textContent = config.frecuencia || ""; });
    document.querySelectorAll(".js-phone").forEach(function (el) { el.textContent = config.telefono_directo || ""; });
    document.querySelectorAll(".js-phone-link").forEach(function (el) {
      if (config.telefono_directo) el.setAttribute("href", telHref(config.telefono_directo)); else el.hidden = true;
    });
    actualizarAhora();
  }

  // ---------- Menú móvil ----------
  var nav = document.getElementById("main-nav");
  var toggle = document.querySelector(".menu-toggle");
  function cerrarMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", t("menu_abrir"));
  }
  toggle.addEventListener("click", function () {
    var abierto = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(abierto));
    toggle.setAttribute("aria-label", t(abierto ? "menu_cerrar" : "menu_abrir"));
  });

  // ---------- Reproductor ----------
  var sonando = false;

  function estado(msg) {
    document.querySelectorAll(".js-status").forEach(function (el) {
      el.textContent = msg || "";
      el.classList.toggle("is-visible", !!msg);
    });
  }

  function sincronizarReproductor() {
    document.querySelectorAll(".js-play").forEach(function (b) {
      b.classList.toggle("is-playing", sonando);
      b.setAttribute("aria-pressed", String(sonando));
      if (b.classList.contains("play-big") || b.classList.contains("play-round")) {
        b.setAttribute("aria-label", t(sonando ? "pausar_directo" : "reproducir_directo"));
      }
    });
    document.querySelectorAll(".js-play-label").forEach(function (el) { el.textContent = t(sonando ? "pausar" : "escuchar"); });
    document.querySelectorAll(".js-live, .player-bar").forEach(function (el) { el.classList.toggle("is-playing", sonando); });
  }

  function reproducir() {
    if (!config.stream_url) { estado(t("sin_senal")); return; }
    estado(t("conectando"));
    audio.src = config.stream_url;
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function () { sonando = false; sincronizarReproductor(); estado(t("error_senal")); });
    sonando = true;
    sincronizarReproductor();
    metadatos();
  }
  function pausar() {
    audio.pause();
    audio.removeAttribute("src"); // deja de descargar el directo
    audio.load();
    sonando = false;
    estado("");
    sincronizarReproductor();
  }

  audio.addEventListener("playing", function () { estado(""); });
  audio.addEventListener("waiting", function () { if (sonando) estado(t("conectando")); });
  audio.addEventListener("error", function () {
    if (!sonando) return;
    sonando = false; sincronizarReproductor(); estado(t("error_senal"));
  });

  function metadatos() {
    if (!("mediaSession" in navigator) || typeof window.MediaMetadata !== "function") return;
    var ad = ahoraYDespues(), p = ad.ahora ? programa(ad.ahora.programa) : null;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: p ? p.nombre : t("emision_continua"),
      artist: "can10fm · " + (config.frecuencia || ""),
      album: t("lema")
    });
  }

  function actualizarAhora() {
    var ad = ahoraYDespues(), p = ad.ahora ? programa(ad.ahora.programa) : null;
    document.querySelectorAll(".js-now-title").forEach(function (el) { el.textContent = p ? p.nombre : t("emision_continua"); });
    if (sonando) metadatos();
  }
  setInterval(function () {
    actualizarAhora();
    if (rutaActual().base === "" && !document.activeElement.closest(".js-live")) {
      var live = document.querySelector(".js-live");
      if (live) { live.outerHTML = liveCardHTML(); sincronizarReproductor(); }
    }
  }, 60000);

  // ---------- Clics ----------
  document.addEventListener("click", function (ev) {
    if (ev.target.closest(".skip")) { ev.preventDefault(); app.focus(); return; }

    var play = ev.target.closest(".js-play");
    if (play) { ev.preventDefault(); if (sonando) pausar(); else reproducir(); return; }

    var lb = ev.target.closest("[data-lang]");
    if (lb) {
      lang = lb.getAttribute("data-lang");
      guardarIdioma(lang);
      var y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }

    var tab = ev.target.closest(".day-tabs [data-dia]");
    if (tab) {
      var d = parseInt(tab.getAttribute("data-dia"), 10);
      tab.parentNode.querySelectorAll("[data-dia]").forEach(function (b) { b.setAttribute("aria-selected", String(b === tab)); });
      var cont = document.querySelector(".js-schedule");
      if (cont) cont.innerHTML = scheduleHTML(d);
    }
  });

  window.addEventListener("hashchange", render);
  render();
})();
