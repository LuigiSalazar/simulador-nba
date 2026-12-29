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
  const titulo = data.title || "SimuHoop";
  const opciones = {
    body: data.body || "",
    icon: data.icon || "simuhoop-192.png", // logo del equipo del pick (spread) o el ícono de la página
    badge: "simuhoop-aviso.png", // silueta blanca para la barra de Android
    tag: data.tag || undefined, // cada pick trae su propia etiqueta: no se reemplazan entre sí
    timestamp: Date.now(),
    data: { url: data.url || "./" },
  };
  // si el logo no carga, el aviso sale igual con el ícono de la página (siempre se muestra)
  event.waitUntil(
    self.registration.showNotification(titulo, opciones)
      .catch(() => self.registration.showNotification(titulo, { ...opciones, icon: "simuhoop-192.png" })),
  );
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
