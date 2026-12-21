# Jarvis AI Studio

Proyecto para crear un estudio de IA accesible desde Android, con procesamiento pesado en la nube y una interfaz web instalable (PWA).

## Estado actual

**Fase 1 — interfaz publicada:** PWA estática disponible en GitHub Pages. **Fase 2 — base backend:** Worker de Cloudflare y rutas protegidas preparados; aún falta desplegarlo y configurar las claves de forma segura. La generación real no está activa.

## Objetivos

- Interfaz sencilla para teléfonos Android.
- Backend en la nube para tareas de IA y generación de vídeo.
- Cola de trabajos, progreso y descarga de resultados.
- Gestión segura de claves y límites de uso.
- Integración gradual de módulos adicionales (incluidos los materiales de OpenJarvis que el usuario comparta).

## Probar en Android

Abre `index.html` desde un alojamiento web estático con HTTPS. Para instalarla como aplicación, el sitio debe servirse por HTTPS y ofrecer el manifiesto PWA. Abrir el archivo localmente permite revisar la interfaz, pero no habilita todas las funciones PWA.

## Estructura

- `index.html`: pantalla principal.
- `styles.css`: diseño adaptable a móviles.
- `app.js`: interacciones locales de demostración.
- `manifest.webmanifest`: metadatos de instalación.
- `service-worker.js`: caché básica de la interfaz.
- `docs/ARCHITECTURE.md`: arquitectura y siguientes pasos.
- `backend/worker.js`: API en la nube para salud, envío y consulta de trabajos.
- `backend/wrangler.toml`: configuración inicial de Cloudflare Workers.
- `docs/CLOUD_BACKEND_SETUP.md`: guía para activar el backend.

## Seguridad

No guardes tokens, contraseñas ni claves API en archivos públicos, JavaScript del navegador o commits. Las claves deberán residir en el backend como variables secretas.

## Próximo paso

Desplegar el Worker, configurar secretos y elegir un modelo text-to-video compatible. La generación puede tener costo por segundo o por salida; no se ejecutará sin revisar el precio y confirmar.
