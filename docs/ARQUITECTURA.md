# Arquitectura de ADEANEASYFIT

```
index.html     App del cliente: estructura y estilos
app.js         Código de la app del cliente
admin.html     Panel del administrador / entrenador: estructura y estilos
admin.js       Código del panel
manifest.webmanifest  Nombre e iconos para "Añadir a pantalla de inicio"
sw.js          Service worker: solo muestra los recordatorios (sin caché)
assets/        Iconos, banner y fotos de la biblioteca de ejercicios (assets/ejercicios)
worker.js      API en Cloudflare Workers (cuentas, datos, IA, emails)
wrangler.toml  Configuración del Worker (base de datos KV, IA y tarea diaria)
scripts/       Herramientas para trabajar en local
tests/         Pruebas automáticas del worker
docs/          Documentación
```

## Cómo encaja todo

| Pieza | Dónde vive | Para qué |
| --- | --- | --- |
| App y panel | GitHub Pages (`https://adeangomez.github.io/ADEANEASYFIT/`) | Páginas estáticas; la ruta distingue mayúsculas |
| API | Cloudflare Worker `adeanfit-api` | Sesiones, datos de cada usuario, rutinas con IA, informes por email |
| Datos | Cloudflare KV (`ADEANFIT_KV`) | Usuarios, rutinas, sesiones, sugerencias y suscripciones a recordatorios |
| Recordatorios | Web Push (Google, Apple, Mozilla) | Avisos de entreno, gratis y sin librerías |
| IA | Cloudflare Workers AI | Generar rutinas y analizar progreso |
| Emails | Resend | Informes de progreso (periódicos y bajo demanda) |
| Gráficas de los emails | quickchart.io | Imágenes de las gráficas |

## Datos de cada usuario

`data:<usuario>` guarda `{ profile, plans, activePlanId, state, _rev }`:

- `profile`: peso, altura, experiencia, historial de peso, foto, preferencia de email y `consents` (aceptación de los textos legales con su versión).
- `plans`: rutinas con días y ejercicios.
- `state.sessions`: sesiones guardadas (`exercises → sets → kg y reps`), con `startedAt` y `durationSec` cuando se midió la duración del entrenamiento.
- `_rev`: número de revisión para detectar cambios hechos desde otro dispositivo.

## Los dos puntos de entrada de la API que más se usan

- `GET/PUT /data`: carga y guarda los datos del usuario con sesión iniciada.
- `POST /send-report-email` y `POST /admin/send-report-email`: informe de un día de rutina o de un ejercicio.
- `POST /admin/send-client-excel`: Excel (.xlsx) con las marcas de un cliente, enviado como adjunto. El worker lo construye sin librerías (un .xlsx es un ZIP de XML) y descarga el gráfico general de cada sesión de quickchart.io. Se envía un mes desde un día base (`startDate`, en hora de España): así el trabajo por ejecución queda acotado (máx. ~31 hojas y 40 gráficos), dentro de los límites de peticiones y de CPU del plan gratuito de Cloudflare.

## Textos legales

Están dentro de `index.html` (`LEGAL_DOCS`). Al cambiar su contenido se sube `LEGAL_VERSION` y todos los usuarios vuelven a aceptarlos antes de entrar.

## Recordatorios de entreno (notificaciones push)

- El cliente los activa en *Tu cuenta → 🔔 Recordatorios de entreno*: días (L-D) y hora (06:00-23:00, hora de España). Están apagados por defecto.
- `pushsub:<usuario>` guarda las suscripciones de sus móviles (máx. 5), sus preferencias, el último mensaje de cada tipo (para no repetirlo) y el día del último aviso. Solo se aceptan direcciones de los servicios de push de los navegadores (Google, Apple, Mozilla, Microsoft).
- `config:vapid`: claves VAPID. Las genera el Worker la primera vez; no hay que configurar nada. Si se borran, los móviles tendrían que volver a activar los recordatorios.
- La tarea programada corre **cada hora** (`0 * * * *`): a las 08:00 UTC manda los emails de progreso como antes y, cada hora, los recordatorios a quien le toque:
  - **Entreno**: en sus días y a su hora, con el nombre del día de la rutina que toca. No se manda si ya ha entrenado hoy.
  - **Vuelta**: a los 3 días de la última sesión, a su hora (aunque no sea día de entreno).
- **Rutina nueva**: al crear o copiar una rutina desde el panel, aviso inmediato.
- **Semana completada**: lo muestra la propia app al guardar el último entreno de la semana (lunes a domingo).
- Los textos son los de Coachea, con emojis y **sin kilos ni datos de salud** (se ven con el móvil bloqueado).
- iPhone: solo funciona con la app añadida a la pantalla de inicio (iOS 16.4 o posterior).
- Plan gratuito de Cloudflare: 10 ms de CPU por ejecución de la tarea. Cada aviso cifrado gasta poco, pero si algún día muchos clientes eligen la misma hora y aparecen errores *exceeded CPU* en los registros, habría que repartir los envíos.

