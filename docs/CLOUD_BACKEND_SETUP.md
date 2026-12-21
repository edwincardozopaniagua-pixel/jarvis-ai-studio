# Fase 2 — backend en la nube

Esta carpeta contiene el primer backend para Cloudflare Workers. El navegador Android será solo el panel; las claves permanecen en el servidor.

## Qué incluye

- `GET /health`: prueba pública de disponibilidad.
- `POST /api/videos`: valida el texto y envía un trabajo a la cola de fal.
- `GET /api/videos/{request_id}`: consulta el estado y recupera el resultado.
- Token de acceso obligatorio para las rutas privadas.
- La clave de fal se lee desde un secreto del Worker; nunca se envía al navegador.

## Antes de activar generación real

1. Crear una cuenta Cloudflare y un Worker llamado `jarvis-ai-studio-api`.
2. Desplegar el contenido de esta carpeta desde el editor web de Cloudflare Workers o mediante Wrangler.
3. Añadir los secretos `JARVIS_ACCESS_TOKEN` y `FAL_KEY` desde Settings → Variables and Secrets. No pegarlos en GitHub ni en el código.
4. Definir `FAL_MODEL_ID` como variable de texto con un modelo text-to-video compatible con el campo `prompt` y, opcionalmente, `duration` y `generate_audio`.
5. Probar primero `/health`. Después conectar el frontend usando la URL del Worker y un token privado.

## Costos y límites

Cloudflare Workers tiene un nivel gratuito con límites; revisa sus límites vigentes antes de publicar. El proveedor de vídeo cobra por generación y el precio depende del modelo, duración y opciones. No se debe activar una generación real sin que el usuario revise el costo y confirme el gasto.

Referencias oficiales:
- Cloudflare Workers: https://developers.cloudflare.com/workers/
- Precios y límites: https://developers.cloudflare.com/workers/platform/pricing/
- fal Quick Start: https://fal.ai/docs/documentation/quickstart
- fal precios: https://fal.ai/docs/documentation/model-apis/pricing

## Seguridad y límites de esta primera versión

Este backend es una base técnica para una instancia personal. El token compartido no sustituye un sistema completo de cuentas multiusuario, pagos, cuotas o recuperación de cuenta. Antes de ofrecerlo públicamente habrá que añadir autenticación individual, límites de gasto, registro de trabajos y almacenamiento duradero.
