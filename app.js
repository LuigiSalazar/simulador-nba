/* Simulador NBA: página estática. Lee pagina/datos/<fecha>.js (lo escribe correr_dia.py) y no usa ningún servidor. */
(() => {
  "use strict";
  const $app = document.getElementById("app");
  const ZONA = "America/Mexico_City";
  const SEG_REG = 2880;
  const ESTADO = { fecha: null, orden: "hora", panel: null, cargadas: {}, rep: null, ultimaFirma: null };

  // ---------------------------------------------------------------- utilidades
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pct = (x, d = 0) => `${(100 * x).toFixed(d)} %`;
  const num = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("es-MX", { minimumFractionDigits: d, maximumFractionDigits: d });
  const medio = (x) => Math.round(x * 2) / 2;
  const signo = (x) => (x > 0 ? `+${num(x, x % 1 ? 1 : 0)}` : x < 0 ? `−${num(-x, x % 1 ? 1 : 0)}` : "0");
  const linea = (x) => (x % 1 ? num(x, 1) : num(x, 0));
  const momio = (p) => {
    if (p <= 0 || p >= 1) return "—";
    return p >= 0.5 ? `−${Math.round((100 * p) / (1 - p))}` : `+${Math.round((100 * (1 - p)) / p)}`;
  };
  const probMomio = (ml) => (ml == null ? null : ml < 0 ? -ml / (-ml + 100) : 100 / (ml + 100));
  const momioTxt = (ml) => (ml == null ? "—" : ml > 0 ? `+${Math.round(ml)}` : `−${Math.round(-ml)}`);
  function mercadoGanador(g) { // probabilidad del local sin el margen de la casa
    const l = g.linea && probMomio(g.linea.ml_local), v = g.linea && probMomio(g.linea.ml_visita);
    return l != null && v != null ? l / (l + v) : null;
  }
  const NOMBRE_VERSION = { igual: "modelo base", mejorada: "modelo ajustado", precisa: "modelo preciso" };
  const hoyCDMX = () => new Intl.DateTimeFormat("en-CA", { timeZone: ZONA }).format(new Date());
  const hora = (iso) => new Intl.DateTimeFormat("es-MX", { timeZone: ZONA, hour: "numeric", minute: "2-digit" }).format(new Date(iso));
  const fechaLarga = (f) => {
    const d = new Date(`${f}T12:00:00`);
    const t = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" }).format(d);
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  function pastel(hex, k = 0.62) {
    const h = /^[0-9a-f]{6}$/i.test(hex || "") ? hex : "c9b8f0";
    const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    const m = c.map((v) => Math.round(v + (255 - v) * k));
    return `rgb(${m.join(",")})`;
  }
  function colores(g) {
    let cl = pastel(g.local.color), cv = pastel(g.visita.color);
    if (cl === cv) cv = pastel(g.visita.color2 || "ffd3ba");
    return { cl, cv, fuerteL: pastel(g.local.color, 0.35), fuerteV: pastel(g.visita.color, 0.35) };
  }
  const escudo = (eq, c, grande) => `<span class="escudo${grande ? " grande" : ""}" style="--c:${c}">${esc(eq.abrev)}</span>`;

  // ---------------------------------------------------------------- datos
  function cargarScript(src) {
    return new Promise((ok, mal) => {
      const s = document.createElement("script");
      s.src = `${src}?t=${Date.now()}`;
      s.onload = () => { s.remove(); ok(); };
      s.onerror = () => { s.remove(); mal(new Error(src)); };
      document.head.appendChild(s);
    });
  }
  async function cargarDia(f, forzar) {
    if (!forzar && window.SIMULADOR && window.SIMULADOR[f]) return window.SIMULADOR[f];
    try { await cargarScript(`datos/${f}.js`); } catch (e) { return null; }
    return window.SIMULADOR && window.SIMULADOR[f];
  }
  const fechas = () => (window.SIMULADOR_FECHAS || []).slice().sort();
  function fechaInicial() {
    const fs = fechas();
    const hoy = hoyCDMX();
    if (fs.includes(hoy)) return hoy;
    const previas = fs.filter((f) => f <= hoy);
    return previas.length ? previas[previas.length - 1] : fs[0];
  }

  // ---------------------------------------------------------------- cálculos sobre las 10,000 simulaciones
  function valores(h) { return h.counts.map((_, i) => h.min + i); }
  function probMayor(h, umbral) { // P(valor > umbral), P(valor == umbral)
    let n = 0, mayor = 0, igual = 0;
    h.counts.forEach((c, i) => { const v = h.min + i; n += c; if (v > umbral) mayor += c; else if (v === umbral) igual += c; });
    return { mayor: mayor / n, igual: igual / n, menor: 1 - (mayor + igual) / n };
  }
  function percentilHist(h, q) {
    const n = h.counts.reduce((a, b) => a + b, 0);
    let acc = 0;
    for (let i = 0; i < h.counts.length; i++) { acc += h.counts[i]; if (acc >= q * n) return h.min + i; }
    return h.min + h.counts.length - 1;
  }
  function numeros(g) {
    const m = g.score.home.mean - g.score.away.mean;
    const t = g.score.total.mean;
    const out = { margen: m, total: t, nuestroSpread: medio(-m), nuestroTotal: medio(t) };
    if (g.linea) {
      const s = g.linea.spread_local; // spread del local (negativo = favorito)
      const p = probMayor(g.hist_margen, -s);
      const cubreL = p.mayor / (p.mayor + p.menor || 1);
      out.spread = { linea: s, cubreL, lado: cubreL >= 0.5 ? "L" : "V", pct: Math.max(cubreL, 1 - cubreL), dif: Math.abs(-s - m) };
      if (g.linea.total != null) {
        const q = probMayor(g.hist_total, g.linea.total);
        const over = q.mayor / (q.mayor + q.menor || 1);
        out.tot = { linea: g.linea.total, over, lado: over >= 0.5 ? "Over" : "Under", pct: Math.max(over, 1 - over), dif: Math.abs(t - g.linea.total) };
      }
    }
    return out;
  }
  function textoSpread(g, lado, s) { // s = spread del local
    return lado === "L" ? `${g.local.abrev} ${signo(s)}` : `${g.visita.abrev} ${signo(-s)}`;
  }
  function inclinacionMayor(g, n) {
    const c = [];
    if (n.spread) c.push({ tipo: "spread", pct: n.spread.pct, texto: textoSpread(g, n.spread.lado, n.spread.linea) });
    if (n.tot) c.push({ tipo: "total", pct: n.tot.pct, texto: `${n.tot.lado} ${linea(n.tot.linea)}` });
    return c.sort((a, b) => b.pct - a.pct)[0] || null;
  }

  // ---------------------------------------------------------------- piezas visuales
  const ICONO = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5h3v14h-3zM13.5 5h3v14h-3z" fill="currentColor"/></svg>',
    atras: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    otra: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h11l-3-3M20 17H9l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 10h16M9 3.5v4M15 3.5v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  };
  // logos de ESPN (gratis): versión para fondo oscuro, tamaño chico; si falla, la normal; si falla, la abreviatura
  function logoURL(eq, oscuro = true) {
    const slug = String(eq.espn || eq.abrev || "").toLowerCase();
    return `https://a.espncdn.com/combiner/i?img=/i/teamlogos/nba/${oscuro ? "500-dark" : "500"}/${slug}.png&h=96&w=96`;
  }
  window.logoFallo = (img) => {
    if (!img.dataset.paso) { img.dataset.paso = "1"; img.src = img.dataset.normal; return; }
    img.parentElement.classList.add("sin-img");
  };
  const logo = (eq, tam = 36) => `<span class="logo" style="--t:${tam}px"><img src="${esc(logoURL(eq))}" data-normal="${esc(logoURL(eq, false))}"
    alt="" width="${tam}" height="${tam}" decoding="async" onerror="logoFallo(this)"><span class="logo-txt">${esc(eq.abrev)}</span></span>`;

  // niveles (mismos umbrales que modelo/picks_pagina.py): Pick ≥ 60 % de simulaciones, Ligero 55-59 %, Sin ventaja < 55 %
  let UMBRALES = { pick: 60, ligero: 55 }; // los ajusta el aprendizaje semanal (vienen en los datos del día)
  const ALERTAS = {}; // evento → jugadores que ESPN ya marca fuera después de la última simulación
  const nivelDe = (p) => { const r = Math.round(100 * p); return r >= UMBRALES.pick ? "pick" : r >= UMBRALES.ligero ? "ligero" : "sin"; };
  const NIVEL_TXT = { pick: "Pick", ligero: "Ligero", sin: "Sin ventaja", revision: "En revisión" };
  function picksDe(g, n) {
    if (!n || !n.spread) return [];
    if (ALERTAS[g.evento]) return picksBase(g, n).map((p) => ({ ...p, nivel: p.nivel === "sin" ? "sin" : "revision" }));
    return picksBase(g, n);
  }
  function picksBase(g, n) {
    const out = [];
    const sp = n.spread, por = Math.round(Math.abs(n.margen));
    const fav = n.margen >= 0 ? g.local.abrev : g.visita.abrev;
    out.push({ mercado: "Spread", nivel: nivelDe(sp.pct), texto: textoSpread(g, sp.lado, sp.linea), pct: sp.pct,
      tenemos: por ? `Tenemos ${fav} por ${por}` : "Tenemos un partido parejo" });
    if (n.tot) out.push({ mercado: "Total", nivel: nivelDe(n.tot.pct), texto: `${n.tot.lado === "Over" ? "Altas" : "Bajas"} ${linea(n.tot.linea)}`,
      pct: n.tot.pct, tenemos: `Tenemos ${Math.round(n.total)}` });
    return out;
  }
  function mercados(g, n) {
    const ps = picksDe(g, n);
    if (!ps.length) return `<p class="sin-linea">Todavía no hay línea de DraftKings.</p>`;
    const caja = (p) => `<div class="pk pk-${p.nivel}">${p.nivel === "pick" ? '<i class="punto" aria-hidden="true"></i>' : ""}
        <span class="pk-et">${p.mercado}</span>
        <b>${esc(p.texto)}</b>
        <span class="pk-p"><em>${NIVEL_TXT[p.nivel]}</em> · ${pct(p.pct)}${p.nivel === "sin" ? "" : " de sims"}</span>
        <span class="pk-t">${esc(p.tenemos)}</span>
      </div>`;
    const ml = g.linea && g.linea.ml_local != null
      ? `<p class="ml-linea"><span>Ganador · DraftKings</span><b>${esc(g.visita.abrev)} ${momioTxt(g.linea.ml_visita)}</b><b>${esc(g.local.abrev)} ${momioTxt(g.linea.ml_local)}</b></p>` : "";
    return `<div class="picks2">${ps.map(caja).join("")}</div>${ml}`;
  }
  function estadoChip(g) {
    if (g.estado === "post") return `<span class="chip">Terminado</span>`;
    if (g.estado === "in") return `<span class="chip chip-vivo"><i></i>En juego</span>`;
    return "";
  }

  // ---------------------------------------------------------------- secciones y selector de fecha
  function secciones(sec, f) {
    return `<nav class="secciones" aria-label="Secciones">${[["d", "Partidos"], ["j", "Jugadores"]]
      .map(([k, t]) => `<a href="#/${k}/${esc(f)}" ${sec === k ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
  }
  function navFecha(fs, f) {
    const i = fs.indexOf(f);
    return `<div class="fecha-sel">
        <button class="icono-btn" aria-label="Día anterior" ${i <= 0 ? "disabled" : ""} data-ir="${esc(fs[i - 1] || "")}">${ICONO.atras}</button>
        <span class="fecha-txt">${ICONO.cal}${esc(fechaLarga(f))}</span>
        <button class="icono-btn" aria-label="Día siguiente" ${i >= fs.length - 1 ? "disabled" : ""} data-ir="${esc(fs[i + 1] || "")}">${ICONO.sig}</button>
      </div>`;
  }

  // ---------------------------------------------------------------- jugadores: picks en prueba con su propio récord
  async function vistaJugadores(f) {
    let fs = fechas();
    if (!fs.length) { try { await cargarScript("datos/fechas.js"); } catch (e) { /* sin conexión */ } fs = fechas(); }
    if (!window.SIMULADOR_JUGADORES) { try { await cargarScript("datos/jugadores.js"); } catch (e) { /* aún no hay */ } }
    if (!fs.length) return estadoError("No se pudo cargar la lista de partidos.");
    f = fs.includes(f) ? f : fechaInicial();
    ESTADO.fecha = f;
    const d = await cargarDia(f);
    if (!d) return estadoError(`No se pudieron cargar los partidos del ${fechaLarga(f).toLowerCase()}.`);
    pie(d);
    const ps = d.partidos.map((g) => ({ g }));
    $app.innerHTML = `<div class="vista">${secciones("j", f)}${navFecha(fs, f)}
      <section class="dia-cab"><h1>Jugadores</h1><p class="sub"><span class="raya"></span>En prueba: todavía no está comprobado que ganen</p></section>
      ${recordJugadores()}
      ${picksJugadores(ps, f) || vacioHTML("No hay picks de jugadores este día", "Salen solo cuando el precio parece convenir.")}
    </div>`;
    conectarDia(f, "j");
    revisarLesiones(d).then((cambio) => { if (cambio && ESTADO.fecha === f && location.hash.startsWith("#/j")) vistaJugadores(f); });
  }

  // ---------------------------------------------------------------- inicio: partidos del día
  async function vistaDia(f) {
    let fs = fechas();
    if (!fs.length) { // por si la lista de días no llegó (caché del celular, conexión): se pide otra vez
      try { await cargarScript("datos/fechas.js"); } catch (e) { /* sin conexión */ }
      fs = fechas();
    }
    if (!fs.length) return estadoError("No se pudo cargar la lista de partidos.");
    f = f || fechaInicial();
    ESTADO.fecha = f;
    if (!fs.includes(f)) {
      $app.innerHTML = `<div class="vista">${vacioHTML("No hay simulaciones de ese día", "Solo se guardan los días que corrió el simulador.")}<a class="boton sec centro" href="#/">Ver el día más reciente</a></div>`;
      return;
    }
    const d = await cargarDia(f);
    if (!d) return estadoError(`No se pudieron cargar los partidos del ${fechaLarga(f).toLowerCase()}.`);
    pie(d);
    const nav = secciones("d", f) + navFecha(fs, f);
    if (!d.partidos.length) {
      $app.innerHTML = `<div class="vista">${nav}${vacioHTML("No hay partidos este día", "Cambia de fecha con las flechas.")}</div>`;
      conectarDia(f);
      return;
    }
    const ps = d.partidos.map((g) => ({ g, n: g.sin_simular ? null : numeros(g) }));
    const orden = {
      hora: (a, b) => a.g.inicio_utc.localeCompare(b.g.inicio_utc),
      prob: (a, b) => (b.n ? Math.abs(b.g.prob_local - 0.5) : -1) - (a.n ? Math.abs(a.g.prob_local - 0.5) : -1),
      spread: (a, b) => ((b.n && b.n.spread && b.n.spread.pct) || 0) - ((a.n && a.n.spread && a.n.spread.pct) || 0),
      total: (a, b) => ((b.n && b.n.tot && b.n.tot.pct) || 0) - ((a.n && a.n.tot && a.n.tot.pct) || 0),
    }[ESTADO.orden];
    ps.sort(orden);
    const act = new Intl.DateTimeFormat("es-MX", { timeZone: ZONA, hour: "numeric", minute: "2-digit" }).format(new Date(d.actualizado));
    $app.innerHTML = `<div class="vista">
      <section class="dia-cab">
        ${nav}
        <h1>Partidos del día</h1>
        <p class="sub"><span class="raya"></span>${d.partidos.length} ${d.partidos.length === 1 ? "partido" : "partidos"} · actualizado ${esc(act)}</p>
        <div class="segmento" role="group" aria-label="Ordenar partidos">
          ${[["hora", "Hora"], ["prob", "Favorito"], ["spread", "Spread"], ["total", "Total"]]
            .map(([k, t]) => `<button data-orden="${k}" aria-pressed="${ESTADO.orden === k}">${t}</button>`).join("")}
        </div>
      </section>
      ${loPrincipal(ps, f)}
      ${comoVamos()}
      ${avisosHTML()}
      <div class="rejilla">${ps.map((x) => tarjetaPartido(x.g, x.n, f)).join("")}</div>
    </div>`;
    conectarDia(f);
    conectarAvisos();
    revisarLesiones(d).then((cambio) => { if (cambio && ESTADO.fecha === f && !/^#\/[pj]\//.test(location.hash)) vistaDia(f); });
  }


  // ---------------------------------------------------------------- notificaciones al celular (web push, como NBA Edge)
  const VAPID_PUBLICA = "BIL-IdZYunH2XOUjhtUiQXPsObovGOdTnBaWJqR6j3TtF333WhKEZSwFe_uMOIkTMI4miheWIfs8IZB531A9JL0";
  const API_AVISOS = "https://simulador-avisos.vercel.app/api/suscribir";
  const esIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
  const instalada = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  function b64ABytes(b64) {
    const raw = atob((b64 + "=".repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/"));
    return Uint8Array.from(raw, (ch) => ch.charCodeAt(0));
  }
  async function registroSW() { return (await navigator.serviceWorker.getRegistration("./")) || navigator.serviceWorker.register("sw.js"); }
  async function estadoAvisos() {
    if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return esIOS() && !instalada() ? "ios" : "no";
    if (Notification.permission === "denied") return "bloqueado";
    try { const r = await registroSW(); return (await r.pushManager.getSubscription()) ? "activo" : "inactivo"; } catch (e) { return "inactivo"; }
  }
  function avisosHTML() {
    return `<section class="avisos-cel" id="avisos-cel"><div class="ac-fila"><span class="ac-icono" aria-hidden="true">🔔</span>
      <div class="ac-txt"><b>Picks en tu celular</b><small id="ac-estado">Revisando…</small></div>
      <button class="boton ac-boton" id="ac-boton" disabled>Activar</button></div>
      <p class="nota" id="ac-ayuda" hidden></p></section>`;
  }
  async function conectarAvisos() {
    const btn = document.getElementById("ac-boton");
    if (!btn) return;
    const est = document.getElementById("ac-estado"), ayuda = document.getElementById("ac-ayuda");
    const pintar = (e, msg) => {
      btn.disabled = !["activo", "inactivo"].includes(e);
      btn.textContent = e === "activo" ? "Desactivar" : "Activar";
      btn.classList.toggle("sec", e === "activo");
      est.textContent = msg || { activo: "Activas en este celular: te avisamos cuando salgan los picks.", inactivo: "Te avisamos el pick final ~25 min antes de cada partido.",
        bloqueado: "Las bloqueaste para esta página.", ios: "En iPhone primero instala la app.", no: "Este navegador no las admite (en Android usa Chrome)." }[e];
      ayuda.hidden = !["ios", "bloqueado"].includes(e);
      ayuda.innerHTML = e === "ios" ? "En Safari toca <b>Compartir</b> → <b>Agregar a inicio</b>, abre el Simulador desde ese ícono y vuelve a tocar <b>Activar</b> (iOS 16.4 o más reciente)."
        : e === "bloqueado" ? "Permítelas en los ajustes del navegador (candado junto a la dirección → Notificaciones → Permitir) y vuelve a intentarlo." : "";
    };
    pintar(await estadoAvisos());
    btn.onclick = async () => {
      btn.disabled = true;
      try {
        const r = await registroSW();
        const sub = await r.pushManager.getSubscription();
        if (sub) {
          await fetch(API_AVISOS, { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subscription: sub.toJSON() }) }).catch(() => {});
          await sub.unsubscribe();
          return pintar("inactivo", "Desactivadas en este celular.");
        }
        const perm = await Notification.requestPermission();
        if (perm !== "granted") return pintar(perm === "denied" ? "bloqueado" : "inactivo");
        const nueva = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ABytes(VAPID_PUBLICA) });
        const res = await fetch(API_AVISOS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subscription: nueva.toJSON() }) });
        if (!res.ok) throw new Error("No se pudo guardar");
        pintar("activo", "¡Listo! Te avisamos cuando salgan los picks.");
      } catch (e) {
        pintar(await estadoAvisos(), "No se pudo activar. Revisa tu conexión e inténtalo otra vez.");
      }
    };
  }

  // ---------------------------------------------------------------- fase, mejores picks, récord y revisión en vivo
  const FASE = { manana: "Preliminar", "1h": "1 h antes", final: "Final" };
  function faseTxt(g) {
    if (!g.fase || g.sin_simular || g.estado !== "pre") return "";
    return ` · <span class="fase fase-${esc(g.fase)}">${esc(FASE[g.fase] || g.fase)}</span>`;
  }
  function alertaHTML(g) {
    const a = ALERTAS[g.evento];
    return a ? `<p class="alerta"><i></i>En revisión: ${esc(a.join(", "))} ya no ${a.length > 1 ? "juegan" : "juega"} (ESPN lo confirmó después de la última simulación). El pick no se recomienda.</p>` : "";
  }
  // lo principal del día: resultado, spread y total más fuertes (aunque no lleguen a Pick, y se dice)
  function loPrincipal(ps, f) {
    const pend = ps.filter(({ g, n }) => n && g.estado === "pre");
    const base = pend.length ? pend : ps.filter(({ n }) => n);
    if (!base.length) return "";
    const item = (g, txt, p, sub) => `<li><a href="#/p/${esc(f)}/${esc(g.evento)}"><i class="punto${p.nivel === "pick" ? "" : " tenue"}"></i><b>${esc(txt)}</b>
      <span>${esc(g.visita.abrev)} @ ${esc(g.local.abrev)} · ${esc(hora(g.inicio_utc))}</span><em>${pct(p.pct)}</em><small>${esc(sub)}</small></a></li>`;
    const top = (xs) => xs.sort((a, b) => b.p.pct - a.p.pct).slice(0, 3);
    const gan = top(base.map(({ g }) => ({ g, p: { pct: Math.max(g.prob_local, 1 - g.prob_local), nivel: ALERTAS[g.evento] ? "revision" : "gana" } })))
      .map(({ g, p }) => item(g, `Gana ${g.prob_local >= 0.5 ? g.local.abrev : g.visita.abrev}`, p, p.nivel === "revision" ? "En revisión" : `${g.comun.away}-${g.comun.home}`));
    const merc = (m) => top(base.flatMap(({ g, n }) => picksDe(g, n).filter((p) => p.mercado === m).map((p) => ({ g, p })))).map(({ g, p }) => item(g, p.texto, p, NIVEL_TXT[p.nivel]));
    const hay = base.some(({ g, n }) => picksDe(g, n).some((p) => p.nivel === "pick"));
    const col = (t, filas) => `<div class="lp-col"><p class="et">${t}</p>${filas.length ? `<ol>${filas.join("")}</ol>` : `<p class="nota">Todavía no hay línea.</p>`}</div>`;
    return `<section class="mejores principal"><h2>${pend.length ? "Lo más fuerte del día" : "Así quedó el día"}</h2>
      <div class="lp-rejilla">${col("Resultado", gan)}${col("Spread", merc("Spread"))}${col("Totales", merc("Total"))}</div>
      <p class="nota">${hay ? `Pick = ${UMBRALES.pick} % o más de las simulaciones contra la línea.` : `Ningún spread o total llega a Pick (${UMBRALES.pick} %). Estos son los que más se acercan, no son recomendación de apuesta.`}</p></section>`;
  }
  function recordJugadores() {
    const r = (window.SIMULADOR_JUGADORES || {}).record || {}, n = (r.gana || 0) + (r.pierde || 0);
    return `<section class="tarjeta rec-jug"><p class="et">Récord de jugadores</p>${n
      ? `<div class="rv-fila"><span>Desde el 10 de diciembre</span><b>${r.gana}-${r.pierde}</b><em>${pct(r.gana / n, 1)}</em><small>${r.unidades >= 0 ? "+" : ""}${num(r.unidades, 1)} u</small></div>`
      : `<p class="nota">Aún sin resultados. Se califican al día siguiente.</p>`}</section>`;
  }
  // picks de jugadores (en prueba): un pick por jugador, con el precio del momento en que salió; récord aparte
  function picksJugadores(ps, f) {
    const J = window.SIMULADOR_JUGADORES;
    const todos = (J && J.dias && J.dias[f]) || [];
    if (!todos.length) return "";
    const juegos = Object.fromEntries(ps.map(({ g }) => [g.evento, g]));
    const RES = { gana: "Ganó", pierde: "Perdió", empate: "Empate", nulo: "No jugó" };
    const corto = (n) => { const a = String(n).split(" "); return `${a[0][0]}. ${a.slice(1).join(" ")}`; };
    const fila = (x) => {
      const g = juegos[x.evento];
      if (!g) return "";
      const fuera = !x.resultado && (x.fuera || (ALERTAS[x.evento] || []).some((n) => n === corto(x.jugador)));
      const fin = x.resultado ? `${RES[x.resultado]}${x.real != null ? ` · hizo ${num(x.real, 0)}` : ""}`
        : fuera ? "No juega: no cuenta" : x.ahora && g.estado === "pre" ? `Ahora: ${x.ahora.linea} (${momioTxt(x.ahora.momio)})` : "";
      return `<li class="${x.resultado ? `pj-${esc(x.resultado)}` : fuera ? "pj-fuera" : ""}"><a href="#/p/${esc(f)}/${esc(x.evento)}"><i class="punto"></i><b>${esc(x.jugador)}</b>
        <span><strong>${esc(x.texto)}</strong>${esc(g.visita.abrev)} @ ${esc(g.local.abrev)} · ${esc(hora(g.inicio_utc))}</span>
        <em>${momioTxt(x.momio)}</em><small>${esc(fin || `${pct(x.prob)} prob.`)}</small></a></li>`;
    };
    const filas = todos.map(fila).filter(Boolean);
    if (!filas.length) return "";
    return `<section class="mejores jugadores"><p class="et">Picks de jugadores <span class="prueba">En prueba</span></p>
      <ol>${filas.join("")}</ol>
      <p class="nota">Línea y momio de DraftKings cuando salió el pick. Si tu casa da un número peor, ya no es el mismo pick.</p></section>`;
  }
  function comoVamos() {
    const r = window.SIMULADOR_RECORD;
    if (!r || !r.total) return "";
    const suma = (obj, nivel) => Object.entries(obj || {}).filter(([k]) => k.startsWith(nivel + "|")).reduce((a, [, v]) => ({ g: a.g + v.gana, p: a.p + v.pierde, e: a.e + v.empate, u: a.u + v.unidades }), { g: 0, p: 0, e: 0, u: 0 });
    const fila = (t, s) => s.g + s.p ? `<div class="rv-fila"><span>${t}</span><b>${s.g}-${s.p}${s.e ? `-${s.e}` : ""}</b><em>${pct(s.g / (s.g + s.p), 1)}</em><small>${s.u >= 0 ? "+" : ""}${num(s.u, 1)} u</small></div>` : "";
    const pk = suma(r.total, "pick"), lg = suma(r.total, "ligero"), pk30 = suma(r["30d"], "pick");
    const gn = r.ganadores || {};
    const ganan = gn.partidos ? `<div class="rv-fila"><span>Ganadores acertados</span><b>${gn.aciertos} de ${gn.partidos}</b><em>${pct(gn.aciertos / gn.partidos, 1)}</em><small></small></div>${gn.partidos_linea ? `<div class="rv-fila"><span>Favorito de la casa</span><b>${gn.aciertos_linea} de ${gn.partidos_linea}</b><em>${pct(gn.aciertos_linea / gn.partidos_linea, 1)}</em><small></small></div>` : ""}` : "";
    const inc = r.inclinaciones || {};
    const filaI = (tit, s) => s && s.gana + s.pierde ? `<div class="rv-fila"><span>${tit}</span><b>${s.gana}-${s.pierde}${s.empate ? `-${s.empate}` : ""}</b><em>${pct(s.gana / (s.gana + s.pierde), 1)}</em><small></small></div>` : "";
    if (!ganan && !(pk.g + pk.p + lg.g + lg.p)) return r.desde ? `<details class="tarjeta plegable como-vamos"><summary>Cómo vamos</summary><p class="nota">El récord empezó de cero el ${esc(new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long" }).format(new Date(`${r.desde}T12:00:00`)))}. Aquí aparecerán los picks en cuanto se califiquen.</p></details>` : "";
    const desde = r.desde ? ` desde el ${new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long" }).format(new Date(`${r.desde}T12:00:00`))}` : "";
    return `<details class="tarjeta plegable como-vamos" open><summary>Cómo vamos${esc(desde)}</summary>
      ${ganan}${filaI("Spread · todos los partidos", inc.spread)}${filaI("Totales · todos los partidos", inc.total)}${fila("Solo Picks", pk)}${pk30.g + pk30.p === pk.g + pk.p ? "" : fila("Picks · últimos 30 días", pk30)}${fila("Solo Ligeros", lg)}
      <p class="nota">Contra la línea de DraftKings. Para ganar a momio −110 hace falta acertar más de 52.4 %. Unidades: 1 por pick a −110. El simulador mide cada pick y cada semana ajusta sus umbrales solo si los datos lo justifican.</p></details>`;
  }
  async function revisarLesiones(d) {
    const pend = d.partidos.filter((g) => g.estado === "pre" && !g.sin_simular && g.jugadores);
    if (!pend.length) return false;
    let datosLes;
    try { datosLes = await fetch("https://site.api.espn.com/apis/site/v2/sports/basketball/nba/injuries", { cache: "no-store" }).then((r) => r.json()); }
    catch (e) { return false; }
    const norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[.'’-]/g, " ").replace(/\b(jr|sr|ii|iii|iv)\b/g, "").replace(/\s+/g, " ").trim();
    const porEquipo = {};
    (datosLes.injuries || []).forEach((eq) => { porEquipo[eq.displayName] = Object.fromEntries((eq.injuries || []).map((i) => [norm(i.athlete && i.athlete.displayName), i.status || ""])); });
    let cambio = false;
    pend.forEach((g) => {
      const fuera = [];
      [["local", g.local], ["visita", g.visita]].forEach(([lado, eq]) => {
        const st = porEquipo[eq.completo] || {};
        (g.jugadores[lado] || []).forEach((j) => {
          const ahora = st[norm(j.nombre)] || "";
          const antes = j.estatus || "";
          if (j.min >= 18 && /^out/i.test(ahora) && !/^(out|doubtful)/i.test(antes)) fuera.push(j.corto);
        });
      });
      const prev = (ALERTAS[g.evento] || []).join();
      if (fuera.length) ALERTAS[g.evento] = fuera; else delete ALERTAS[g.evento];
      if (prev !== fuera.join()) cambio = true;
    });
    return cambio;
  }
  function conectarDia(f, sec = "d") {
    $app.querySelectorAll("[data-ir]").forEach((b) => b.addEventListener("click", () => b.dataset.ir && (location.hash = `#/${sec}/${b.dataset.ir}`)));
    $app.querySelectorAll("[data-orden]").forEach((b) => b.addEventListener("click", () => { ESTADO.orden = b.dataset.orden; vistaDia(f); }));
  }

  function rgba(hex, a) {
    const h = /^[0-9a-f]{6}$/i.test(hex || "") ? hex : "8c8a9a";
    return `rgba(${[0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(",")},${a})`;
  }
  function tarjetaPartido(g, n, f) {
    const c = colores(g);
    const estilo = `--cl:${c.fuerteL};--cv:${c.fuerteV};--gl:${rgba(g.local.color, 0.2)};--gv:${rgba(g.visita.color, 0.2)}`;
    const ps = picksDe(g, n).filter((p) => p.nivel === "pick");
    const etiquetas = ps.map((p) => `<span class="tag-oro">${esc(p.texto)}</span>`).join("");
    const lado = (eq, der) => `<div class="lado${der ? " der" : ""}">${logo(eq, 44)}<b>${esc(eq.abrev)}</b><small>${esc(eq.nombre)}</small></div>`;
    const top = `<div class="juego-top"><span class="chip hora-chip">${esc(hora(g.inicio_utc))}${faseTxt(g)}</span><span class="etiquetas">${estadoChip(g)}${etiquetas}</span></div>`;
    if (!n) {
      const r = g.real || {};
      return `<div class="juego sin" style="${estilo}">${top}
        <div class="duelo">${lado(g.visita)}<div class="centro"><div class="marcador-g"><span>${esc(r.visita ?? "–")}</span><span>${esc(r.local ?? "–")}</span></div><small>${esc(g.estado_texto || "")}</small></div>${lado(g.local, true)}</div>
        <p class="nota centro">${esc(g.sin_simular || "Sin simulación.")}</p></div>`;
    }
    const pv = 1 - g.prob_local, ganaL = g.comun.home > g.comun.away;
    return `<a class="juego" href="#/p/${esc(f)}/${esc(g.evento)}" style="${estilo}">
      ${top}
      <div class="duelo">
        ${lado(g.visita)}
        <div class="centro"><div class="marcador-g"><span class="${ganaL ? "pierde" : ""}">${g.comun.away}</span><span class="${ganaL ? "" : "pierde"}">${g.comun.home}</span></div><small>Marcador más común</small></div>
        ${lado(g.local, true)}
      </div>
      <div class="prob"><span>${pct(pv)}</span><div class="barra-p" aria-label="Probabilidad de ganar"><i style="flex:${pv.toFixed(3)};background:var(--cv)"></i><i style="flex:${g.prob_local.toFixed(3)};background:var(--cl)"></i></div><span>${pct(g.prob_local)}</span></div>
      ${alertaHTML(g)}
      ${mercados(g, n)}
      ${g.real && g.estado === "post" ? `<p class="real">Final real · ${esc(g.visita.abrev)} ${esc(g.real.visita)} – ${esc(g.real.local)} ${esc(g.local.abrev)}</p>` : ""}
    </a>`;
  }

  const apellido = (n) => String(n || "").split(" ").slice(1).join(" ") || n;
  function lideres(g) {
    const cat = [["pts", "Puntos"], ["reb", "Rebotes"], ["ast", "Asistencias"]];
    const top = (js, k) => js.slice().sort((a, b) => b[k] - a[k])[0];
    return `<div class="lideres">${cat.map(([k, t]) => {
      const v = top(g.jugadores.visita, k), l = top(g.jugadores.local, k);
      return `<div class="lider"><span class="lider-et">${t}</span>
        <div><span>${esc(apellido(v.corto))}</span><b>${num(v[k], 1)}</b></div>
        <div><span>${esc(apellido(l.corto))}</span><b>${num(l[k], 1)}</b></div></div>`;
    }).join("")}</div>`;
  }

  function pie(d) {
    if (d.umbrales) UMBRALES = { ...UMBRALES, ...d.umbrales };
    document.getElementById("version").textContent = NOMBRE_VERSION[d.version] || "modelo";
    const t = new Intl.DateTimeFormat("es-MX", { timeZone: ZONA, dateStyle: "medium", timeStyle: "short" }).format(new Date(d.actualizado));
    document.getElementById("actualizado").textContent = `Simulado el ${t} (hora de Ciudad de México).`;
  }

  // ---------------------------------------------------------------- estados: carga, vacío y error
  function esqueleto(tipo) {
    const tarjeta = `<div class="juego esq"><div class="esq-l w30"></div><div class="esq-fila"><span class="esq-c"></span><div class="esq-l w50"></div></div><div class="esq-fila"><span class="esq-c"></span><div class="esq-l w40"></div></div><div class="esq-l w100 alto"></div></div>`;
    if (tipo === "partido") return `<div class="vista"><div class="esq-l w30"></div><div class="tarjeta esq esq-cancha"></div><div class="tarjeta esq" style="height:140px"></div></div>`;
    return `<div class="vista"><div class="esq-l w40"></div><div class="esq-l w60 grande"></div><div class="rejilla">${tarjeta.repeat(4)}</div></div>`;
  }
  const vacioHTML = (titulo, texto) => `<div class="estado-vacio"><div class="estado-icono"><img src="icono.svg" alt="" width="56" height="56"></div><h2>${esc(titulo)}</h2><p>${esc(texto)}</p></div>`;
  function estadoVacio(titulo, texto) { $app.innerHTML = `<div class="vista">${vacioHTML(titulo, texto)}</div>`; }
  function estadoError(texto) {
    $app.innerHTML = `<div class="vista"><div class="estado-vacio"><div class="estado-icono error">!</div><h2>Algo falló</h2><p>${esc(texto)} Revisa tu conexión e inténtalo otra vez.</p>
      <button class="boton" id="reintentar">Reintentar</button></div></div>`;
    document.getElementById("reintentar").addEventListener("click", () => { $app.innerHTML = esqueleto(); setTimeout(ruta, 150); });
  }

  // ---------------------------------------------------------------- partido
  async function vistaPartido(f, evento) {
    const d = await cargarDia(f);
    if (!d) return estadoError("No se pudo cargar este partido.");
    const g = d.partidos.find((x) => x.evento === evento);
    if (!g) { $app.innerHTML = `<div class="vista">${vacioHTML("No encontré ese partido", "Quizá cambió el calendario.")}<a class="boton sec centro" href="#/d/${esc(f)}">Ver los partidos del día</a></div>`; return; }
    ESTADO.fecha = f;
    pie(d);
    const volver = `<a class="volver" href="#/d/${esc(f)}">${ICONO.atras}Partidos</a>`;
    if (g.sin_simular) { $app.innerHTML = `<div class="vista">${volver}${vacioHTML("Sin simulación", g.sin_simular)}</div>`; return; }
    const c = colores(g), n = numeros(g);
    $app.innerHTML = `<div class="vista partido" style="--cl:${c.fuerteL};--cv:${c.fuerteV}">
      ${volver}
      <header class="marcador-cab">
        <div class="mc-eq">${logo(g.visita, 52)}<b>${esc(g.visita.nombre)}</b><small>${esc(g.visita.abrev)}${g.visita.record ? ` · ${esc(g.visita.record)}` : ""}</small></div>
        <div class="mc-centro">
          <div class="mc-marcador"><span id="vivo-v">0</span><i>–</i><span id="vivo-l">0</span></div>
          <span class="mc-reloj" id="reloj">SIM · 1C 12:00</span>
          <span class="mc-hora">${esc(hora(g.inicio_utc))}${faseTxt(g)} ${estadoChip(g)}</span>
        </div>
        <div class="mc-eq">${logo(g.local, 52)}<b>${esc(g.local.nombre)}</b><small>${esc(g.local.abrev)}${g.local.record ? ` · ${esc(g.local.record)}` : ""} · local</small></div>
      </header>
      ${g.real && g.estado === "post" ? `<p class="real centro">Final real · ${esc(g.visita.abrev)} ${esc(g.real.visita)} – ${esc(g.real.local)} ${esc(g.local.abrev)}</p>` : ""}
      <div class="juego-grid">
        <div class="col-izq">
        <section class="tarjeta area-sim">
          <div class="sec-cab"><h2 id="titulo-cancha">El partido más común</h2>
            <button class="icono-btn suave" id="otra" aria-label="Ver otra simulación">${ICONO.otra}</button></div>
          <div class="cancha-caja" id="cancha"></div>
          <div class="controles">
            <button class="play" id="play" aria-label="Pausa">${ICONO.pausa}</button>
            <input type="range" id="barra-tiempo" min="0" max="2880" step="any" value="0" aria-label="Moverse por el partido simulado">
            <span class="t-reloj" id="reloj2">1C 12:00</span>
          </div>
          <div class="controles-2">
            <div class="velocidades" role="group" aria-label="Velocidad">${[1, 2, 4, 8].map((v) => `<button data-vel="${v}" aria-pressed="${v === 1}">${v}×</button>`).join("")}</div>
            <button class="icono-btn suave" id="play2" aria-label="Reproducir o pausar">${ICONO.pausa}</button>
          </div>
          <ul class="jugadas" id="jugadas"></ul>
          <details class="plegable">
            <summary>Box en vivo</summary>
            <div class="mini-box" id="mini-box"></div>
          </details>
        </section>
        <details class="tarjeta plegable area-dist">
          <summary>Distribución de las simulaciones</summary>
          <div id="sims"></div>
        </details>
        <details class="tarjeta plegable area-box">
          <summary>Box score</summary>
          <div id="box"></div>
        </details>
        </div>
        <div class="col-der">
        <section class="tarjeta area-clave">
          <div class="sec-cab"><h2>10,000 simulaciones</h2><span class="sec-nota">${esc(g.local.abrev)} gana ${pct(g.prob_local)}</span></div>
          <div class="prob-grande">
            <div><b>${pct(1 - g.prob_local)}</b><span>${esc(g.visita.nombre)}</span></div>
            <div class="der"><b>${pct(g.prob_local)}</b><span>${esc(g.local.nombre)}</span></div>
          </div>
          <div class="barra-p grande" aria-hidden="true"><i style="flex:${(1 - g.prob_local).toFixed(3)};background:var(--cv)"></i><i style="flex:${g.prob_local.toFixed(3)};background:var(--cl)"></i></div>
          <p class="nota">Marcador más común: ${esc(g.visita.abrev)} ${g.comun.away} – ${g.comun.home} ${esc(g.local.abrev)}. Momio justo: ${esc(g.visita.abrev)} ${momio(1 - g.prob_local)} · ${esc(g.local.abrev)} ${momio(g.prob_local)}.</p>
          <div id="clave-mercados">${alertaHTML(g)}${mercados(g, n)}</div>
          ${g.linea && g.linea.ml_local != null ? `<p class="nota">DraftKings: ${esc(g.visita.abrev)} ${momioTxt(g.linea.ml_visita)} · ${esc(g.local.abrev)} ${momioTxt(g.linea.ml_local)}${mercadoGanador(g) != null ? ` (sin margen: ${esc(g.local.abrev)} ${pct(mercadoGanador(g))})` : ""}.</p>` : ""}
        </section>
        <section class="tarjeta area-flujo">
          <div class="sec-cab"><h2 id="titulo-cuartos">Por cuarto</h2></div>
          <div id="cuartos"></div>
          <div class="flujo" id="flujo"></div>
        </section>
        <details class="tarjeta plegable area-notas" open>
          <summary>Líderes y avisos</summary>
          ${lideres(g)}
          ${g.avisos && g.avisos.length ? `<ul class="avisos">${g.avisos.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
          <p class="nota">${g.reporte_lesiones ? `Reporte oficial de lesiones: ${esc(g.reporte_lesiones)}.` : "Sin reporte oficial de lesiones al simular."} Líneas: ${g.linea ? esc(g.linea.fuente) : "sin línea"}. Props de jugadores: pendiente.</p>
        </details>
        </div>
      </div>
    </div>`;
    revisarLesiones(d).then((cambio) => {
      const el = document.getElementById("clave-mercados");
      if (cambio && el) el.innerHTML = alertaHTML(g) + mercados(g, n);
    });
    const rep = new Reproductor(g, c);
    ESTADO.rep = rep;
    pintarSims(g, c, n, rep);
    rep.cargar(0);
    rep.play();
  }

  // ---------------------------------------------------------------- distribución de las 10,000 simulaciones
  function pintarSims(g, c, n, rep) {
    const el = document.getElementById("sims");
    const hm = g.hist_margen, ht = g.hist_total;
    const sL = g.linea ? -g.linea.spread_local : medio(n.margen);
    const tL = g.linea && g.linea.total != null ? g.linea.total : medio(n.total);
    const tot = hm.counts.reduce((a, b) => a + b, 0);
    const rangos = [[1, 5], [6, 10], [11, 15], [16, 20], [21, 999]];
    const filas = (sgn, col) => rangos.map(([a, b]) => {
      let s = 0; hm.counts.forEach((k, i) => { const v = sgn * (hm.min + i); if (v >= a && v <= b) s += k; });
      return `<div class="cubeta-fila"><span>${b > 99 ? `${a}+` : `${a}–${b}`}</span><span class="b"><i style="width:${Math.max(2, (100 * s) / tot * 2.4)}%;background:${col}"></i></span><span>${pct(s / tot)}</span></div>`;
    }).join("");
    el.innerHTML = `
      <div class="dist-cab"><span class="et">Margen</span><span id="m-lab"></span></div>
      <div class="hist" id="h-margen"></div>
      <input type="range" id="r-margen" aria-label="Elegir un spread">
      <p class="nota" id="m-nota"></p>
      <div class="dist-cab"><span class="et">Total</span><span id="t-lab"></span></div>
      <div class="hist" id="h-total"></div>
      <input type="range" id="r-total" aria-label="Elegir un total">
      <p class="nota" id="t-nota"></p>
      <div class="cubetas"><div><p class="et">${esc(g.visita.abrev)} gana por</p>${filas(-1, "var(--cv)")}</div><div><p class="et">${esc(g.local.abrev)} gana por</p>${filas(1, "var(--cl)")}</div></div>`;
    const lo = percentilHist(hm, 0.004), hi = percentilHist(hm, 0.996), comM = g.comun.home - g.comun.away;
    const rM = document.getElementById("r-margen");
    rM.min = Math.min(lo, sL - 1); rM.max = Math.max(hi, sL + 1); rM.step = 0.5; rM.value = sL;
    const pintarM = () => {
      const x = parseFloat(rM.value);
      document.getElementById("h-margen").innerHTML = histograma(hm, lo, hi, (v) => (v > 0 ? "var(--cl)" : "var(--cv)"), x, comM, sL)
        + `<div class="ejes"><span>${esc(g.visita.abrev)} por ${-lo}</span><span>┆ línea · ● más común</span><span>${esc(g.local.abrev)} por ${hi}</span></div>`;
      const p = probMayor(hm, x), den = p.mayor + p.menor || 1, sp = -x;
      const tL2 = `${g.local.abrev} ${signo(sp)}`, tV2 = `${g.visita.abrev} ${signo(-sp)}`;
      document.getElementById("m-lab").innerHTML = `${esc(tV2)} <b>${pct(p.menor / den)}</b> · ${esc(tL2)} <b>${pct(p.mayor / den)}</b>`;
      document.getElementById("m-nota").textContent = `Desliza para probar cualquier spread. Momio justo ${p.mayor >= p.menor ? tL2 : tV2}: ${momio(Math.max(p.mayor, p.menor) / den)}.`;
    };
    rM.addEventListener("input", pintarM); pintarM();
    const lo2 = percentilHist(ht, 0.004), hi2 = percentilHist(ht, 0.996), comT = g.comun.home + g.comun.away;
    const rT = document.getElementById("r-total");
    rT.min = Math.min(lo2, tL - 1); rT.max = Math.max(hi2, tL + 1); rT.step = 0.5; rT.value = tL;
    const pintarT = () => {
      const x = parseFloat(rT.value);
      document.getElementById("h-total").innerHTML = histograma(ht, lo2, hi2, (v) => (v > x ? "var(--durazno)" : "var(--lavanda)"), x, comT, tL)
        + `<div class="ejes"><span>${lo2}</span><span>┆ línea · ● más común</span><span>${hi2}</span></div>`;
      const p = probMayor(ht, x), den = p.mayor + p.menor || 1;
      document.getElementById("t-lab").innerHTML = `Bajas ${linea(x)} <b>${pct(p.menor / den)}</b> · Altas <b>${pct(p.mayor / den)}</b>`;
      document.getElementById("t-nota").textContent = `Desliza para probar cualquier total. Momio justo ${p.mayor >= p.menor ? "altas" : "bajas"} ${linea(x)}: ${momio(Math.max(p.mayor, p.menor) / den)}.`;
    };
    rT.addEventListener("input", pintarT); pintarT();
    document.getElementById("otra").addEventListener("click", () => {
      const k = (rep.k + 1) % g.simulaciones.length;
      rep.cargar(k); rep.play();
    });
  }

  function histograma(h, lo, hi, color, sel, comun, lineaMercado) {
    const W = 600, H = 96, n = hi - lo + 1, bw = W / n;
    let max = 0;
    for (let v = lo; v <= hi; v++) max = Math.max(max, h.counts[v - h.min] || 0);
    const xs = (v) => (v - lo + 0.5) * bw;
    let barras = "";
    for (let v = lo; v <= hi; v++) {
      const k = h.counts[v - h.min] || 0, alto = (k / max) * (H - 14);
      barras += `<rect x="${((v - lo) * bw + 0.7).toFixed(1)}" y="${(H - alto).toFixed(1)}" width="${Math.max(0.8, bw - 1.4).toFixed(1)}" height="${alto.toFixed(1)}" rx="1.2" fill="${color(v)}" opacity=".85"/>`;
    }
    const kc = h.counts[comun - h.min] || 0;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Distribución de las simulaciones">
      ${barras}
      <line x1="${xs(lineaMercado)}" x2="${xs(lineaMercado)}" y1="0" y2="${H}" stroke="var(--tinta)" stroke-width="1.2" stroke-dasharray="3 3" opacity=".5"/>
      <line x1="${xs(sel)}" x2="${xs(sel)}" y1="0" y2="${H}" stroke="var(--lavanda)" stroke-width="1.6"/>
      <circle cx="${xs(comun)}" cy="${H - (kc / max) * (H - 14) - 6}" r="3.5" fill="var(--tinta)"/>
    </svg>`;
  }

  // ---------------------------------------------------------------- reproductor de la simulación
  // Todo se calcula a partir del segundo de juego T: al jugar se dibuja en cada cuadro (requestAnimationFrame) y al
  // mover la barra se dibuja ese instante. Así el balón y los jugadores se mueven sin saltos.
  const RESUELVE = 0.9; // fracción de la posesión en que cae el tiro (ahí cambia el marcador)
  class Reproductor {
    constructor(g, c) {
      this.g = g; this.c = c; this.k = 0; this.vel = 1; this.T = 0; this.jugando = false; this.ultimo = null; this.iRes = null;
      this.porSeg = 5; // segundos de juego por segundo real a 1x
      document.getElementById("play").addEventListener("click", () => (this.jugando ? this.pausa() : this.play()));
      document.getElementById("play2").addEventListener("click", () => (this.jugando ? this.pausa() : this.play()));
      document.querySelectorAll("[data-vel]").forEach((b) => b.addEventListener("click", () => {
        this.vel = +b.dataset.vel;
        document.querySelectorAll("[data-vel]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      }));
      this.barra = document.getElementById("barra-tiempo");
      this.barra.addEventListener("input", () => { this.pausa(); this.ir(+this.barra.value); });
      this.tick = this.tick.bind(this);
      this.pestana = "jugadores"; this.ladoBox = "local"; this.modoBox = "sim"; this.cat = "pts";
    }
    fin(i) { const ps = this.sim.posesiones; return i + 1 < ps.length ? ps[i + 1].s : ps[i].s + 14; }
    cargar(k) {
      this.k = k;
      this.sim = this.g.simulaciones[k];
      const ps = this.sim.posesiones;
      this.dur = ps.length ? this.fin(ps.length - 1) + 1 : SEG_REG;
      this.barra.max = this.dur;
      this.barra.step = "any";
      const comun = this.sim.tipo === "comun";
      document.getElementById("titulo-cuartos").textContent = comun ? "Por cuarto" : `Por cuarto · simulación #${(this.sim.indice + 1).toLocaleString("es-MX")}`;
      document.getElementById("titulo-cancha").textContent = comun ? "El partido más común" : `Simulación #${(this.sim.indice + 1).toLocaleString("es-MX")} de 10,000`;
      pintarCuartos(this.g, this.sim);
      pintarFlujo(this.g, this.sim, this.c, this.dur);
      this.cancha = new Cancha(document.getElementById("cancha"), this.g, this.c, this);
      pintarBox(this);
      this.iRes = null;
      this.ir(0);
    }
    play() {
      if (this.T >= this.dur) this.ir(0);
      this.jugando = true; this.ultimo = null;
      ["play", "play2"].forEach((id) => { const b = document.getElementById(id); b.innerHTML = ICONO.pausa; b.setAttribute("aria-label", "Pausa"); });
      requestAnimationFrame(this.tick);
    }
    pausa() {
      this.jugando = false;
      ["play", "play2"].forEach((id) => { const b = document.getElementById(id); b.innerHTML = ICONO.play; b.setAttribute("aria-label", "Reproducir"); });
    }
    tick(ts) {
      if (!this.jugando || ESTADO.rep !== this || !document.body.contains(this.barra)) return;
      if (this.ultimo != null) {
        const dt = Math.min(0.1, (ts - this.ultimo) / 1000); // si la pestaña estuvo oculta, no brinca
        this.ir(Math.min(this.dur, this.T + dt * this.porSeg * this.vel));
      }
      this.ultimo = ts;
      if (this.T >= this.dur) { this.pausa(); return; }
      requestAnimationFrame(this.tick);
    }
    ir(T) {
      this.T = T;
      const ps = this.sim.posesiones;
      let c = -1;
      while (c + 1 < ps.length && ps[c + 1].s <= T) c++;
      let r = c - 1;
      if (c >= 0 && T >= ps[c].s + RESUELVE * (this.fin(c) - ps[c].s)) r = c;
      const m = r >= 0 ? ps[r].m : [0, 0];
      const reloj = relojTexto(T, this.dur);
      if (r !== this.iRes) {
        this.iRes = r;
        document.getElementById("vivo-l").textContent = m[0];
        document.getElementById("vivo-v").textContent = m[1];
        pintarJugadas(this.g, ps, r);
        pintarMiniBox(this.g, ps, r);
        this.cancha.resultado(r >= 0 ? ps[r] : null, r);
      }
      if (reloj !== this.relojTxt) {
        this.relojTxt = reloj;
        document.getElementById("reloj").textContent = `SIM · ${reloj}`;
        document.getElementById("reloj2").textContent = reloj;
        this.cancha.reloj(reloj);
      }
      if (document.activeElement !== this.barra) this.barra.value = T;
      const marca = document.getElementById("marca-flujo");
      if (marca) marca.setAttribute("x", ((T / this.dur) * 600 - 1).toFixed(1));
      this.cancha.dibujar(T, c);
    }
  }

  function relojTexto(T, dur) {
    if (T >= dur - 10 && dur) return "Final";
    if (T < SEG_REG) {
      const q = Math.min(4, Math.floor(T / 720) + 1), resto = 720 - (T - (q - 1) * 720);
      return `${q}C ${Math.floor(resto / 60)}:${String(Math.floor(resto % 60)).padStart(2, "0")}`;
    }
    const o = Math.floor((T - SEG_REG) / 300) + 1, resto = 300 - ((T - SEG_REG) % 300);
    return `P${o} ${Math.floor(resto / 60)}:${String(Math.floor(resto % 60)).padStart(2, "0")}`;
  }
  const periodo = (s) => (s < SEG_REG ? Math.floor(s / 720) : 4 + Math.floor((s - SEG_REG) / 300));

  function pintarCuartos(g, sim) {
    const per = {}; let prev = [0, 0];
    sim.posesiones.forEach((p) => {
      const k = periodo(p.s); per[k] = per[k] || [0, 0];
      per[k][0] += p.m[0] - prev[0]; per[k][1] += p.m[1] - prev[1]; prev = p.m;
    });
    const ks = Object.keys(per).map(Number).sort((a, b) => a - b);
    const nom = (k) => (k < 4 ? `${k + 1}` : `P${k - 3}`);
    document.getElementById("cuartos").innerHTML = `<table class="tabla-cuartos"><thead><tr><th>Equipo</th>${ks.map((k) => `<th>${nom(k)}</th>`).join("")}<th>T</th></tr></thead><tbody>
      <tr><td>${esc(g.visita.abrev)}</td>${ks.map((k) => `<td>${per[k][1]}</td>`).join("")}<td>${sim.final[1]}</td></tr>
      <tr><td>${esc(g.local.abrev)}</td>${ks.map((k) => `<td>${per[k][0]}</td>`).join("")}<td>${sim.final[0]}</td></tr></tbody></table>`;
  }

  function pintarFlujo(g, sim, c, dur) {
    const W = 600, H = 120, mid = H / 2;
    const ms = [[0, 0]].concat(sim.posesiones.map((p) => [p.s, p.m[0] - p.m[1]]));
    const maxAbs = Math.max(8, ...ms.map((x) => Math.abs(x[1])));
    const X = (s) => (s / dur) * W, Y = (m) => mid - (m / maxAbs) * (mid - 6);
    let d = `M0 ${mid}`;
    ms.forEach(([s, m]) => { d += ` L${X(s).toFixed(1)} ${Y(m).toFixed(1)}`; });
    d += ` L${W} ${Y(ms[ms.length - 1][1]).toFixed(1)}`;
    const area = `${d} L${W} ${mid} Z`;
    const cuartos = [720, 1440, 2160, 2880].filter((s) => s < dur).map((s) => `<line x1="${X(s)}" x2="${X(s)}" y1="0" y2="${H}" stroke="var(--borde-2)" stroke-width="1.5"/>`).join("");
    document.getElementById("flujo").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Quién va arriba durante el partido simulado">
        <defs><clipPath id="arriba"><rect x="0" y="0" width="${W}" height="${mid}"/></clipPath><clipPath id="abajo"><rect x="0" y="${mid}" width="${W}" height="${mid}"/></clipPath></defs>
        ${cuartos}
        <path d="${area}" fill="${c.fuerteL}" clip-path="url(#arriba)" opacity=".5"/>
        <path d="${area}" fill="${c.fuerteV}" clip-path="url(#abajo)" opacity=".5"/>
        <line x1="0" x2="${W}" y1="${mid}" y2="${mid}" stroke="var(--suave)" stroke-width="1" opacity=".5"/>
        <path d="${d}" fill="none" stroke="var(--tinta)" stroke-width="1.2" opacity=".55"/>
        <rect id="marca-flujo" x="0" y="0" width="2" height="${H}" fill="var(--lavanda)"/>
        <text x="6" y="14" font-size="11" font-weight="800" fill="var(--suave)">${esc(g.local.abrev)} arriba</text>
        <text x="6" y="${H - 5}" font-size="11" font-weight="800" fill="var(--suave)">${esc(g.visita.abrev)} arriba</text>
      </svg>
      <div class="ejes"><span>1C</span><span>2C</span><span>3C</span><span>4C</span>${dur > SEG_REG ? "<span>P</span>" : ""}</div>`;
  }

  // texto de cada jugada
  function nombre(g, lado, i) {
    const js = g.jugadores[lado === "L" ? "local" : "visita"];
    return i >= 0 && js[i] ? js[i].corto : (lado === "L" ? g.local.nombre : g.visita.nombre);
  }
  function textos(g, p) {
    const of = p.eq, de = of === "L" ? "V" : "L";
    return p.ev.map((e) => {
      switch (e[0]) {
        case "anota": return `${nombre(g, of, e[1])} anota de ${e[2] === 3 ? "tres" : "dos"}${e[3] >= 0 ? ` (asist. ${nombre(g, of, e[3])})` : ""}`;
        case "falla": return `${nombre(g, of, e[1])} falla de ${e[2] === 3 ? "tres" : "dos"}${e[3] >= 0 ? `, tapón de ${nombre(g, de, e[3])}` : ""}`;
        case "reb_of": return `rebote ofensivo de ${nombre(g, of, e[1])}`;
        case "reb_def": return `rebote de ${nombre(g, de, e[1])}`;
        case "reb_equipo": return "rebote de equipo";
        case "libres": return `${nombre(g, of, e[1])} mete ${e[3]} de ${e[2]} libres${e[4] >= 0 ? ` (falta de ${nombre(g, de, e[4])})` : ""}`;
        case "perdida": return `pérdida de ${nombre(g, of, e[1])}${e[2] >= 0 ? `, robo de ${nombre(g, de, e[2])}` : ""}`;
        case "falta": return `falta de ${nombre(g, de, e[1])}`;
        default: return "";
      }
    }).filter(Boolean);
  }
  function pintarJugadas(g, ps, i) {
    const el = document.getElementById("jugadas");
    const out = [];
    for (let k = i; k >= 0 && out.length < 5; k--) {
      const p = ps[k], prev = k > 0 ? ps[k - 1].m : [0, 0];
      const pts = p.m[0] - prev[0] + p.m[1] - prev[1];
      const t = textos(g, p).join(" · ");
      const col = p.eq === "L" ? "var(--cl)" : "var(--cv)";
      out.push(`<li><span class="t">${relojTexto(p.s, 1e9)}</span><span><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${col};margin-right:6px"></span>${esc(t.charAt(0).toUpperCase() + t.slice(1))}</span><span class="p">${pts ? `+${pts}` : ""}</span></li>`);
    }
    el.innerHTML = out.join("") || `<li><span class="t">1C 12:00</span><span>Salto inicial</span><span></span></li>`;
  }

  // box score acumulado hasta la posesión i
  function acumular(g, ps, i) {
    const vacio = () => ({ pts: 0, reb: 0, ast: 0, fgm: 0, fga: 0, fg3m: 0, fg3a: 0, ftm: 0, fta: 0, oreb: 0, dreb: 0, stl: 0, blk: 0, tov: 0, pf: 0 });
    const b = { L: g.jugadores.local.map(vacio), V: g.jugadores.visita.map(vacio) };
    const sumar = (lado, j, k, v = 1) => { if (j >= 0 && b[lado][j]) b[lado][j][k] += v; };
    for (let k = 0; k <= i; k++) {
      const p = ps[k], of = p.eq, de = of === "L" ? "V" : "L";
      p.ev.forEach((e) => {
        if (e[0] === "anota") { sumar(of, e[1], "fgm"); sumar(of, e[1], "fga"); sumar(of, e[1], "pts", e[2]); if (e[2] === 3) { sumar(of, e[1], "fg3m"); sumar(of, e[1], "fg3a"); } sumar(of, e[3], "ast"); }
        else if (e[0] === "falla") { sumar(of, e[1], "fga"); if (e[2] === 3) sumar(of, e[1], "fg3a"); sumar(de, e[3], "blk"); }
        else if (e[0] === "reb_of") { sumar(of, e[1], "oreb"); sumar(of, e[1], "reb"); }
        else if (e[0] === "reb_def") { sumar(de, e[1], "dreb"); sumar(de, e[1], "reb"); }
        else if (e[0] === "libres") { sumar(of, e[1], "fta", e[2]); sumar(of, e[1], "ftm", e[3]); sumar(of, e[1], "pts", e[3]); sumar(de, e[4], "pf"); }
        else if (e[0] === "perdida") { sumar(of, e[1], "tov"); sumar(de, e[2], "stl"); }
        else if (e[0] === "falta") { sumar(de, e[1], "pf"); }
      });
    }
    return b;
  }
  function pintarMiniBox(g, ps, i) {
    const b = acumular(g, ps, i);
    const m = i >= 0 ? ps[i].m : [0, 0];
    const tabla = (lado, eq, js, pts) => {
      const idx = js.map((j, k) => k).sort((a, z) => js[z].min - js[a].min).slice(0, 5);
      return `<table><thead><tr><th>${esc(eq.abrev)}</th><th>PTS</th><th>REB</th><th>AST</th></tr></thead><tbody>
        ${idx.map((k) => `<tr><td>${esc(js[k].corto)}</td><td class="${b[lado][k].pts ? "vivo" : ""}">${b[lado][k].pts}</td><td>${b[lado][k].reb}</td><td>${b[lado][k].ast}</td></tr>`).join("")}
        <tr><td>Equipo</td><td>${pts}</td><td></td><td></td></tr></tbody></table>`;
    };
    document.getElementById("mini-box").innerHTML = tabla("V", g.visita, g.jugadores.visita, m[1]) + tabla("L", g.local, g.jugadores.local, m[0]);
  }

  // ---------------------------------------------------------------- cancha (vista desde arriba, dibujo y movimiento propios)
  const W_C = 940, H_C = 500;
  const suave = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const mezcla = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  const azar = (a, b) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); };

  class Cancha {
    constructor(el, g, c, rep) {
      this.g = g; this.c = c; this.el = el; this.rep = rep; this.planes = new Map();
      const lineas = "rgba(243,238,251,.28)";
      const lado = (izq) => {
        const aro = izq ? 52.5 : 887.5, s = izq ? 1 : -1;
        return `<path d="M${izq ? 0 : W_C} 30 H${aro + s * 87.5} A237.5 237.5 0 0 ${izq ? 1 : 0} ${aro + s * 87.5} 470 H${izq ? 0 : W_C}" fill="none" stroke="${lineas}" stroke-width="3"/>
          <circle cx="${izq ? 190 : W_C - 190}" cy="250" r="60" fill="none" stroke="${lineas}" stroke-width="3"/>
          <rect x="${izq ? 0 : W_C - 190}" y="170" width="190" height="160" fill="none" stroke="${lineas}" stroke-width="3"/>
          <line x1="${izq ? 40 : W_C - 40}" x2="${izq ? 40 : W_C - 40}" y1="220" y2="280" stroke="rgba(243,238,251,.6)" stroke-width="5"/>
          <circle cx="${aro}" cy="250" r="9" fill="none" stroke="#ffb38a" stroke-width="4"/>`;
      };
      const jugs = (ld, col) => [0, 1, 2, 3, 4].map((k) => `<g id="j-${ld}-${k}"><ellipse cx="3" cy="8" rx="22" ry="16" fill="rgba(0,0,0,.3)"/><circle r="22" fill="${col}" stroke="rgba(21,18,29,.9)" stroke-width="3.5"/><text text-anchor="middle" dy="6" font-size="16" font-weight="900" fill="#2d2547"></text></g>`).join("");
      el.innerHTML = `<svg viewBox="0 0 ${W_C} ${H_C}" role="img" aria-label="Cancha con la simulación en movimiento">
        <defs><radialGradient id="piso" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#2e2840"/><stop offset="1" stop-color="#1c1828"/></radialGradient></defs>
        <rect width="${W_C}" height="${H_C}" fill="url(#piso)"/>
        <rect x="0" y="170" width="190" height="160" fill="${c.cv}" opacity=".16"/><rect x="${W_C - 190}" y="170" width="190" height="160" fill="${c.cl}" opacity=".16"/>
        <rect x="4" y="4" width="${W_C - 8}" height="${H_C - 8}" fill="none" stroke="${lineas}" stroke-width="4" rx="6"/>
        <line x1="${W_C / 2}" x2="${W_C / 2}" y1="4" y2="${H_C - 4}" stroke="${lineas}" stroke-width="3"/>
        <circle cx="${W_C / 2}" cy="250" r="60" fill="none" stroke="${lineas}" stroke-width="3"/>
        ${lado(true)}${lado(false)}
        <text x="24" y="${H_C - 16}" font-size="17" font-weight="900" fill="${c.cv}" opacity=".85">◀ ${esc(g.visita.abrev)} ataca</text>
        <text x="${W_C - 24}" y="${H_C - 16}" text-anchor="end" font-size="17" font-weight="900" fill="${c.cl}" opacity=".85">${esc(g.local.abrev)} ataca ▶</text>
        <g id="marcas"></g>
        <circle id="aro-luz" r="26" fill="none" stroke="var(--oro)" stroke-width="5" opacity="0"/>
        <circle id="anillo" r="30" fill="none" stroke="var(--oro)" stroke-width="2.5" opacity=".9"/>
        ${jugs("L", c.fuerteL)}${jugs("V", c.fuerteV)}
        <ellipse id="sombra" rx="12" ry="7" fill="rgba(0,0,0,.35)"/>
        <g id="balon"><circle r="12" fill="#ffb38a" stroke="#2d2547" stroke-width="2.8"/><path d="M-12 0H12M0-12V12" stroke="#2d2547" stroke-width="1.8"/></g>
        <text id="puntos" text-anchor="middle" font-size="34" font-weight="600" fill="var(--oro)" opacity="0"></text>
      </svg>
      <div class="marcador-cancha"><span class="mv">${esc(g.visita.abrev)} <b id="cv-v">0</b></span><span class="ml">${esc(g.local.abrev)} <b id="cv-l">0</b></span><span id="cv-r">1C 12:00</span></div>
      <div class="letrero" id="letrero"><small>Salto inicial</small>Empieza el partido</div>`;
      const top = (js) => js.map((j, k) => k).sort((a, z) => js[z].min - js[a].min).slice(0, 5);
      this.top = { L: top(g.jugadores.local), V: top(g.jugadores.visita) };
      this.nodos = {};
      ["L", "V"].forEach((ld) => this.top[ld].forEach((idx, k) => {
        const js = g.jugadores[ld === "L" ? "local" : "visita"];
        const n = el.querySelector(`#j-${ld}-${k}`);
        n.querySelector("text").textContent = (js[idx].corto.split(" ").pop() || "").slice(0, 3);
        this.nodos[`${ld}${k}`] = n;
      }));
      ["balon", "sombra", "anillo", "puntos", "aro-luz"].forEach((id) => (this[id.replace("-", "_")] = el.querySelector(`#${id}`)));
    }

    // ---- geometría
    aro(lado) { return lado === "L" ? [887.5, 250] : [52.5, 250]; }
    dir(lado) { return lado === "L" ? -1 : 1; } // del aro hacia el centro
    spot(lado, tipo, i, k) {
      const [ax, ay] = this.aro(lado), s = this.dir(lado);
      if (tipo === "libre") return [ax + s * 137, 250];
      const ang = (azar(i, k) - 0.5) * Math.PI * (tipo === 3 ? 0.9 : 0.8);
      const r = tipo === 3 ? 252 + azar(k, i) * 20 : 35 + azar(k + 3, i) * 150;
      return [ax + s * r * Math.cos(ang), Math.max(28, Math.min(472, ay + r * Math.sin(ang)))];
    }
    // formación en el instante T de la posesión i (-1 = salto inicial)
    formacion(i, T) {
      const out = { L: [], V: [] };
      if (i < 0) {
        const base = [[60, 0], [150, -110], [150, 110], [230, -50], [230, 60]];
        base.forEach(([dx, dy]) => { out.L.push([470 - dx, 250 + dy]); out.V.push([470 + dx, 250 - dy]); });
        return out;
      }
      const p = this.rep.sim.posesiones[i], of = p.eq, de = of === "L" ? "V" : "L";
      const [hx] = this.aro(of), s = this.dir(of);
      const base = [[255, 0], [210, -165], [210, 165], [48, -205], [98, 118]];
      base.forEach(([r, y], k) => {
        const w1 = T * 0.55 + k * 1.9 + i * 0.7, w2 = T * 0.47 + k * 2.3 + i * 0.3;
        const o = [hx + s * (r + 16 * Math.sin(w1)), 250 + y + 18 * Math.cos(w2)];
        out[of].push(o);
        out[de].push([o[0] + (hx - o[0]) * 0.2 + 6 * Math.sin(w2), o[1] + (250 - o[1]) * 0.16]);
      });
      return out;
    }
    // qué pasa en la posesión i: quién lleva el balón, tiros, rebotes y pérdida
    plan(i) {
      if (this.planes.has(i)) return this.planes.get(i);
      const p = this.rep.sim.posesiones[i], of = p.eq, de = of === "L" ? "V" : "L";
      const idx = (ld, j) => this.top[ld].indexOf(j);
      const pases = [0, 1 + Math.floor(azar(i, 1) * 4), 1 + Math.floor(azar(i, 2) * 4)];
      const tiros = [];
      let perdida = null;
      p.ev.forEach((e, n) => {
        if (e[0] === "anota" || e[0] === "falla") {
          const sig = p.ev[n + 1] || [];
          tiros.push({ tipo: e[2], k: idx(of, e[1]), hecho: e[0] === "anota", spot: this.spot(of, e[2], i, n),
            rebote: e[0] === "falla" ? (sig[0] === "reb_of" ? { lado: of, k: idx(of, sig[1]) } : sig[0] === "reb_def" ? { lado: de, k: idx(de, sig[1]) } : { lado: de, k: -1 }) : null });
        } else if (e[0] === "libres") {
          for (let t = 0; t < e[2]; t++) tiros.push({ tipo: "libre", k: idx(of, e[1]), hecho: t < e[3], spot: this.spot(of, "libre", i, n), libre: true, ultimo: t === e[2] - 1 });
        } else if (e[0] === "perdida") perdida = { k: idx(de, e[2]) };
      });
      const pl = { of, de, pases, tiros, perdida, pts: p.m[0] + p.m[1] - (i > 0 ? this.rep.sim.posesiones[i - 1].m[0] + this.rep.sim.posesiones[i - 1].m[1] : 0) };
      this.planes.set(i, pl);
      return pl;
    }
    // tramos de la posesión i (fracciones de 0 a 1)
    tramos(i) {
      const pl = this.plan(i);
      const uS = pl.tiros.length || pl.perdida ? 0.62 : 0.86;
      return { uS, seg: pl.tiros.length ? (RESUELVE - uS) / pl.tiros.length : 0 };
    }
    // movimientos propios de la jugada: el tirador va a su lugar (y ahí se queda) y quien rebotea va al aro
    ajustes(i, u, pos) {
      const pl = this.plan(i), { uS, seg } = this.tramos(i), aro = this.aro(pl.of);
      pl.tiros.forEach((t, j) => {
        const k = t.k >= 0 ? t.k : pl.pases[pl.pases.length - 1];
        const ini = uS + j * seg - 0.5 * seg - (j === 0 ? 0.08 : 0);
        const f = suave((u - ini) / (0.8 * seg + (j === 0 ? 0.08 : 0)));
        if (f > 0) pos[pl.of][k] = mezcla(pos[pl.of][k], t.spot, f);
      });
      const ult = pl.tiros[pl.tiros.length - 1];
      if (ult && ult.rebote && ult.rebote.k >= 0) {
        const r = ult.rebote, f = suave((u - (RESUELVE - seg * 0.5)) / (seg * 0.5 + 0.02));
        if (f > 0) pos[r.lado][r.k] = mezcla(pos[r.lado][r.k], [aro[0] + this.dir(pl.of) * 55, 250 + (r.k - 2) * 28], f);
      }
      if (pl.perdida && pl.perdida.k >= 0) { // quien roba va hacia el balón
        const f = suave((u - uS) / (0.94 - uS)) * 0.5;
        const a = pos[pl.of][pl.pases[pl.pases.length - 1]];
        if (f > 0) pos[pl.de][pl.perdida.k] = mezcla(pos[pl.de][pl.perdida.k], a, f);
      }
      return pos;
    }
    // dónde quedan todos al terminar la posesión i (punto de partida de la siguiente)
    finales(i) {
      if (i < 0) return this.formacion(-1, 0);
      const clave = `f${i}`;
      if (this.planes.has(clave)) return this.planes.get(clave);
      const f = this.formacion(i, this.rep.fin(i));
      const pos = { L: f.L.map((q) => q.slice()), V: f.V.map((q) => q.slice()) };
      this.ajustes(i, 1, pos);
      this.planes.set(clave, pos);
      return pos;
    }
    // posiciones de jugadores y balón en el instante T (posesión en juego c)
    estado(T, c) {
      const rep = this.rep;
      if (c < 0) return { pos: this.formacion(-1, T), balon: [470, 250], alto: 0, dueno: null };
      const p = rep.sim.posesiones[c], t0 = p.s, t1 = rep.fin(c), u = Math.max(0, Math.min(1, (T - t0) / (t1 - t0)));
      const pl = this.plan(c), of = pl.of, de = pl.de, aro = this.aro(of);
      const antes = this.finales(c - 1), ahora = this.formacion(c, T), fT = suave(u / 0.4);
      const pos = { L: [], V: [] };
      ["L", "V"].forEach((ld) => { for (let k = 0; k < 5; k++) pos[ld].push(mezcla(antes[ld][k], ahora[ld][k], fT)); });
      this.ajustes(c, u, pos);
      const llevar = (k) => { const q = pos[of][Math.max(0, k)]; return [q[0] - this.dir(of) * 13, q[1] + 7]; };
      const { uS, seg } = this.tramos(c);
      const ultimoPase = pl.pases[pl.pases.length - 1];
      let balon, alto = 0, dueno = null;
      if (u < 0.2) balon = mezcla(this.balonFinal(c - 1), llevar(0), suave(u / 0.2));
      else if (u < 0.4) { balon = llevar(0); dueno = { lado: of, k: 0 }; }
      else if (u < uS) { // pases
        const n = pl.pases.length, s2 = (uS - 0.4) / n, m = Math.min(n - 1, Math.floor((u - 0.4) / s2));
        const v = (u - 0.4 - m * s2) / s2, a = pl.pases[m], b = pl.pases[Math.min(n - 1, m + 1)];
        if (v > 0.5 && m < n - 1 && a !== b) { const f = (v - 0.5) / 0.5; balon = mezcla(llevar(a), llevar(b), suave(f)); alto = Math.sin(Math.PI * f) * 10; }
        else { balon = llevar(a); dueno = { lado: of, k: a }; }
      } else if (pl.perdida) {
        const v = suave((u - uS) / (0.94 - uS));
        const dest = pl.perdida.k >= 0 ? [pos[de][pl.perdida.k][0] + this.dir(de) * 13, pos[de][pl.perdida.k][1] + 7] : [470 + 40 * this.dir(of), 478];
        balon = mezcla(llevar(ultimoPase), dest, v);
        if (v >= 1 && pl.perdida.k >= 0) dueno = { lado: de, k: pl.perdida.k };
      } else if (pl.tiros.length && u < RESUELVE) {
        const n = pl.tiros.length, j = Math.min(n - 1, Math.floor((u - uS) / seg)), v = Math.min(1, (u - uS - j * seg) / seg);
        const t = pl.tiros[j], k = t.k >= 0 ? t.k : ultimoPase;
        const mano = [pos[of][k][0], pos[of][k][1] - 4];
        if (v < 0.35) {
          const desde = j === 0 ? llevar(ultimoPase) : aro;
          const f = suave(v / 0.35);
          balon = mezcla(desde, mano, f); alto = j === 0 ? Math.sin(Math.PI * f) * 8 : Math.sin(Math.PI * f) * 24;
          if (f > 0.95) dueno = { lado: of, k };
        } else { const f = (v - 0.35) / 0.65; balon = mezcla(mano, aro, suave(f)); alto = Math.sin(Math.PI * f) * (t.libre ? 45 : 70); }
      } else if (pl.tiros.length) { // desenlace del último tiro
        const v = suave((u - RESUELVE) / (1 - RESUELVE)), ult = pl.tiros[pl.tiros.length - 1];
        const dest = this.balonFinal(c);
        balon = mezcla(aro, dest, v);
        alto = ult.hecho ? 0 : Math.sin(Math.PI * v) * 22;
        if (!ult.hecho && ult.rebote && ult.rebote.k >= 0 && v > 0.9) dueno = ult.rebote;
      } else { balon = llevar(ultimoPase); dueno = { lado: of, k: ultimoPase }; }
      return { pos, balon, alto, dueno };
    }
    balonFinal(i) { // dónde queda el balón al terminar la posesión i
      if (i < 0) return [470, 250];
      const pl = this.plan(i), aro = this.aro(pl.of), fin = this.finales(i);
      const ult = pl.tiros[pl.tiros.length - 1];
      if (pl.perdida) return pl.perdida.k >= 0 ? [fin[pl.de][pl.perdida.k][0] + this.dir(pl.de) * 13, fin[pl.de][pl.perdida.k][1] + 7] : [470 + 40 * this.dir(pl.of), 478];
      if (!ult) { const q = fin[pl.of][pl.pases[pl.pases.length - 1]]; return [q[0] - this.dir(pl.of) * 13, q[1] + 7]; }
      if (ult.hecho) return [aro[0] + this.dir(pl.of) * 18, 262];
      if (ult.rebote && ult.rebote.k >= 0) { const q = fin[ult.rebote.lado][ult.rebote.k]; return [q[0], q[1] + 7]; }
      return [aro[0] + this.dir(pl.of) * 60, 250];
    }
    dibujar(T, c) {
      const e = this.estado(T, c);
      ["L", "V"].forEach((ld) => e.pos[ld].forEach((q, k) => this.nodos[`${ld}${k}`].setAttribute("transform", `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})`)));
      const radio = 1 + e.alto / 120;
      this.balon.setAttribute("transform", `translate(${e.balon[0].toFixed(1)} ${(e.balon[1] - e.alto).toFixed(1)}) scale(${radio.toFixed(3)})`);
      this.sombra.setAttribute("transform", `translate(${e.balon[0].toFixed(1)} ${(e.balon[1] + 8).toFixed(1)}) scale(${(1 - e.alto / 200).toFixed(3)})`);
      if (e.dueno && e.dueno.k >= 0) {
        const q = e.pos[e.dueno.lado][e.dueno.k];
        this.anillo.setAttribute("opacity", ".9");
        this.anillo.setAttribute("cx", q[0].toFixed(1)); this.anillo.setAttribute("cy", q[1].toFixed(1));
      } else this.anillo.setAttribute("opacity", "0");
      // "+2" / "+3" y destello del aro cuando cae la canasta
      let txt = "", op = 0, donde = null, quien = "L";
      for (const i of [c, c - 1]) {
        if (i < 0) continue;
        const p = this.rep.sim.posesiones[i], aterriza = p.s + RESUELVE * (this.rep.fin(i) - p.s), pl = this.plan(i);
        const dt = T - aterriza;
        if (pl.pts > 0 && dt >= 0 && dt < 3) { txt = `+${pl.pts}`; op = 1 - dt / 3; donde = this.aro(pl.of); quien = pl.of; break; }
      }
      if (donde) {
        this.puntos.textContent = txt;
        this.puntos.setAttribute("x", donde[0] + this.dir(quien) * 70);
        this.puntos.setAttribute("y", (205 - (1 - op) * 30).toFixed(1));
        this.aro_luz.setAttribute("cx", donde[0]); this.aro_luz.setAttribute("cy", 250);
      }
      this.puntos.setAttribute("opacity", op.toFixed(2));
      this.aro_luz.setAttribute("opacity", (op * 0.8).toFixed(2));
    }
    reloj(t) { this.el.querySelector("#cv-r").textContent = t; }
    resultado(p, i) { // al caer cada jugada: letrero, marcador de la cancha y marca del tiro
      const g = this.g;
      this.el.querySelector("#cv-l").textContent = p ? p.m[0] : 0;
      this.el.querySelector("#cv-v").textContent = p ? p.m[1] : 0;
      const let_ = this.el.querySelector("#letrero");
      if (!p) { let_.innerHTML = "<small>Salto inicial</small>Empieza el partido"; return; }
      const of = p.eq, pl = this.plan(i);
      const marcas = this.el.querySelector("#marcas");
      marcas.innerHTML = "";
      // marcas de los últimos tiros (hasta 14)
      const ps = this.rep.sim.posesiones;
      const lista = [];
      for (let k = i; k >= 0 && lista.length < 14; k--) this.plan(k).tiros.filter((t) => !t.libre).forEach((t) => lista.push([t, this.plan(k).of]));
      lista.reverse().forEach(([t, ld], n) => {
        const col = ld === "L" ? this.c.fuerteL : this.c.fuerteV, o = (0.2 + 0.6 * (n + 1) / lista.length).toFixed(2);
        marcas.insertAdjacentHTML("beforeend", t.hecho
          ? `<circle cx="${t.spot[0].toFixed(0)}" cy="${t.spot[1].toFixed(0)}" r="8" fill="${col}" opacity="${o}"/>`
          : `<g transform="translate(${t.spot[0].toFixed(0)} ${t.spot[1].toFixed(0)})" stroke="${col}" stroke-width="3" opacity="${o}"><line x1="-6" y1="-6" x2="6" y2="6"/><line x1="-6" y1="6" x2="6" y2="-6"/></g>`);
      });
      void ps;
      const t = textos(g, p), principal = t[t.length - 1] || "";
      const ultimo = p.ev[p.ev.length - 1] || ["falta"];
      const tipoTxt = { anota: "Canasta", falla: "Tiro fallado", libres: "Tiros libres", perdida: "Pérdida", falta: "Falta", reb_def: "Rebote", reb_of: "Rebote ofensivo", reb_equipo: "Rebote" }[ultimo[0]] || "Jugada";
      let_.style.borderLeftColor = of === "L" ? this.c.fuerteL : this.c.fuerteV;
      let_.innerHTML = `<small>${esc(tipoTxt)} · ${esc(of === "L" ? g.local.abrev : g.visita.abrev)}${pl.pts ? ` · +${pl.pts}` : ""}</small>${esc(principal.charAt(0).toUpperCase() + principal.slice(1))}`;
    }
  }

  // ---------------------------------------------------------------- box score completo
  function pintarBox(rep) {
    const g = rep.g, el = document.getElementById("box"), c = rep.c;
    const sim = rep.sim;
    const ladoK = rep.ladoBox === "local" ? "L" : "V";
    const js = g.jugadores[rep.ladoBox];
    const fila = (j, k) => {
      if (rep.modoBox === "prom") return { ...j };
      const b = sim.box[rep.ladoBox][k];
      const fgm = b.fg2m + b.fg3m, fga = b.fg2a + b.fg3a;
      return { min: j.min, pts: 2 * b.fg2m + 3 * b.fg3m + b.ftm, fgm, fga, fg3m: b.fg3m, fg3a: b.fg3a, ftm: b.ftm, fta: b.fta,
        reb: b.oreb + b.dreb, oreb: b.oreb, dreb: b.dreb, ast: b.ast, tov: b.tov, stl: b.stl, blk: b.blk, pf: b.pf };
    };
    const filas = js.map((j, k) => ({ j, f: fila(j, k) }));
    const d = rep.modoBox === "prom" ? 1 : 0;
    const v = (x) => num(x, d);
    const tot = filas.reduce((a, { f }) => { Object.keys(f).forEach((k) => (a[k] = (a[k] || 0) + f[k])); return a; }, {});
    const eqSel = `<div class="equipo-sel">${["visita", "local"].map((ld) => `<button data-lado="${ld}" aria-pressed="${rep.ladoBox === ld}" style="--c:${ld === "local" ? c.cl : c.cv}">${esc(g[ld].nombre)}</button>`).join("")}</div>`;
    const pest = `<div class="pestanas" role="group">${[["jugadores", "Jugadores"], ["equipos", "Equipos"], ["reparto", "Reparto"]].map(([k, t]) => `<button data-pest="${k}" aria-pressed="${rep.pestana === k}">${t}</button>`).join("")}</div>`;
    let cuerpo = "";
    if (rep.pestana === "jugadores") {
      cuerpo = `${eqSel}<div class="orden" role="group" style="margin-bottom:6px">
          <button data-modo="sim" aria-pressed="${rep.modoBox === "sim"}">${sim.tipo === "comun" ? "Partido más común" : "Esta simulación"}</button>
          <button data-modo="prom" aria-pressed="${rep.modoBox === "prom"}">Promedio de las 10,000</button></div>
        <div class="box"><table><thead><tr><th>${esc(g[rep.ladoBox].abrev)}</th><th>MIN</th><th>PTS</th><th>TC</th><th>3P</th><th>TL</th><th>REB</th><th>AST</th><th>PÉR</th><th>ROB</th><th>TAP</th><th>REO</th><th>RED</th><th>FAL</th></tr></thead><tbody>
        ${filas.map(({ j, f }) => `<tr><td>${esc(j.corto)}${j.estatus ? `<span class="q" title="${esc(j.estatus)}">${j.estatus === "Questionable" ? "duda" : j.estatus === "Probable" ? "prob." : esc(j.estatus)}</span>` : ""}</td>
          <td>${num(f.min, 0)}</td><td><b>${v(f.pts)}</b></td><td>${v(f.fgm)}-${v(f.fga)}</td><td>${v(f.fg3m)}-${v(f.fg3a)}</td><td>${v(f.ftm)}-${v(f.fta)}</td>
          <td>${v(f.reb)}</td><td>${v(f.ast)}</td><td>${v(f.tov)}</td><td>${v(f.stl)}</td><td>${v(f.blk)}</td><td>${v(f.oreb)}</td><td>${v(f.dreb)}</td><td>${v(f.pf)}</td></tr>`).join("")}
        <tr class="total"><td>Equipo</td><td>240</td><td>${v(tot.pts)}</td><td>${v(tot.fgm)}-${v(tot.fga)}</td><td>${v(tot.fg3m)}-${v(tot.fg3a)}</td><td>${v(tot.ftm)}-${v(tot.fta)}</td><td>${v(tot.reb)}</td><td>${v(tot.ast)}</td><td>${v(tot.tov)}</td><td>${v(tot.stl)}</td><td>${v(tot.blk)}</td><td>${v(tot.oreb)}</td><td>${v(tot.dreb)}</td><td>${v(tot.pf)}</td></tr>
        </tbody></table></div><p class="nota">Desliza la tabla de lado para ver más. Los minutos son los proyectados. TC: tiros de campo, 3P: triples, TL: tiros libres.</p>`;
    } else if (rep.pestana === "equipos") {
      const t = { local: totalesSim(sim.box.local), visita: totalesSim(sim.box.visita) };
      const filasC = [["Tiros de campo", (x) => x.fgm, (x) => `${x.fgm}-${x.fga}`], ["% de campo", (x) => x.fga ? 100 * x.fgm / x.fga : 0, (x) => num(x.fga ? 100 * x.fgm / x.fga : 0, 1)],
        ["Triples", (x) => x.fg3m, (x) => `${x.fg3m}-${x.fg3a}`], ["% de triples", (x) => x.fg3a ? 100 * x.fg3m / x.fg3a : 0, (x) => num(x.fg3a ? 100 * x.fg3m / x.fg3a : 0, 1)],
        ["Tiros libres", (x) => x.ftm, (x) => `${x.ftm}-${x.fta}`], ["Rebotes", (x) => x.reb, (x) => x.reb], ["Rebotes ofensivos", (x) => x.oreb, (x) => x.oreb],
        ["Asistencias", (x) => x.ast, (x) => x.ast], ["Pérdidas", (x) => x.tov, (x) => x.tov], ["Robos", (x) => x.stl, (x) => x.stl], ["Tapones", (x) => x.blk, (x) => x.blk], ["Faltas", (x) => x.pf, (x) => x.pf]];
      cuerpo = `<div class="comp-fila"><div class="cifras"><span>${esc(g.visita.abrev)}</span><span>${sim.tipo === "comun" ? "Partido más común" : "Esta simulación"}</span><span>${esc(g.local.abrev)}</span></div></div>
        ${filasC.map(([tt, f, s]) => { const a = f(t.visita), b = f(t.local), sm = a + b || 1;
          return `<div class="comp-fila"><div class="cifras"><span>${s(t.visita)}</span><span>${tt}</span><span>${s(t.local)}</span></div>
          <div class="pista"><i style="flex:${a / sm};background:${c.fuerteV}"></i><i style="flex:${b / sm};background:${c.fuerteL}"></i></div></div>`; }).join("")}`;
    } else {
      const cats = [["pts", "Puntos"], ["reb", "Rebotes"], ["ast", "Asistencias"], ["fga", "Tiros"], ["fg3m", "Triples"], ["fta", "Libres"], ["stl", "Robos"], ["blk", "Tapones"], ["tov", "Pérdidas"]];
      const vals = filas.map(({ j, f }) => ({ n: j.corto, v: f[rep.cat] || 0 })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v);
      const sum = vals.reduce((a, b) => a + b.v, 0) || 1;
      const base = rep.ladoBox === "local" ? g.local.color : g.visita.color;
      const tonos = vals.map((x, k) => pastel(base, 0.25 + (0.6 * k) / Math.max(1, vals.length)));
      cuerpo = `${eqSel}<div class="cats">${cats.map(([k, t]) => `<button data-cat="${k}" aria-pressed="${rep.cat === k}">${t}</button>`).join("")}</div>
        <div class="reparto"><div class="dist-cab" style="margin:0"><span class="et">${esc(g[rep.ladoBox].abrev)}</span><span>${num(sum, 0)} · ${vals.length} jugadores</span></div>
        <div class="pila">${vals.map((x, k) => `<i style="flex:${x.v};background:${tonos[k]}"></i>`).join("")}</div>
        <ul>${vals.map((x, k) => `<li><span class="pt" style="background:${tonos[k]}"></span><span>${esc(x.n)}</span><span class="n">${num(x.v, 0)}</span><span class="pc">${pct(x.v / sum)}</span></li>`).join("")}</ul></div>`;
    }
    el.innerHTML = `<p class="titulo-sec">Box score</p>${pest}${cuerpo}`;
    el.querySelectorAll("[data-pest]").forEach((b) => b.addEventListener("click", () => { rep.pestana = b.dataset.pest; pintarBox(rep); }));
    el.querySelectorAll("[data-lado]").forEach((b) => b.addEventListener("click", () => { rep.ladoBox = b.dataset.lado; pintarBox(rep); }));
    el.querySelectorAll("[data-modo]").forEach((b) => b.addEventListener("click", () => { rep.modoBox = b.dataset.modo; pintarBox(rep); }));
    el.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => { rep.cat = b.dataset.cat; pintarBox(rep); }));
    void ladoK;
  }
  function totalesSim(box) {
    const t = { fgm: 0, fga: 0, fg3m: 0, fg3a: 0, ftm: 0, fta: 0, reb: 0, oreb: 0, ast: 0, tov: 0, stl: 0, blk: 0, pf: 0 };
    box.forEach((b) => {
      t.fgm += b.fg2m + b.fg3m; t.fga += b.fg2a + b.fg3a; t.fg3m += b.fg3m; t.fg3a += b.fg3a; t.ftm += b.ftm; t.fta += b.fta;
      t.reb += b.oreb + b.dreb; t.oreb += b.oreb; t.ast += b.ast; t.tov += b.tov; t.stl += b.stl; t.blk += b.blk; t.pf += b.pf;
    });
    return t;
  }

  // ---------------------------------------------------------------- rutas y actualización automática
  function ruta() {
    const h = location.hash.replace(/^#\/?/, "").split("/");
    ESTADO.rep = null;
    window.scrollTo(0, 0);
    const f = ["p", "d", "j"].includes(h[0]) ? h[1] : null;
    if (!f || !(window.SIMULADOR && window.SIMULADOR[f])) $app.innerHTML = esqueleto(h[0] === "p" ? "partido" : "dia");
    const listo = h[0] === "p" && h[1] && h[2] ? vistaPartido(h[1], h[2]) : h[0] === "j" ? vistaJugadores(h[1]) : vistaDia(h[0] === "d" ? h[1] : null);
    return Promise.resolve(listo).catch(() => estadoError("Ocurrió un error al mostrar la página."));
  }
  async function revisar() {
    try { await cargarScript("datos/fechas.js"); await cargarScript("datos/record.js"); await cargarScript("datos/jugadores.js").catch(() => {}); } catch (e) { /* sin cambios */ }
    const f = ESTADO.fecha;
    if (!f) return;
    const antes = window.SIMULADOR && window.SIMULADOR[f] && window.SIMULADOR[f].actualizado;
    const d = await cargarDia(f, true);
    if (!d || d.actualizado === antes) return;
    const h = location.hash.replace(/^#\/?/, "").split("/");
    if (h[0] === "p") return; // en un partido no se interrumpe la simulación; se ve al volver
    const y = window.scrollY;
    await (h[0] === "j" ? vistaJugadores(f) : vistaDia(f));
    window.scrollTo(0, y);
  }
  // datos siempre frescos (sin caché): lista de días y récord antes de pintar
  async function datosFrescos(dia) {
    await Promise.all([cargarScript("datos/fechas.js").catch(() => {}), cargarScript("datos/record.js").catch(() => {}), cargarScript("datos/jugadores.js").catch(() => {})]);
    if (dia) await cargarDia(dia, true);
  }
  async function actualizarTodo() {
    const btn = document.getElementById("refrescar");
    if (btn) btn.classList.add("girando");
    await datosFrescos(ESTADO.fecha);
    await ruta();
    if (btn) setTimeout(() => btn.classList.remove("girando"), 400);
  }
  document.getElementById("refrescar").addEventListener("click", actualizarTodo);
  // jalar hacia abajo para actualizar (en la app instalada el celular no lo hace solo)
  (() => {
    const ind = document.getElementById("jalar");
    let y0 = null, dy = 0;
    window.addEventListener("touchstart", (e) => { y0 = window.scrollY <= 0 ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
    window.addEventListener("touchmove", (e) => {
      if (y0 == null) return;
      dy = Math.max(0, e.touches[0].clientY - y0);
      ind.style.transform = `translateY(${Math.min(dy, 90) - 50}px)`;
      ind.classList.toggle("listo", dy > 80);
    }, { passive: true });
    window.addEventListener("touchend", () => {
      if (y0 != null && dy > 80) { ind.classList.add("cargando"); actualizarTodo().finally(() => ind.classList.remove("cargando", "listo")); }
      ind.style.transform = ""; y0 = null; dy = 0;
    });
  })();
  window.addEventListener("hashchange", ruta);
  datosFrescos().finally(ruta);
  setInterval(revisar, 45000);
})();
