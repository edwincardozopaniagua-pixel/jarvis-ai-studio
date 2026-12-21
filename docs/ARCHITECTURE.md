# Arquitectura propuesta

## Principio

Android será el panel de control; el trabajo pesado se ejecutará en la nube. El teléfono no debe descargar modelos grandes ni almacenar secretos.

## Componentes

1. **PWA móvil:** interfaz adaptable, instalable desde el navegador cuando esté publicada por HTTPS.
2. **API backend:** autentica usuarios, valida solicitudes y mantiene las claves de proveedores fuera del cliente.
3. **Cola de trabajos:** registra tareas largas, estados y errores; evita mantener una petición HTTP abierta durante toda la generación.
4. **Adaptador de vídeo:** integra un proveedor elegido después de revisar precio, disponibilidad, límites y condiciones.
5. **Almacenamiento:** conserva resultados con enlaces temporales y permisos.
6. **Base de datos:** usuarios, proyectos, tareas y consumo.

## Flujo previsto

Android -> API autenticada -> cola -> proveedor de vídeo -> almacenamiento -> estado/descarga en Android.

## Riesgos y decisiones pendientes

- Costos variables por generación y almacenamiento.
- Proveedores pueden exigir tarjeta, tener restricciones regionales o cambiar sus APIs.
- No publicar claves API en el frontend ni en GitHub.
- Añadir límites de uso, autenticación, validación de archivos y protección contra abuso antes de abrir el servicio.
- Definir proveedor de nube y proveedor de vídeo antes de implementar la generación real.

## Fases

- [x] Interfaz móvil estática.
- [x] Manifiesto PWA y caché básica.
- [ ] Publicación HTTPS y prueba en Android.
- [x] Base del backend seguro para Cloudflare Workers y token de acceso.
- [ ] Desplegar Worker y configurar secretos.
- [ ] Cola de tareas y almacenamiento.
- [ ] Integración de generación de vídeo.
- [ ] Historial, descargas, cuotas y monitoreo.
