# Jarvis AI Studio

Proyecto para crear un estudio de IA accesible desde Android, con procesamiento pesado en la nube y una interfaz web instalable (PWA).

## Estado actual

**Fase 0 — base móvil:** interfaz inicial estática. Todavía no genera vídeos ni llama a modelos de IA. No introduzcas claves API en el navegador.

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

## Seguridad

No guardes tokens, contraseñas ni claves API en archivos públicos, JavaScript del navegador o commits. Las claves deberán residir en el backend como variables secretas.

## Próximo paso

Elegir y configurar un proveedor de backend y un proveedor de generación de vídeo. Hasta entonces, el botón de demostración solo valida la entrada y muestra el estado de conexión pendiente.
