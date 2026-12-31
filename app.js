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
  const NOMBRE_VERSION = { igual: "modelo base", mejorada: "modelo ajustado", precisa: "modelo preciso", adaptada: "modelo afinado" };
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

  // Escala de unidades (decisión de la usuaria, 28-dic-2026; la manda la nube en record.js y esta es la de respaldo,
  // igual a nube/escala.py): spreads 53-59 % → 1 U, 60-69 % → 2 U, 70 %+ → 3 U; totales 55-59 % → 2 U, 60-69 % → 3 U,
  // 70-74 % → 4 U, 75 %+ → 5 U. Pick = lo que llega a la escala.
  const ESCALA_BASE = { spread: [[70, 3], [60, 2], [53, 1]], total: [[75, 5], [70, 4], [60, 3], [55, 2]] };
  const escala = () => (window.SIMULADOR_RECORD && window.SIMULADOR_RECORD.escala) || ESCALA_BASE;
  const ALERTAS = {}; // evento → jugadores que ESPN ya marca fuera después de la última simulación
  const unidadesDe = (mercado, p) => {
    const r = Math.round(100 * p), f = (escala()[mercado === "Spread" ? "spread" : "total"] || []).find(([d]) => r >= d);
    return f ? f[1] : 0;
  };
  const maxU = () => Math.max(...Object.values(escala()).flatMap((l) => l.map(([, u]) => u)));
  const nivelDe = (mercado, p) => (unidadesDe(mercado, p) ? "pick" : "sin");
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
    out.push({ mercado: "Spread", lado: sp.lado, linea: sp.linea, nivel: nivelDe("Spread", sp.pct), texto: textoSpread(g, sp.lado, sp.linea), pct: sp.pct,
      tenemos: por ? `Tenemos ${fav} por ${por}` : "Tenemos un partido parejo" });
    if (n.tot) out.push({ mercado: "Total", lado: n.tot.lado, linea: n.tot.linea, nivel: nivelDe("Total", n.tot.pct), texto: `${n.tot.lado === "Over" ? "Altas" : "Bajas"} ${linea(n.tot.linea)}`,
      pct: n.tot.pct, tenemos: `Tenemos ${Math.round(n.total)}` });
    return out;
  }
  // resultado de un pick con el marcador final (provisional en la página; la calificación oficial la hace la nube)
  function resultadoPick(g, p) {
    if (g.estado !== "post" || !g.real) return null;
    const L = Number(g.real.local), V = Number(g.real.visita);
    if (!Number.isFinite(L) || !Number.isFinite(V)) return null;
    const x = p.mercado === "Spread" ? (p.lado === "L" ? 1 : -1) * (L - V + p.linea) : (p.lado === "Over" ? 1 : -1) * (L + V - p.linea);
    return x > 0 ? "gana" : x < 0 ? "pierde" : "empate";
  }
  const RES_TXT = { gana: "Ganó", pierde: "Perdió", empate: "Empate" };
  const uDe = (res, u) => (res === "gana" ? u * 0.9091 : res === "pierde" ? -u : 0); // a momio −110
  const uTxt = (x) => `${x > 0.04 ? "+" : x < -0.04 ? "−" : ""}${num(Math.abs(x), 1)} U`;
  function mercados(g, n) {
    const ps = picksDe(g, n);
    if (!ps.length) return `<p class="sin-linea">Todavía no hay línea de DraftKings.</p>`;
    const caja = (p) => {
      const res = p.nivel === "pick" ? resultadoPick(g, p) : null, u = unidadesDe(p.mercado, p.pct);
      return `<div class="pk pk-${p.nivel}${res ? ` pk-${res}` : ""}">
        <span class="pk-et">${p.mercado}${p.nivel === "pick" ? `<span class="pk-u">${u} U</span>` : ""}</span>
        <b>${esc(p.texto)}</b>
        <span class="pk-p">${res ? `<em class="res-${res}">${RES_TXT[res]} · ${uTxt(uDe(res, u))}</em>` : `<em>${NIVEL_TXT[p.nivel]}</em> · ${pct(p.pct)}${p.nivel === "sin" ? "" : " de sims"}`}</span>
        <span class="pk-t">${esc(p.tenemos)}</span>
      </div>`;
    };
    const ml = g.linea && g.linea.ml_local != null
      ? `<p class="ml-linea"><span>Ganador · DK</span><b>${esc(g.visita.abrev)} ${momioTxt(g.linea.ml_visita)}</b><b>${esc(g.local.abrev)} ${momioTxt(g.linea.ml_local)}</b></p>` : "";
    return `<div class="picks2">${ps.map(caja).join("")}</div>${ml}`;
  }
  function estadoChip(g) {
    if (g.estado === "post") return `<span class="chip">Terminado</span>`;
    if (g.estado === "in") return `<span class="chip chip-vivo"><i></i>En juego</span>`;
    return "";
  }

  // ---------------------------------------------------------------- cabecera del día: la fecha con sus flechas
  // (la sección de picks de jugadores se quitó el 28-dic-2026; se siguen midiendo en privado, fuera de la página)
  function cabeceraDia(fs, f, sub) {
    const i = fs.indexOf(f);
    const dif = Math.round((new Date(`${f}T12:00:00`) - new Date(`${hoyCDMX()}T12:00:00`)) / 864e5);
    const cuando = { 0: "Hoy", 1: "Mañana", [-1]: "Ayer" }[dif] || "Partidos del día";
    return `<section class="dia-cab">
        <p class="eyebrow"><span class="raya"></span>${cuando}</p>
        <div class="dc-nav">
          <button class="icono-btn" aria-label="Día anterior" ${i <= 0 ? "disabled" : ""} data-ir="${esc(fs[i - 1] || "")}">${ICONO.atras}</button>
          <button class="icono-btn" aria-label="Día siguiente" ${i >= fs.length - 1 ? "disabled" : ""} data-ir="${esc(fs[i + 1] || "")}">${ICONO.sig}</button>
        </div>
        <h1>${esc(fechaLarga(f))}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}
      </section>`;
  }

  // ---------------------------------------------------------------- inicio: picks, cómo vamos y partidos del día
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
    if (!d.partidos.length) {
      $app.innerHTML = `<div class="vista">${cabeceraDia(fs, f)}${vacioHTML("No hay partidos este día", "Cambia de fecha con las flechas.")}</div>`;
      conectarDia();
      return;
    }
    const ps = d.partidos.map((g) => ({ g, n: g.sin_simular ? null : numeros(g) }));
    ps.sort((a, b) => a.g.inicio_utc.localeCompare(b.g.inicio_utc)); // siempre por hora (los botones de ordenar se quitaron el 28-dic-2026)
    const act = new Intl.DateTimeFormat("es-MX", { timeZone: ZONA, hour: "numeric", minute: "2-digit" }).format(new Date(d.actualizado));
    const sub = `${d.partidos.length} ${d.partidos.length === 1 ? "partido" : "partidos"} · actualizado ${esc(act)}`;
    $app.innerHTML = `<div class="vista">
      ${cabeceraDia(fs, f, sub)}
      <div class="dia-top">
        <div class="dt-main">${loPrincipal(ps, f)}</div>
        <aside class="dt-lado">${comoVamos()}${avisosHTML()}</aside>
      </div>
      <section class="bloque">
        <div class="bloque-cab"><h2>Partidos</h2><span class="bloque-res">Toca uno para ver su simulación</span></div>
        <div class="rejilla">${ps.map((x) => tarjetaPartido(x.g, x.n, f)).join("")}</div>
      </section>
    </div>`;
    conectarDia();
    conectarAvisos();
    revisarLesiones(d).then((cambio) => { if (cambio && ESTADO.fecha === f && !/^#\/p\//.test(location.hash)) vistaDia(f); });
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
  // Una vez al día revisa con el mini servidor que este celular siga dado de alta. Si el servicio de avisos de Google o
  // de Apple lo dio de baja (la nube lo marca al mandar), sin esto la página seguiría diciendo "Activas" y no llegaría
  // nada: aquí se apaga y se pide volver a activarlas (un toque). Si nunca se guardó, el servidor lo guarda.
  async function revisarAlta(pintar) {
    const hoy = hoyCDMX();
    let visto = null;
    try { visto = localStorage.getItem("simuhoop-avisos-revisado"); } catch (e) { /* sin almacenamiento: revisa cada vez */ }
    if (visto === hoy || Notification.permission !== "granted") return;
    const r = await registroSW();
    const sub = await r.pushManager.getSubscription();
    if (!sub) return;
    const res = await fetch(API_AVISOS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subscription: sub.toJSON(), revisar: true }) });
    if (!res.ok) return;
    const j = await res.json();
    try { localStorage.setItem("simuhoop-avisos-revisado", hoy); } catch (e) { /* nada */ }
    if (j.estado === "baja") {
      await sub.unsubscribe().catch(() => {});
      pintar("inactivo", "Se apagaron solas en este celular. Toca Activar para volver a recibirlas.");
    }
  }
  async function conectarAvisos() {
    const btn = document.getElementById("ac-boton");
    if (!btn) return;
    const est = document.getElementById("ac-estado"), ayuda = document.getElementById("ac-ayuda");
    const pintar = (e, msg) => {
      document.getElementById("avisos-cel").classList.toggle("activo", e === "activo");
      btn.disabled = !["activo", "inactivo"].includes(e);
      btn.textContent = e === "activo" ? "Desactivar" : "Activar";
      btn.classList.toggle("sec", e === "activo");
      est.textContent = msg || { activo: "Activas en este celular: cada pick ~25 min antes de su partido y, al terminar, si se ganó.", inactivo: "Te llega cada pick ~25 min antes de su partido y, al terminar, si se ganó.",
        bloqueado: "Las bloqueaste para esta página.", ios: "En iPhone primero instala la app.", no: "Este navegador no las admite (en Android usa Chrome)." }[e];
      ayuda.hidden = !["ios", "bloqueado"].includes(e);
      ayuda.innerHTML = e === "ios" ? "En Safari toca <b>Compartir</b> → <b>Agregar a inicio</b>, abre SimuHoop desde ese ícono y vuelve a tocar <b>Activar</b> (iOS 16.4 o más reciente)."
        : e === "bloqueado" ? "Permítelas en los ajustes del navegador (candado junto a la dirección → Notificaciones → Permitir) y vuelve a intentarlo." : "";
    };
    const estado = await estadoAvisos();
    pintar(estado);
    // trae la versión más nueva del service worker (el que dibuja los avisos) cada vez que se abre la página
    if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistration("./").then((r) => r && r.update()).catch(() => {});
    if (estado === "activo") revisarAlta(pintar).catch(() => {});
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
        pintar("activo", "¡Listo! Te llegará cada pick ~25 min antes de su partido y, al terminar, si se ganó.");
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
  // picks del día (los que se juegan, con sus unidades): primero los que faltan, por hora; luego los terminados con su resultado
  function loPrincipal(ps, f) {
    const titulo = f === hoyCDMX() ? "Picks de hoy" : "Picks del día";
    const conNum = ps.filter(({ n }) => n);
    if (!conNum.length) return `<section class="bloque picks-dia"><div class="bloque-cab"><h2>${titulo}</h2></div>
      <div class="tk-vacio"><p>Todavía no hay simulaciones de este día.</p></div></section>`;
    const ORDEN = { pre: 0, in: 1, post: 2 };
    const lista = conNum.flatMap(({ g, n }) => picksDe(g, n).filter((p) => p.nivel === "pick" || p.nivel === "revision")
      .map((p) => ({ g, p, u: unidadesDe(p.mercado, p.pct), res: p.nivel === "pick" ? resultadoPick(g, p) : null })))
      .sort((a, b) => (ORDEN[a.g.estado] ?? 0) - (ORDEN[b.g.estado] ?? 0) || a.g.inicio_utc.localeCompare(b.g.inicio_utc) || b.p.pct - a.p.pct);
    const calif = lista.filter((x) => x.res), pend = lista.filter((x) => !x.res && x.p.nivel === "pick");
    const gan = calif.filter((x) => x.res === "gana").length, per = calif.filter((x) => x.res === "pierde").length, emp = calif.length - gan - per;
    const uCal = calif.reduce((a, x) => a + uDe(x.res, x.u), 0);
    const resumen = [
      pend.length ? `<span class="rs">${pend.length} ${pend.length === 1 ? "pick" : "picks"} · ${pend.reduce((a, x) => a + x.u, 0)} U</span>` : "",
      calif.length ? `<span class="rs ${uCal > 0.04 ? "pos" : uCal < -0.04 ? "neg" : ""}">${gan}-${per}${emp ? `-${emp}` : ""} · ${uTxt(uCal)}</span>` : "",
    ].join("");
    const ticket = ({ g, p, u, res }) => {
      const rev = p.nivel === "revision";
      const estado = res ? `<span class="tk-res ${res}">${{ gana: "✓", pierde: "✕", empate: "=" }[res]} ${RES_TXT[res]} · ${uTxt(uDe(res, u))}</span>`
        : rev ? `<span class="tk-res rev">En revisión</span>`
        : g.estado === "in" ? `<span class="tk-res vivo"><i></i>En juego</span>`
        : `<span class="tk-hora">${esc(hora(g.inicio_utc))}</span>`;
      return `<li><a class="tk${res ? ` tk-${res}` : ""}${rev ? " tk-rev" : ""}" href="#/p/${esc(f)}/${esc(g.evento)}">
        <div class="tk-top"><span class="tk-eq">${logo(g.visita, 22)}<span>${esc(g.visita.abrev)} <i>@</i> ${esc(g.local.abrev)}</span>${logo(g.local, 22)}</span>${estado}</div>
        <div class="tk-main"><div class="tk-txt"><small>${p.mercado}</small><b>${esc(p.texto)}</b></div>
          ${rev ? "" : `<span class="tk-u" aria-label="${u} ${u === 1 ? "unidad" : "unidades"}"><b>${u}</b>U</span>`}</div>
        <div class="tk-pie"><span class="tk-medidor" aria-hidden="true">${Array.from({ length: maxU() }, (_, i) => `<i${!rev && i < u ? ' class="on"' : ""}></i>`).join("")}</span>
          <span>${pct(p.pct)} de las simulaciones</span></div>
      </a></li>`;
    };
    const quedan = conNum.some(({ g }) => g.estado === "pre");
    const vacio = quedan ? "Todavía no hay picks. Se revisa cada partido hasta ~25 min antes de que empiece." : "Este día no hubo picks.";
    return `<section class="bloque picks-dia">
      <div class="bloque-cab"><h2>${titulo}</h2>${resumen ? `<span class="bloque-res">${resumen}</span>` : ""}</div>
      ${lista.length ? `<ol class="tickets">${lista.map(ticket).join("")}</ol>` : `<div class="tk-vacio"><p>${vacio}</p></div>`}
    </section>`;
  }
  function comoVamos() {
    // Solo el récord de los picks que se juegan (los que llegan a la escala de unidades; "ligero" solo existe en récords
    // viejos guardados en caché). Lo demás se mide por dentro, no se muestra.
    const r = window.SIMULADOR_RECORD;
    if (!r || !r.total) return "";
    const suma = (obj, nivel) => Object.entries(obj || {}).filter(([k]) => k.startsWith(nivel + "|")).reduce((a, [, v]) => ({ g: a.g + v.gana, p: a.p + v.pierde, e: a.e + v.empate, u: a.u + v.unidades }), { g: 0, p: 0, e: 0, u: 0 });
    const ambos = (obj) => { const a = suma(obj, "pick"), b = suma(obj, "ligero"); return { g: a.g + b.g, p: a.p + b.p, e: a.e + b.e, u: a.u + b.u }; };
    const pk = ambos(r.total), pk30 = ambos(r["30d"]), dec = pk.g + pk.p;
    if (!dec) return r.desde ? `<section class="tarjeta cv"><h2 class="cv-tit">Cómo vamos</h2><p class="nota">Aquí aparecerá el récord en cuanto se califiquen los picks.</p></section>` : "";
    const tile = (v, t, cls) => `<div class="cv-t${cls ? ` ${cls}` : ""}"><b>${v}</b><span>${t}</span></div>`;
    const d30 = pk30.g + pk30.p;
    return `<section class="tarjeta cv"><h2 class="cv-tit">Cómo vamos</h2>
      <div class="cv-tiles">${tile(`${pk.g}-${pk.p}${pk.e ? `-${pk.e}` : ""}`, "Récord")}${tile(pct(pk.g / dec, 1), "Acierto")}${tile(uTxt(pk.u), "Unidades", pk.u > 0.04 ? "pos" : pk.u < -0.04 ? "neg" : "")}</div>
      ${d30 && d30 !== dec ? `<p class="cv-30">Últimos 30 días: <b>${pk30.g}-${pk30.p}</b> · ${pct(pk30.g / d30, 1)} · ${uTxt(pk30.u)}</p>` : ""}
      <p class="nota">Picks calificados contra la línea de DraftKings, de 1 a ${maxU()} U cada uno, a momio −110.</p></section>`;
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
  function conectarDia() {
    $app.querySelectorAll("[data-ir]").forEach((b) => b.addEventListener("click", () => b.dataset.ir && (location.hash = `#/d/${b.dataset.ir}`)));
  }

  function rgba(hex, a) {
    const h = /^[0-9a-f]{6}$/i.test(hex || "") ? hex : "8c8a9a";
    return `rgba(${[0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(",")},${a})`;
  }
  function tarjetaPartido(g, n, f) {
    const c = colores(g);
    const estilo = `--cl:${c.fuerteL};--cv:${c.fuerteV};--gl:${rgba(g.local.color, 0.2)};--gv:${rgba(g.visita.color, 0.2)}`;
    const lado = (eq, der) => `<div class="lado${der ? " der" : ""}">${logo(eq, 44)}<b>${esc(eq.abrev)}</b><small>${esc(eq.nombre)}</small>${eq.record ? `<small class="rec">${esc(eq.record)}</small>` : ""}</div>`;
    const top = `<div class="juego-top"><span class="chip hora-chip">${esc(hora(g.inicio_utc))}${faseTxt(g)}</span><span class="etiquetas">${estadoChip(g)}</span></div>`;
    if (!n) {
      const r = g.real || {};
      return `<div class="juego sin" style="${estilo}">${top}
        <div class="duelo">${lado(g.visita)}<div class="centro"><div class="marcador-g"><span>${esc(r.visita ?? "–")}</span><span>${esc(r.local ?? "–")}</span></div><small>${esc(g.estado_texto || "")}</small></div>${lado(g.local, true)}</div>
        <p class="nota centro">${esc(g.sin_simular || "Sin simulación.")}</p></div>`;
    }
    // terminado: al centro el marcador real; si no, el marcador más común de las 10,000 simulaciones
    const fin = g.estado === "post" && g.real && Number.isFinite(Number(g.real.local)) && Number.isFinite(Number(g.real.visita));
    const mL = fin ? Number(g.real.local) : g.comun.home, mV = fin ? Number(g.real.visita) : g.comun.away;
    const pv = 1 - g.prob_local, ganaL = mL > mV;
    return `<a class="juego${fin ? " fin" : ""}" href="#/p/${esc(f)}/${esc(g.evento)}" style="${estilo}">
      ${top}
      <div class="duelo">
        ${lado(g.visita)}
        <div class="centro"><div class="marcador-g"><span class="${ganaL ? "pierde" : ""}">${mV}</span><span class="${ganaL ? "" : "pierde"}">${mL}</span></div><small>${fin ? "Final" : "Marcador más común"}</small></div>
        ${lado(g.local, true)}
      </div>
      <div class="prob"><span>${pct(pv)}</span><div class="barra-p" aria-label="Probabilidad de ganar en las simulaciones"><i style="flex:${pv.toFixed(3)};background:var(--cv)"></i><i style="flex:${g.prob_local.toFixed(3)};background:var(--cl)"></i></div><span>${pct(g.prob_local)}</span></div>
      ${alertaHTML(g)}
      ${mercados(g, n)}
      ${fin ? `<p class="real">Más común en la simulación: ${esc(g.visita.abrev)} ${g.comun.away} – ${g.comun.home} ${esc(g.local.abrev)}</p>` : ""}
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
    document.getElementById("version").textContent = NOMBRE_VERSION[d.version] || "modelo";
    const t = new Intl.DateTimeFormat("es-MX", { timeZone: ZONA, dateStyle: "medium", timeStyle: "short" }).format(new Date(d.actualizado));
    document.getElementById("actualizado").textContent = `Simulado el ${t} (hora de Ciudad de México).`;
  }

  // ---------------------------------------------------------------- estados: carga, vacío y error
  function esqueleto(tipo) {
    const tarjeta = `<div class="juego esq"><div class="esq-l w30"></div><div class="esq-fila"><span class="esq-c"></span><div class="esq-l w50"></div></div><div class="esq-fila"><span class="esq-c"></span><div class="esq-l w40"></div></div><div class="esq-l w100 alto"></div></div>`;
    if (tipo === "partido") return `<div class="vista"><div class="esq-l w30"></div><div class="tarjeta esq esq-cancha"></div><div class="tarjeta esq" style="height:140px"></div></div>`;
    const caja = `<div class="esq esq-caja"><div class="esq-l w40"></div><div class="esq-l w60 grande"></div><div class="esq-l w30"></div></div>`;
    return `<div class="vista"><div class="esq-l w30"></div><div class="esq-l w60 grande"></div><div class="tickets">${caja.repeat(2)}</div><div class="rejilla esq-rejilla">${tarjeta.repeat(3)}</div></div>`;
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
    const volver = `<a class="volver" href="#/d/${esc(f)}">${ICONO.atras}Partidos del día</a>`;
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
        <!-- Partido en 3D: sección aparte (se puede plegar). Para quitarla: borra este <details>, la función iniciar3D y pagina/partido3d.js -->
        <details class="tarjeta plegable area-3d" id="p3d" open>
          <summary>Partido en 3D</summary>
          <div id="p3d-caja">
            <button type="button" class="boton sec p3d-abrir">▶ Ver el partido en 3D</button>
            <p class="nota">La misma simulación del motor, jugada en una arena 3D. Se descarga solo si la abres.</p>
          </div>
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
          <p class="nota">${g.reporte_lesiones ? `Reporte oficial de lesiones: ${esc(g.reporte_lesiones)}.` : "Sin reporte oficial de lesiones al simular."} Líneas: ${g.linea ? esc(g.linea.fuente) : "sin línea"}.</p>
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
    iniciar3D(g, c, n);
  }

  // ---------------------------------------------------------------- Partido en 3D (sección aparte; solo dibuja la simulación publicada)
  // El 3D (pagina/partido3d.js, hecho con three.js) se descarga hasta que se pide. No toca el modelo ni los resultados.
  function iniciar3D(g, c, n) {
    const caja = document.getElementById("p3d-caja");
    const btn = caja && caja.querySelector(".p3d-abrir");
    if (!btn) return;
    btn.addEventListener("click", () => {
      btn.disabled = true; btn.textContent = "Cargando el 3D…";
      const listo = () => {
        if (!document.body.contains(caja)) return;
        try {
          window.Partido3D.montar(caja, { g, colores: c, picks: picksDe(g, n).filter((p) => p.nivel === "pick"), logo: logoURL });
        } catch (e) { caja.innerHTML = `<p class="nota">No se pudo abrir el 3D en este dispositivo.</p>`; }
      };
      if (window.Partido3D) { listo(); return; }
      const s = document.createElement("script");
      s.src = "partido3d.js?v=ece8f9ee84";
      s.onload = listo;
      s.onerror = () => { btn.disabled = false; btn.textContent = "▶ Ver el partido en 3D"; caja.querySelector(".nota").textContent = "No se pudo descargar el 3D. Revisa tu conexión e inténtalo otra vez."; };
      document.head.appendChild(s);
    });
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
    if (h[0] === "j") { h[0] = "d"; history.replaceState(null, "", `#/d/${h[1] || ""}`); } // la sección de jugadores se quitó: va al día
    const f = ["p", "d"].includes(h[0]) ? h[1] : null;
    if (!f || !(window.SIMULADOR && window.SIMULADOR[f])) $app.innerHTML = esqueleto(h[0] === "p" ? "partido" : "dia");
    const listo = h[0] === "p" && h[1] && h[2] ? vistaPartido(h[1], h[2]) : vistaDia(h[0] === "d" ? h[1] : null);
    return Promise.resolve(listo).catch(() => estadoError("Ocurrió un error al mostrar la página."));
  }
  async function revisar() {
    try { await cargarScript("datos/fechas.js"); await cargarScript("datos/record.js"); } catch (e) { /* sin cambios */ }
    const f = ESTADO.fecha;
    if (!f) return;
    const antes = window.SIMULADOR && window.SIMULADOR[f] && window.SIMULADOR[f].actualizado;
    const d = await cargarDia(f, true);
    if (!d || d.actualizado === antes) return;
    const h = location.hash.replace(/^#\/?/, "").split("/");
    if (h[0] === "p") return; // en un partido no se interrumpe la simulación; se ve al volver
    const y = window.scrollY;
    await vistaDia(f);
    window.scrollTo(0, y);
  }
  // datos siempre frescos (sin caché): lista de días y récord antes de pintar
  async function datosFrescos(dia) {
    await Promise.all([cargarScript("datos/fechas.js").catch(() => {}), cargarScript("datos/record.js").catch(() => {})]);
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
  // jalar hacia abajo para actualizar: solo en la app instalada (en el navegador el celular ya lo hace solo y salían
  // dos indicadores). El círculo va debajo del encabezado; al jalar crece, aparece y gira, y al soltar se queda girando.
  (() => {
    const ind = document.getElementById("jalar");
    const instalada = window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
    if (!ind || !instalada) return;
    const arco = ind.firstElementChild, UMBRAL = 80;
    let y0 = null, dy = 0;
    window.addEventListener("touchstart", (e) => {
      y0 = window.scrollY <= 0 && e.touches.length === 1 && !ind.classList.contains("actualizando") ? e.touches[0].clientY : null;
      dy = 0;
    }, { passive: true });
    window.addEventListener("touchmove", (e) => {
      if (y0 == null) return;
      dy = Math.max(0, e.touches[0].clientY - y0);
      const p = Math.min(dy / UMBRAL, 1);
      ind.classList.add("tirando");
      ind.classList.toggle("listo", dy > UMBRAL);
      ind.style.opacity = Math.min(1, p * 1.5).toFixed(2);
      ind.style.transform = `translateY(${(12 * p - 12).toFixed(1)}px) scale(${(0.4 + 0.6 * p).toFixed(3)})`;
      arco.style.transform = `rotate(${Math.round(dy * 2.5)}deg)`;
    }, { passive: true });
    const soltar = () => {
      if (y0 == null) return;
      const listo = dy > UMBRAL, giro = Math.round(dy * 2.5) % 360;
      y0 = null; dy = 0;
      ind.classList.remove("tirando");
      ind.style.opacity = ind.style.transform = arco.style.transform = "";
      if (!listo) { ind.classList.remove("listo"); return; }
      arco.style.animationDelay = `${(-0.8 * giro / 360).toFixed(2)}s`; // sigue girando desde donde quedó, sin brinco
      ind.classList.add("actualizando", "girando");
      // que se vea girar al menos un momento, aunque los datos lleguen al instante; sigue girando mientras se desvanece
      Promise.all([actualizarTodo().catch(() => {}), new Promise((r) => setTimeout(r, 700))]).finally(() => {
        ind.classList.remove("actualizando", "listo");
        setTimeout(() => { ind.classList.remove("girando"); arco.style.animationDelay = ""; }, 250);
      });
    };
    window.addEventListener("touchend", soltar);
    window.addEventListener("touchcancel", soltar);
  })();
  window.addEventListener("hashchange", ruta);
  datosFrescos().finally(ruta);
  setInterval(revisar, 45000);
})();
