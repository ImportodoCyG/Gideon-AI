# GIDEON — Red Protocol · Prototype 0.1

Prototipo responsive web/PWA para GitHub Pages.

Incluye interfaz rojo neón/amarillo eléctrico, holograma generativo Canvas, estados visuales idle/listening/thinking/speaking, bienvenida dinámica, navegación flotante, frases, chat de demostración, reloj, ajustes locales y Service Worker.

## Publicar
1. Descomprimí el ZIP.
2. Subí el contenido de esta carpeta a la raíz de `ImportodoCyG/Gideon-AI`.
3. GitHub → Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
4. Esperá la publicación. URL esperada: https://importodocyg.github.io/Gideon-AI/

## Android
Abrí la URL con Chrome y elegí Instalar aplicación / Añadir a pantalla principal.

## Actualizar
Subí los archivos actualizados. Para renovar la caché offline, cambiá el identificador `gideon-v010` en `service-worker.js`.

## Límites
El chat aún no tiene IA conectada; tampoco hay reconocimiento de voz ni wake word. No publiques API keys privadas en JavaScript. El APK generado con PWABuilder puede requerir Digital Asset Links y configuración adicional.
