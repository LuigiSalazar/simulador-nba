// Service worker de SimuHoop (antes "Simulador NBA"): solo notificaciones (no guarda páginas en caché).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: "SimuHoop", body: event.data ? event.data.text() : "" };
  }
  const n = data.notification || {}; // formato declarativo de Apple (iPhone): por si llega solo ese
  const titulo = data.title || n.title || "SimuHoop";
  const opciones = {
    body: data.body || n.body || "",
    icon: data.icon || "simuhoop-192.png", // logo del equipo del pick (spread) o el ícono de la página
    badge: "simuhoop-aviso.png", // silueta blanca para la barra de Android
    tag: data.tag || n.tag || undefined, // cada pick trae su propia etiqueta: no se reemplazan entre sí
    timestamp: Date.now(),
    data: { url: data.url || n.navigate || "./" },
  };
  // si el logo no carga, el aviso sale igual con el ícono de la página (siempre se muestra)
  event.waitUntil(
    self.registration.showNotification(titulo, opciones)
      .catch(() => self.registration.showNotification(titulo, { ...opciones, icon: "simuhoop-192.png" })),
  );
});

// Si el navegador cambia la suscripción por su cuenta (pasa poco, pero pasa), se guarda la nueva en el mini servidor
// de avisos; si no, los avisos dejarían de llegar a este celular sin que nadie se diera cuenta.
const VAPID_PUBLICA = "BIL-IdZYunH2XOUjhtUiQXPsObovGOdTnBaWJqR6j3TtF333WhKEZSwFe_uMOIkTMI4miheWIfs8IZB531A9JL0";
const API_AVISOS = "https://simulador-avisos.vercel.app/api/suscribir";
function b64ABytes(b64) {
  const raw = atob((b64 + "=".repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (ch) => ch.charCodeAt(0));
}
self.addEventListener("pushsubscriptionchange", (event) => {
  event.waitUntil((async () => {
    const nueva = event.newSubscription
      || await self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ABytes(VAPID_PUBLICA) });
    await fetch(API_AVISOS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subscription: nueva.toJSON() }) });
  })().catch(() => {}));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((wins) => {
      for (const w of wins) {
        if ("focus" in w) {
          w.navigate(url);
          return w.focus();
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});
