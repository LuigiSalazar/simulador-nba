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
  const NOMBRE_VERSION = { igual: "modelo base", mejorada: "modelo ajustado" };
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

  // ---------------------------------------------------------------- inicio: partidos del día
  async function vistaDia(f) {
    const fs = fechas();
    if (!fs.length) { $app.innerHTML = `<p class="vacio">Todavía no hay simulaciones. Corre <b>Simular hoy</b> y vuelve a abrir la página.</p>`; return; }
    f = f || fechaInicial();
    ESTADO.fecha = f;
    const d = await cargarDia(f);
    if (!d) { $app.innerHTML = `<p class="vacio">No hay datos del ${esc(f)}.</p>`; return; }
    pie(d);
    const ps = d.partidos.map((g) => ({ g, n: g.sin_simular ? null : numeros(g) }));
    const conSim = ps.filter((x) => x.n);
    const mejores = conSim.map((x) => ({ ...x, inc: inclinacionMayor(x.g, x.n) })).filter((x) => x.inc).sort((a, b) => b.inc.pct - a.inc.pct);
    const orden = {
      hora: (a, b) => a.g.inicio_utc.localeCompare(b.g.inicio_utc),
      spread: (a, b) => ((b.n && b.n.spread && b.n.spread.pct) || 0) - ((a.n && a.n.spread && a.n.spread.pct) || 0),
      total: (a, b) => ((b.n && b.n.tot && b.n.tot.pct) || 0) - ((a.n && a.n.tot && a.n.tot.pct) || 0),
      prob: (a, b) => (b.n ? Math.abs(b.g.prob_local - 0.5) : 0) - (a.n ? Math.abs(a.g.prob_local - 0.5) : 0),
    }[ESTADO.orden];
    ps.sort(orden);
    const i = fs.indexOf(f);
    if (!ESTADO.panel || !d.partidos.some((g) => g.evento === ESTADO.panel)) ESTADO.panel = mejores[0] ? mejores[0].g.evento : (conSim[0] && conSim[0].g.evento);
    const top = mejores[0];
    $app.innerHTML = `
      <div class="fecha-nav">
        <button aria-label="Día anterior" ${i <= 0 ? "disabled" : ""} data-ir="${esc(fs[i - 1] || "")}">‹</button>
        <span class="chip chip-suave">📅 ${esc(fechaLarga(f))}</span>
        <button aria-label="Día siguiente" ${i >= fs.length - 1 ? "disabled" : ""} data-ir="${esc(fs[i + 1] || "")}">›</button>
      </div>
      <h1>Partidos del día</h1>
      <div class="resumen-dia">
        <div class="cifra"><b>${d.partidos.length}</b><span>Partidos</span></div>
        <div class="cifra"><b>10,000</b><span>Sims c/u</span></div>
        <div class="cifra"><b>${top ? esc(top.inc.texto) : "—"}</b><span>${top ? `Más clara · ${pct(top.inc.pct)}` : "Más clara"}</span></div>
      </div>
      <div class="orden" role="group" aria-label="Ordenar">
        ${[["hora", "Por hora"], ["prob", "Favorito más claro"], ["spread", "Spread más claro"], ["total", "Total más claro"]]
          .map(([k, t]) => `<button data-orden="${k}" aria-pressed="${ESTADO.orden === k}">${t}</button>`).join("")}
      </div>
      <div class="dia-grid">
        <div class="lista">${ps.map((x) => tarjetaPartido(x.g, x.n, f)).join("")}</div>
        <aside class="panel" id="panel"></aside>
      </div>`;
    $app.querySelectorAll("[data-ir]").forEach((b) => b.addEventListener("click", () => b.dataset.ir && (location.hash = `#/d/${b.dataset.ir}`)));
    $app.querySelectorAll("[data-orden]").forEach((b) => b.addEventListener("click", () => { ESTADO.orden = b.dataset.orden; vistaDia(f); }));
    $app.querySelectorAll(".partido[data-evento]").forEach((a) => a.addEventListener("click", (e) => {
      if (window.matchMedia("(min-width: 900px)").matches && !a.classList.contains("sin")) {
        e.preventDefault();
        ESTADO.panel = a.dataset.evento;
        $app.querySelectorAll(".partido").forEach((x) => x.classList.toggle("activo", x.dataset.evento === ESTADO.panel));
        pintarPanel(d, f);
      }
    }));
    $app.querySelectorAll(".partido").forEach((x) => x.classList.toggle("activo", x.dataset.evento === ESTADO.panel));
    pintarPanel(d, f);
  }

  function tarjetaPartido(g, n, f) {
    const c = colores(g);
    const hdr = `<div class="partido-cab"><span class="hora">${esc(hora(g.inicio_utc))}</span>${insignia(g, n)}</div>`;
    const eqL = `<div class="equipo">${escudo(g.visita, c.cv)}<div><b>${esc(g.visita.abrev)}</b><small>${esc(g.visita.nombre)}</small></div></div>`;
    const eqR = `<div class="equipo der">${escudo(g.local, c.cl)}<div><b>${esc(g.local.abrev)}</b><small>${esc(g.local.nombre)}</small></div></div>`;
    if (!n) {
      const r = g.real || {};
      return `<div class="partido sin" data-evento="${esc(g.evento)}">${hdr}<div class="equipos">${eqL}
        <div class="marcador"><div class="nums"><span>${esc(r.visita ?? "")}</span><span>${esc(r.local ?? "")}</span></div><small>${esc(g.estado_texto || "")}</small></div>${eqR}</div>
        <p class="nota">${esc(g.sin_simular || "")}</p></div>`;
    }
    const pv = 1 - g.prob_local;
    const ganaL = g.comun.home > g.comun.away;
    return `<a class="partido" href="#/p/${esc(f)}/${esc(g.evento)}" data-evento="${esc(g.evento)}">${hdr}
      <div class="equipos">${eqL}
        <div class="marcador"><div class="nums"><span class="${ganaL ? "pierde" : ""}">${g.comun.away}</span><span class="${ganaL ? "" : "pierde"}">${g.comun.home}</span></div><small>Marcador más común</small></div>
        ${eqR}</div>
      <div class="barra-prob"><div class="pista"><i style="width:${100 * pv}%;background:${c.fuerteV}"></i><i style="width:${100 * g.prob_local}%;background:${c.fuerteL}"></i></div>
        <div class="pcts"><span>${pct(pv)}</span><span>gana en las simulaciones</span><span>${pct(g.prob_local)}</span></div></div>
      ${inclinaciones(g, n)}
      ${g.real && g.estado === "post" ? `<p class="nota">Final real: ${esc(g.visita.abrev)} ${esc(g.real.visita)} – ${esc(g.real.local)} ${esc(g.local.abrev)}</p>` : ""}
    </a>`;
  }
  function insignia(g, n) {
    if (!n) return `<span class="chip chip-rosa">${esc(g.estado === "post" ? "Terminado" : "En juego")}</span>`;
    const inc = inclinacionMayor(g, n);
    if (g.estado === "post") return `<span class="chip chip-suave">Terminado</span>`;
    if (g.estado === "in") return `<span class="chip chip-rosa">En juego</span>`;
    return inc && inc.pct >= 0.55 ? `<span class="chip chip-durazno">${esc(inc.texto)} · ${pct(inc.pct)}</span>` : "";
  }
  function inclinaciones(g, n, conGanador) {
    if (!n.spread) return `<p class="nota">Sin línea de DraftKings todavía.</p>`;
    const sp = n.spread, tt = n.tot;
    const pm = mercadoGanador(g);
    const ganador = conGanador && pm != null ? (() => {
      const lado = g.prob_local >= 0.5 ? "L" : "V";
      const ps = lado === "L" ? g.prob_local : 1 - g.prob_local, pmk = lado === "L" ? pm : 1 - pm;
      const eq = lado === "L" ? g.local : g.visita, ml = lado === "L" ? g.linea.ml_local : g.linea.ml_visita;
      return `<div class="inclinacion"><div class="et">Ganador</div><b>${esc(eq.abrev)} ${momioTxt(ml)} · ${pct(ps)}</b><span>Simulador ${pct(ps)} · Mercado ${pct(pmk)}</span></div>`;
    })() : "";
    const ladoN = n.nuestroSpread === 0 ? "parejo" : n.nuestroSpread < 0 ? `${g.local.abrev} ${signo(n.nuestroSpread)}` : `${g.visita.abrev} ${signo(-n.nuestroSpread)}`;
    const lin = sp.linea === 0 ? "parejo" : sp.linea < 0 ? `${g.local.abrev} ${signo(sp.linea)}` : `${g.visita.abrev} ${signo(-sp.linea)}`;
    return `<div class="inclinaciones">
      <div class="inclinacion"><div class="et">Spread</div><b>${esc(textoSpread(g, sp.lado, sp.linea))} · ${pct(sp.pct)}</b><span>Simulador ${esc(ladoN)} · Línea ${esc(lin)}</span></div>
      ${tt ? `<div class="inclinacion"><div class="et">Total</div><b>${tt.lado} ${linea(tt.linea)} · ${pct(tt.pct)}</b><span>Simulador ${linea(n.nuestroTotal)} · Línea ${linea(tt.linea)}</span></div>` : ""}
      ${ganador}
    </div>`;
  }

  function pintarPanel(d, f) {
    const el = document.getElementById("panel");
    if (!el) return;
    const g = d.partidos.find((x) => x.evento === ESTADO.panel);
    if (!g || g.sin_simular) { el.innerHTML = ""; return; }
    const n = numeros(g), c = colores(g);
    const ganaL = g.comun.home > g.comun.away;
    el.innerHTML = `<div class="tarjeta cabecera" style="--cl:${c.cl};--cv:${c.cv}">
      <div class="partido-cab"><span class="hora">${esc(hora(g.inicio_utc))}</span>${insignia(g, n)}</div>
      <div class="equipos">
        <div class="equipo">${escudo(g.visita, c.cv, true)}</div>
        <div class="marcador"><div class="nums"><span class="${ganaL ? "pierde" : ""}">${g.comun.away}</span><span class="${ganaL ? "" : "pierde"}">${g.comun.home}</span></div><small>Marcador más común</small></div>
        <div class="equipo der">${escudo(g.local, c.cl, true)}</div>
      </div>
      <div class="barra-prob"><div class="pista"><i style="width:${100 * (1 - g.prob_local)}%;background:${c.fuerteV}"></i><i style="width:${100 * g.prob_local}%;background:${c.fuerteL}"></i></div>
        <div class="pcts"><span>${pct(1 - g.prob_local)}</span><span>${pct(g.prob_local)}</span></div></div>
      ${inclinaciones(g, n)}
      ${lideres(g)}
      ${g.avisos && g.avisos.length ? `<ul class="avisos">${g.avisos.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
      <a class="boton" href="#/p/${esc(f)}/${esc(g.evento)}">Ver el partido completo ›</a>
    </div>`;
  }

  function lideres(g) {
    const cat = [["pts", "Puntos"], ["reb", "Rebotes"], ["ast", "Asistencias"]];
    const top = (js, k) => js.slice().sort((a, b) => b[k] - a[k])[0];
    return `<div class="lideres" style="margin-top:12px">${cat.map(([k, t]) => {
      const v = top(g.jugadores.visita, k), l = top(g.jugadores.local, k);
      return `<div class="lider"><div class="et">${t}</div>
        <div><b>${Math.round(v[k])}</b><small>${esc(v.corto)}</small></div>
        <div><b>${Math.round(l[k])}</b><small>${esc(l.corto)}</small></div></div>`;
    }).join("")}</div>`;
  }

  function pie(d) {
    document.getElementById("version").textContent = NOMBRE_VERSION[d.version] || "modelo";
    const t = new Intl.DateTimeFormat("es-MX", { timeZone: ZONA, dateStyle: "medium", timeStyle: "short" }).format(new Date(d.actualizado));
    document.getElementById("actualizado").textContent = `Simulado el ${t} (hora de Ciudad de México).`;
  }

  // ---------------------------------------------------------------- partido
  async function vistaPartido(f, evento) {
    const d = await cargarDia(f);
    const g = d && d.partidos.find((x) => x.evento === evento);
    if (!g) { $app.innerHTML = `<p class="vacio">No encontré ese partido. <a href="#/">Volver</a></p>`; return; }
    ESTADO.fecha = f;
    pie(d);
    if (g.sin_simular) { $app.innerHTML = `<a class="volver" href="#/d/${esc(f)}">‹ Partidos</a><p class="vacio">${esc(g.sin_simular)}</p>`; return; }
    const c = colores(g), n = numeros(g);
    $app.innerHTML = `
      <a class="volver" href="#/d/${esc(f)}">‹ Partidos del día</a>
      <div class="juego-grid" style="--cl:${c.cl};--cv:${c.cv}">
        <div class="col">
          <section class="tarjeta cabecera">
            <div class="partido-cab"><span class="hora">${esc(hora(g.inicio_utc))}</span>${insignia(g, n)}</div>
            <div class="equipos">
              <div class="equipo">${escudo(g.visita, c.cv, true)}<div><b>${esc(g.visita.abrev)}</b><small>${esc(g.visita.nombre)}${g.visita.record ? ` · ${esc(g.visita.record)}` : ""}</small></div></div>
              <div class="marcador marcador-vivo"><div class="nums"><span id="vivo-v">0</span><span id="vivo-l">0</span></div><span class="reloj" id="reloj">SIM · 1C 12:00</span></div>
              <div class="equipo der">${escudo(g.local, c.cl, true)}<div><b>${esc(g.local.abrev)}</b><small>${esc(g.local.nombre)}${g.local.record ? ` · ${esc(g.local.record)}` : ""}</small></div></div>
            </div>
            ${g.real && g.estado === "post" ? `<p class="nota">Final real: ${esc(g.visita.abrev)} ${esc(g.real.visita)} – ${esc(g.real.local)} ${esc(g.local.abrev)}</p>` : ""}
            <p class="titulo-sec" style="margin-top:14px" id="titulo-cuartos">El partido más común, por cuarto</p>
            <div id="cuartos"></div>
          </section>
          <section class="tarjeta flujo">
            <div class="partido-cab"><p class="titulo-sec" style="margin:0">Míralo jugarse</p><span class="hora num" id="reloj2"></span></div>
            <div id="flujo"></div>
            <input type="range" id="barra-tiempo" min="0" max="2880" step="1" value="0" aria-label="Moverse por el partido simulado">
            <div class="controles">
              <button class="play" id="play">❚❚ Pausa</button>
              <div class="velocidades" role="group" aria-label="Velocidad">${[1, 2, 4, 8].map((v) => `<button data-vel="${v}" aria-pressed="${v === 1}">${v}x</button>`).join("")}</div>
            </div>
          </section>
          <section class="tarjeta" id="sims"></section>
          <section class="tarjeta">
            <p class="titulo-sec">Contra la línea</p>
            ${inclinaciones(g, n, true)}
            <p class="titulo-sec" style="margin-top:16px">Líderes (promedio de las simulaciones)</p>
            ${lideres(g)}
            ${g.avisos && g.avisos.length ? `<ul class="avisos">${g.avisos.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
            <p class="nota">${g.reporte_lesiones ? `Reporte oficial de lesiones: ${esc(g.reporte_lesiones)}.` : "Sin reporte oficial de lesiones al simular."}
              Línea: ${g.linea ? esc(g.linea.fuente) : "sin línea"}.</p>
          </section>
        </div>
        <div class="col">
          <section class="tarjeta">
            <div class="partido-cab"><p class="titulo-sec" style="margin:0" id="titulo-cancha">En la cancha · el partido más común</p><button class="play" id="play2">❚❚</button></div>
            <div class="cancha-caja" id="cancha"></div>
            <ul class="jugadas" id="jugadas"></ul>
            <div class="mini-box" id="mini-box"></div>
            <p class="nota" id="nota-sim">Cada canasta, rebote y asistencia se suma al box score mientras pasa. El partido más común termina en el marcador más común.</p>
          </section>
          <section class="tarjeta" id="box"></section>
          <section class="tarjeta pendiente">
            <p class="titulo-sec">Props de jugadores</p>
            Pendiente: comparar cada línea de jugador de las casas contra las 10,000 simulaciones. Falta una fuente gratuita de esas líneas.
          </section>
        </div>
      </div>`;
    const rep = new Reproductor(g, c);
    ESTADO.rep = rep;
    pintarSims(g, c, n, rep);
    rep.cargar(0);
    rep.play();
  }

  // ---------------------------------------------------------------- bloque "10,000 partidos simulados"
  function pintarSims(g, c, n, rep) {
    const el = document.getElementById("sims");
    const pv = 1 - g.prob_local;
    const hm = g.hist_margen, ht = g.hist_total;
    const sL = g.linea ? -g.linea.spread_local : medio(n.margen); // margen del local que pide la línea
    const tL = g.linea && g.linea.total != null ? g.linea.total : medio(n.total);
    const cub = (gL, gV) => {
      const tot = hm.counts.reduce((a, b) => a + b, 0);
      const rangos = [[1, 5], [6, 10], [11, 15], [16, 20], [21, 999]];
      const filas = (sgn, col) => rangos.map(([a, b]) => {
        let s = 0; hm.counts.forEach((k, i) => { const v = sgn * (hm.min + i); if (v >= a && v <= b) s += k; });
        return `<div class="cubeta-fila"><span>${b > 99 ? `${a}+` : `${a}-${b}`}</span><span class="b" style="--c:${col};width:${Math.max(2, (100 * s) / tot * 2.6)}%"></span><span>${pct(s / tot)}</span></div>`;
      }).join("");
      return `<div class="cubetas"><div><p class="titulo-sec">${esc(g.visita.abrev)} gana por</p>${filas(-1, gV)}</div><div><p class="titulo-sec">${esc(g.local.abrev)} gana por</p>${filas(1, gL)}</div></div>`;
    };
    el.innerHTML = `
      <p class="titulo-sec">${g.corridas.toLocaleString("es-MX")} partidos simulados</p>
      <div class="grande-prob"><span><b>${pct(pv)}</b> ${esc(g.visita.abrev)}</span><span>${esc(g.local.abrev)} <b>${pct(g.prob_local)}</b></span></div>
      <div class="barra-prob" style="margin-top:6px"><div class="pista" style="height:12px"><i style="width:${100 * pv}%;background:${c.fuerteV}"></i><i style="width:${100 * g.prob_local}%;background:${c.fuerteL}"></i></div></div>
      ${mercadoGanador(g) != null ? `<p class="nota" style="color:var(--tinta)">Precio de mercado (DraftKings): ${esc(g.local.abrev)} ${pct(mercadoGanador(g))} · simulaciones ${pct(g.prob_local)}.</p>` : ""}
      <p class="nota">Porcentaje de simulaciones que gana cada equipo. Momio justo: ${esc(g.visita.abrev)} ${momio(pv)}, ${esc(g.local.abrev)} ${momio(g.prob_local)}${g.linea && g.linea.ml_local != null ? `. Momio de DraftKings: ${esc(g.visita.abrev)} ${momioTxt(g.linea.ml_visita)}, ${esc(g.local.abrev)} ${momioTxt(g.linea.ml_local)}` : ""}.</p>
      <div class="dist-cab"><span class="et">Margen</span><span id="m-lab"></span></div>
      <div class="hist" id="h-margen"></div>
      <input type="range" id="r-margen" aria-label="Elegir un spread">
      <p class="nota" id="m-nota"></p>
      <div class="dist-cab"><span class="et">Total</span><span id="t-lab"></span></div>
      <div class="hist" id="h-total"></div>
      <input type="range" id="r-total" aria-label="Elegir un total">
      <p class="nota" id="t-nota"></p>
      ${cub(c.fuerteL, c.fuerteV)}
      <p class="nota">Arriba está el marcador más común. Saca otra de las 10,000 para ver una forma distinta en que podría ir.</p>
      <button class="boton sec" id="otra">⤨ Otra simulación</button>`;
    // margen
    const lo = percentilHist(hm, 0.004), hi = percentilHist(hm, 0.996);
    const comM = g.comun.home - g.comun.away;
    const rM = document.getElementById("r-margen");
    rM.min = Math.min(lo, sL - 1); rM.max = Math.max(hi, sL + 1); rM.step = 0.5; rM.value = sL; // en margen del local
    const pintarM = () => {
      const x = parseFloat(rM.value);
      document.getElementById("h-margen").innerHTML = histograma(hm, lo, hi, (v) => (v > 0 ? c.fuerteL : c.fuerteV), x, comM, sL)
        + `<div class="ejes"><span>${esc(g.visita.abrev)} por ${-lo}</span><span>┊ línea · ● más común</span><span>${esc(g.local.abrev)} por ${hi}</span></div>`;
      const p = probMayor(hm, x);
      const sp = -x; // spread del local
      const tL2 = `${g.local.abrev} ${signo(sp)}`, tV2 = `${g.visita.abrev} ${signo(-sp)}`;
      const den = p.mayor + p.menor || 1;
      document.getElementById("m-lab").innerHTML = `${esc(tV2)} <b>${pct(p.menor / den)}</b> · ${esc(tL2)} <b>${pct(p.mayor / den)}</b>`;
      document.getElementById("m-nota").textContent = `Mueve la barra para ver cualquier spread. Momio justo ${p.mayor >= p.menor ? tL2 : tV2}: ${momio(Math.max(p.mayor, p.menor) / den)}.`;
    };
    rM.addEventListener("input", pintarM); pintarM();
    // total
    const lo2 = percentilHist(ht, 0.004), hi2 = percentilHist(ht, 0.996);
    const comT = g.comun.home + g.comun.away;
    const rT = document.getElementById("r-total");
    rT.min = Math.min(lo2, tL - 1); rT.max = Math.max(hi2, tL + 1); rT.step = 0.5; rT.value = tL;
    const pintarT = () => {
      const x = parseFloat(rT.value);
      document.getElementById("h-total").innerHTML = histograma(ht, lo2, hi2, (v) => (v > x ? "var(--durazno)" : "var(--lavanda)"), x, comT, tL)
        + `<div class="ejes"><span>${lo2}</span><span>┊ línea · ● más común</span><span>${hi2}</span></div>`;
      const p = probMayor(ht, x);
      const den = p.mayor + p.menor || 1;
      document.getElementById("t-lab").innerHTML = `Under ${linea(x)} <b>${pct(p.menor / den)}</b> · Over <b>${pct(p.mayor / den)}</b>`;
      document.getElementById("t-nota").textContent = `Mueve la barra para ver cualquier total. Momio justo ${p.mayor >= p.menor ? "Over" : "Under"} ${linea(x)}: ${momio(Math.max(p.mayor, p.menor) / den)}.`;
    };
    rT.addEventListener("input", pintarT); pintarT();
    document.getElementById("otra").addEventListener("click", () => {
      const k = (rep.k + 1) % g.simulaciones.length;
      rep.cargar(k); rep.play();
      document.getElementById("otra").textContent = k === 0 ? "⤨ Otra simulación" : `⤨ Otra simulación (vas en la #${(g.simulaciones[k].indice + 1).toLocaleString("es-MX")})`;
    });
  }

  function histograma(h, lo, hi, color, sel, comun, lineaMercado) {
    const W = 600, H = 100, n = hi - lo + 1, bw = W / n;
    let max = 0;
    for (let v = lo; v <= hi; v++) max = Math.max(max, h.counts[v - h.min] || 0);
    const xs = (v) => (v - lo + 0.5) * bw;
    let barras = "";
    for (let v = lo; v <= hi; v++) {
      const k = h.counts[v - h.min] || 0, alto = (k / max) * (H - 14);
      barras += `<rect x="${(v - lo) * bw + 0.6}" y="${H - alto}" width="${Math.max(0.8, bw - 1.2)}" height="${alto}" rx="1.5" fill="${color(v)}"/>`;
    }
    const kc = h.counts[comun - h.min] || 0;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Distribución de las simulaciones">
      ${barras}
      <line x1="${xs(lineaMercado)}" x2="${xs(lineaMercado)}" y1="0" y2="${H}" stroke="var(--tinta)" stroke-width="1.5" stroke-dasharray="3 3" opacity=".55"/>
      <line x1="${xs(sel)}" x2="${xs(sel)}" y1="0" y2="${H}" stroke="#8f74d6" stroke-width="2"/>
      <circle cx="${xs(comun)}" cy="${H - (kc / max) * (H - 14) - 6}" r="4" fill="var(--tinta)"/>
    </svg>`;
  }

  // ---------------------------------------------------------------- reproductor de la simulación
  const PUNTOS = { anota: 1, falla: 1, libres: 1 };
  class Reproductor {
    constructor(g, c) {
      this.g = g; this.c = c; this.k = 0; this.vel = 1; this.T = 0; this.jugando = false; this.ultimo = null; this.iPos = -1;
      this.porSeg = 12; // segundos de juego por segundo real a 1x (un partido dura ~4 min)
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
    cargar(k) {
      this.k = k;
      this.sim = this.g.simulaciones[k];
      const ps = this.sim.posesiones;
      this.dur = Math.max(SEG_REG, ps.length ? ps[ps.length - 1].s + 10 : SEG_REG);
      this.barra.max = this.dur;
      const comun = this.sim.tipo === "comun";
      document.getElementById("titulo-cuartos").textContent = comun ? "El partido más común, por cuarto" : `Simulación #${(this.sim.indice + 1).toLocaleString("es-MX")}, por cuarto`;
      document.getElementById("titulo-cancha").textContent = comun ? "En la cancha · el partido más común" : `En la cancha · simulación #${(this.sim.indice + 1).toLocaleString("es-MX")}`;
      pintarCuartos(this.g, this.sim);
      pintarFlujo(this.g, this.sim, this.c, this.dur);
      this.cancha = new Cancha(document.getElementById("cancha"), this.g, this.c);
      pintarBox(this);
      this.ir(0);
    }
    play() {
      if (this.T >= this.dur) this.ir(0);
      this.jugando = true; this.ultimo = null;
      ["play", "play2"].forEach((id) => (document.getElementById(id).innerHTML = id === "play" ? "❚❚ Pausa" : "❚❚"));
      requestAnimationFrame(this.tick);
    }
    pausa() {
      this.jugando = false;
      ["play", "play2"].forEach((id) => (document.getElementById(id).innerHTML = id === "play" ? "▶ Ver" : "▶"));
    }
    tick(ts) {
      if (!this.jugando || ESTADO.rep !== this || !document.body.contains(this.barra)) return;
      if (this.ultimo != null) this.ir(Math.min(this.dur, this.T + ((ts - this.ultimo) / 1000) * this.porSeg * this.vel));
      this.ultimo = ts;
      if (this.T >= this.dur) { this.pausa(); return; }
      requestAnimationFrame(this.tick);
    }
    ir(T) {
      this.T = T;
      const ps = this.sim.posesiones;
      let i = -1;
      while (i + 1 < ps.length && ps[i + 1].s <= T) i++;
      const m = i >= 0 ? ps[i].m : [0, 0];
      document.getElementById("vivo-l").textContent = m[0];
      document.getElementById("vivo-v").textContent = m[1];
      const r = relojTexto(T, this.dur);
      document.getElementById("reloj").textContent = `SIM · ${r}`;
      document.getElementById("reloj2").textContent = r;
      this.barra.value = T;
      const marca = document.getElementById("marca-flujo");
      if (marca) marca.setAttribute("x", (T / this.dur) * 600 - 1);
      if (i !== this.iPos) {
        const salto = Math.abs(i - this.iPos) > 1;
        this.iPos = i;
        if (i >= 0) this.cancha.mostrar(ps[i], i, salto);
        pintarJugadas(this.g, ps, i);
        pintarMiniBox(this.g, ps, i);
      }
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
    const cuartos = [720, 1440, 2160, 2880].filter((s) => s < dur).map((s) => `<line x1="${X(s)}" x2="${X(s)}" y1="0" y2="${H}" stroke="var(--linea)" stroke-width="1.5"/>`).join("");
    document.getElementById("flujo").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Quién va arriba durante el partido simulado">
        <defs><clipPath id="arriba"><rect x="0" y="0" width="${W}" height="${mid}"/></clipPath><clipPath id="abajo"><rect x="0" y="${mid}" width="${W}" height="${mid}"/></clipPath></defs>
        ${cuartos}
        <path d="${area}" fill="${c.fuerteL}" clip-path="url(#arriba)" opacity=".85"/>
        <path d="${area}" fill="${c.fuerteV}" clip-path="url(#abajo)" opacity=".85"/>
        <line x1="0" x2="${W}" y1="${mid}" y2="${mid}" stroke="var(--suave)" stroke-width="1" opacity=".5"/>
        <path d="${d}" fill="none" stroke="var(--tinta)" stroke-width="1.6" opacity=".7"/>
        <rect id="marca-flujo" x="0" y="0" width="2.5" height="${H}" fill="#8f74d6"/>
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

  // ---------------------------------------------------------------- cancha (vista desde arriba, dibujo propio)
  class Cancha {
    constructor(el, g, c) {
      this.g = g; this.c = c; this.el = el;
      const W = 940, H = 500;
      const llave = (x0, col) => `<rect x="${x0}" y="170" width="190" height="160" fill="${col}" opacity=".55"/>`;
      const lado = (izq) => {
        const aro = izq ? 52.5 : 887.5, s = izq ? 1 : -1;
        return `<path d="M${izq ? 0 : W} 30 H${aro + s * 87.5} A237.5 237.5 0 0 ${izq ? 1 : 0} ${aro + s * 87.5} 470 H${izq ? 0 : W}" fill="none" stroke="#fff" stroke-width="4"/>
          <circle cx="${izq ? 190 : W - 190}" cy="250" r="60" fill="none" stroke="#fff" stroke-width="4"/>
          <rect x="${izq ? 0 : W - 190}" y="170" width="190" height="160" fill="none" stroke="#fff" stroke-width="4"/>
          <line x1="${izq ? 40 : W - 40}" x2="${izq ? 40 : W - 40}" y1="220" y2="280" stroke="#fff" stroke-width="5"/>
          <circle cx="${aro}" cy="250" r="8" fill="none" stroke="#e9967a" stroke-width="4"/>`;
      };
      const jugs = (lado, col) => [0, 1, 2, 3, 4].map((k) => `<g class="jug" id="j-${lado}-${k}" style="transition:transform .7s ease"><circle r="17" fill="${col}" stroke="#fff" stroke-width="3"/><text text-anchor="middle" dy="5" font-size="13" font-weight="900" fill="#3b3550"></text></g>`).join("");
      el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Cancha con la jugada simulada">
        <rect width="${W}" height="${H}" fill="var(--cancha)"/>
        ${llave(0, c.cv)}${llave(W - 190, c.cl)}
        <rect x="4" y="4" width="${W - 8}" height="${H - 8}" fill="none" stroke="#fff" stroke-width="5" rx="6"/>
        <line x1="${W / 2}" x2="${W / 2}" y1="4" y2="${H - 4}" stroke="#fff" stroke-width="4"/>
        <circle cx="${W / 2}" cy="250" r="60" fill="none" stroke="#fff" stroke-width="4"/>
        ${lado(true)}${lado(false)}
        <g id="marcas"></g>
        ${jugs("L", c.fuerteL)}${jugs("V", c.fuerteV)}
        <circle id="balon" r="11" fill="#f4a261" stroke="#3b3550" stroke-width="2.5" style="transition:transform .55s cubic-bezier(.3,.7,.3,1)" transform="translate(470 250)"/>
      </svg>
      <div class="marcador-cancha"><span class="mv">${esc(g.visita.abrev)} <b id="cv-v">0</b></span><span class="ml">${esc(g.local.abrev)} <b id="cv-l">0</b></span><span id="cv-r">1C 12:00</span></div>
      <div class="letrero" id="letrero"><small>Salto inicial</small>Empieza el partido</div>`;
      this.top = {
        L: g.jugadores.local.map((j, k) => k).sort((a, z) => g.jugadores.local[z].min - g.jugadores.local[a].min).slice(0, 5),
        V: g.jugadores.visita.map((j, k) => k).sort((a, z) => g.jugadores.visita[z].min - g.jugadores.visita[a].min).slice(0, 5),
      };
      ["L", "V"].forEach((ld) => this.top[ld].forEach((idx, k) => {
        const js = g.jugadores[ld === "L" ? "local" : "visita"];
        const ap = (js[idx].corto.split(" ").pop() || "").slice(0, 3);
        el.querySelector(`#j-${ld}-${k} text`).textContent = ap;
      }));
      this.formacion("L", true);
    }
    rnd(a, b) { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); }
    // local ataca el aro derecho; visita el izquierdo
    aro(lado) { return lado === "L" ? [887.5, 250] : [52.5, 250]; }
    punto(lado, tipo, i, k) {
      const [ax, ay] = this.aro(lado), s = lado === "L" ? -1 : 1;
      if (tipo === "libre") return [ax + s * 137, 250];
      const ang = (this.rnd(i, k) - 0.5) * Math.PI * (tipo === 3 ? 0.92 : 0.85);
      const r = tipo === 3 ? 250 + this.rnd(k, i) * 22 : 30 + this.rnd(k + 3, i) * 160;
      return [ax + s * r * Math.cos(ang), Math.max(24, Math.min(476, ay + r * Math.sin(ang)))];
    }
    formacion(of, inicial, tirador) {
      const de = of === "L" ? "V" : "L", [ax] = this.aro(of), s = of === "L" ? -1 : 1;
      const base = [[250, 0], [205, -170], [205, 170], [70, -210], [70, 210]];
      base.forEach(([r, y], k) => {
        const x = ax + s * r, yy = 250 + y;
        this.mover(of, k, x, yy);
        this.mover(de, k, x - s * 38, 250 + y * 0.82);
      });
      if (tirador && !inicial) this.mover(of, tirador.k, tirador.x, tirador.y);
    }
    mover(lado, k, x, y) { const n = this.el.querySelector(`#j-${lado}-${k}`); if (n) n.setAttribute("transform", `translate(${x.toFixed(0)} ${y.toFixed(0)})`); }
    mostrar(p, i, salto) {
      const g = this.g, of = p.eq;
      const ultimo = p.ev[p.ev.length - 1] || ["falta", -1];
      const tiro = p.ev.filter((e) => e[0] === "anota" || e[0] === "falla" || e[0] === "libres").pop();
      let pos = [470, 250], tirador = null;
      if (tiro) {
        const tipo = tiro[0] === "libres" ? "libre" : tiro[2];
        pos = this.punto(of, tipo, i, 1);
        const k = this.top[of].indexOf(tiro[1]);
        if (k >= 0) tirador = { k, x: pos[0], y: pos[1] };
      }
      this.formacion(of, false, tirador);
      const balon = this.el.querySelector("#balon");
      const final = tiro && (tiro[0] === "anota" || (tiro[0] === "libres" && tiro[3] > 0)) ? this.aro(of) : pos;
      balon.setAttribute("transform", `translate(${pos[0].toFixed(0)} ${pos[1].toFixed(0)})`);
      clearTimeout(this.t1);
      if (!salto) this.t1 = setTimeout(() => balon.setAttribute("transform", `translate(${final[0]} ${final[1]})`), 380);
      if (tiro && tiro[0] !== "libres") {
        const marcas = this.el.querySelector("#marcas");
        const col = of === "L" ? this.c.fuerteL : this.c.fuerteV;
        const hecho = tiro[0] === "anota";
        marcas.insertAdjacentHTML("beforeend", hecho
          ? `<circle cx="${pos[0].toFixed(0)}" cy="${pos[1].toFixed(0)}" r="9" fill="${col}" stroke="#3b3550" stroke-width="2" opacity=".9"/>`
          : `<g transform="translate(${pos[0].toFixed(0)} ${pos[1].toFixed(0)})" stroke="#3b3550" stroke-width="3" opacity=".55"><line x1="-7" y1="-7" x2="7" y2="7"/><line x1="-7" y1="7" x2="7" y2="-7"/></g>`);
        while (marcas.childNodes.length > 14) marcas.removeChild(marcas.firstChild);
        [...marcas.childNodes].forEach((n, k, arr) => n.setAttribute("opacity", (0.25 + 0.65 * (k + 1) / arr.length).toFixed(2)));
      }
      this.el.querySelector("#cv-l").textContent = p.m[0];
      this.el.querySelector("#cv-v").textContent = p.m[1];
      this.el.querySelector("#cv-r").textContent = relojTexto(p.s, 1e9);
      const t = textos(g, p);
      const principal = t[t.length - 1] || "";
      const let_ = this.el.querySelector("#letrero");
      let_.style.borderLeftColor = of === "L" ? this.c.fuerteL : this.c.fuerteV;
      const tipoTxt = { anota: "Canasta", falla: "Tiro fallado", libres: "Tiros libres", perdida: "Pérdida", falta: "Falta", reb_def: "Rebote", reb_of: "Rebote ofensivo", reb_equipo: "Rebote" }[ultimo[0]] || "Jugada";
      let_.innerHTML = `<small>${esc(tipoTxt)} · ${esc(of === "L" ? g.local.abrev : g.visita.abrev)}</small>${esc(principal.charAt(0).toUpperCase() + principal.slice(1))}`;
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
    if (h[0] === "p" && h[1] && h[2]) return vistaPartido(h[1], h[2]);
    if (h[0] === "d" && h[1]) return vistaDia(h[1]);
    return vistaDia(null);
  }
  async function revisar() {
    try { await cargarScript("datos/fechas.js"); } catch (e) { /* sin cambios */ }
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
  window.addEventListener("hashchange", ruta);
  ruta();
  setInterval(revisar, 45000);
  void PUNTOS;
})();
