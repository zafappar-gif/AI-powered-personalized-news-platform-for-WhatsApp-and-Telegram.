# Verificación de UVIA News

## Punto de partida

La rama main de GitHub en a2f577d contenía 105 archivos versionados, las skills y sus fuentes, y una aplicación en manchita/index.html. El sitio publicado en e1b4c3d tenía la configuración de hosting y dos archivos estáticos. La página mostraba el título sobre un canvas 2D. El estudio empleaba Three.js r170, OrbitControls y RoomEnvironment desde una CDN. El JavaScript de la aurora superó node --check. Ninguno de los dos árboles contenía scripts de build, lint, pruebas, TypeScript, rutas API, tablas, cuentas de aplicación ni conectores de mensajería. El acceso privado de Sites pertenece al servicio de alojamiento.

## Comprobaciones realizadas

| Control | Resultado |
| --- | --- |
| Build de producción | npm run build empaquetó el estudio con esbuild y produjo dist. Three.js se sirve desde el propio sitio. |
| Análisis estático | npm run lint pasó las reglas ESLint configuradas. TypeScript no corresponde al proyecto. |
| Pruebas del artefacto | npm test pasó las dos pruebas de referencias y empaquetado. |
| Navegación y formularios | Chromium abrió portada, edición, guardadas y estudio. Probó preferencias vacías y válidas, búsqueda por fuente, búsqueda vacía de resultados, lectura, cierre con Escape, guardado, recarga y eliminación. |
| Teclado | Primer Tab en el enlace de salto, retorno de foco al titular al cerrar la nota y retorno al disparador de preferencias con Escape. |
| Responsive | 360, 390, 768, 1024, 1440 y 1920 px. Se verificó el ancho del documento, el lector y el estudio. La hoja de capturas permitió revisar la disposición de los textos, la figura y los controles. |
| Mascota | El estudio creó un canvas WebGL. Los siete controles cambiaron su estado presionado. Dos capturas sucesivas del saludo con movimiento habilitado mostraron fotogramas distintos. |
| Consola | Cero excepciones de página y cero mensajes console.error en los seis recorridos del build. |
| Contraste | Sobre papel, tinta 15,94:1, texto secundario 6,76:1 y foco 6,35:1. |
| Rendimiento | HTML, CSS, JavaScript de edición, póster e imagen planetaria suman 82.362 bytes sin compresión HTTP. El bundle 3D de 507 KiB se solicita al abrir el estudio. No se midieron Core Web Vitals de visitantes reales. |
| Movimiento reducido | Los seis recorridos se ejecutaron con la preferencia de movimiento reducido activada. |
| Integridad de la skill | Se compararon los siete archivos instalados con los bytes del ZIP. |

## Reproducción

Ejecutar npm ci, npm run build, npm run lint y npm test. Para reproducir los seis recorridos, ejecutar python tests/browser_qa.py con Playwright Python instalado y UVIA_CHROMIUM apuntando a un ejecutable de Chromium. La prueba sirve los bytes del build sobre un origen aislado. Las capturas de referencia original se reconstruyeron desde el commit de Sites anterior a los cambios. Las capturas finales se encuentran en docs/qa.

## Alcance

El catálogo reúne cuatro notas con fuentes primarias y fechas. La búsqueda, la selección de temas y la biblioteca personal funcionan en el navegador. El almacenamiento es local. La ingesta automática, las cuentas de lector, la sincronización, el perfil, las notificaciones y los envíos a WhatsApp y Telegram requieren servicios que no están en las fuentes recibidas. No había entornos de prueba para esos flujos. Los recorridos se hicieron en Chromium emulado. No se hizo una prueba con lectores de pantalla, dispositivos físicos ni una nueva autenticación contra el servicio de alojamiento.
