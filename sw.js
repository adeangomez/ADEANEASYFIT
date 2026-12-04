// Service worker de ADEANEASYFIT: SOLO muestra los recordatorios de entreno
// (notificaciones push). No guarda la web en caché a propósito, para que
// siempre se cargue la última versión de la app.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title || "ADEANEASYFIT", {
    body: d.body || "",
    icon: "assets/icon-192.png",
    tag: d.tag || "recordatorio",
    data: { url: "./" },
  }));
});

// Al tocar el aviso se abre la app (o se trae al frente si ya está abierta).
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((ventanas) => {
    for (const v of ventanas) { if ("focus" in v) return v.focus(); }
    return self.clients.openWindow("./");
  }));
});
