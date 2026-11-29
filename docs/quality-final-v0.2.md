# P01 — Auditoría final V0.2

Fecha: 29 de noviembre de 2026. Producción funcional: d43edf0259ce343eee7aa14f856d93a6595592e4, deployment dpl_EeKLaqstEFpEtoSvkfwVhHt9wzAC. El propietario aprobó la revisión visual y los flujos principales. No se cambió el código funcional ni se desplegó una nueva producción durante esta auditoría.

## Pruebas
- Preview QA inicial dpl_4tYWpnm25UQWM6EtAwRwRMWLcShp y repetición dpl_2X4QszsCALCcvAtovenHQYkr5bRg, READY. Se reprodujeron los hashes de los bundles funcionales de producción.
- 12/12 pruebas Node, flujos AC01–AC08 y AC10 confirmados nuevamente, con almacenamiento aislado.
- 18 combinaciones: seis rutas (dashboard, movimientos, categorías, estadísticas, exportar, configuración) por 375, 768 y 1440 px. Sin desbordamiento horizontal, controles fuera del viewport ni H1 duplicados.
- Dashboard adicional: 320, 375, 390, 768, 1024 y 1440 px; sin solapamiento de fecha y categoría en móvil.
- Teclado: enlace de salto al contenido, apertura de diálogo con Enter, Escape y restauración del foco.
- Recuperación: se conservó el dato corrupto original, descarga del contenido exacto antes de reiniciar, recuperación a historial vacío. Sin errores JS durante el flujo.
- Axe: 12 auditorías (seis rutas por 375 y 1440 px); en todas, única regla con infracción meta-viewport (bloqueo de zoom solicitado). No equivale a conformidad WCAG integral.

## Lighthouse
Medición de laboratorio con servidor estático local en build de Vercel y Chromium. No corresponde a datos de campo ni a medición directa del dominio público.
| Ejecución | Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---|---:|---:|---:|---:|
| Primera | Móvil | 97 | 94 | 100 | 100 |
| Primera | Escritorio (configuración personalizada con simulación de red por defecto) | 75 | 94 | 100 | 100 |
| Segunda | Móvil | 0 | 94 | 100 | 100 |
| Segunda | Escritorio (preset oficial) | 0 | 94 | 100 | 100 |

La segunda ejecución produjo puntuaciones de rendimiento 0 inconsistentes con la primera, sin runtimeError reportado. No se ha aislado su causa; no se declara un resultado de rendimiento reproducible. La primera medición móvil informó FCP 2.1 s y LCP 2.3 s. Los informes compactos están en docs/evidence. Compresión y caché del servidor local no equivalen a CDN de producción. La limitación meta-viewport explica la infracción de accesibilidad observada. No se retira el bloqueo de zoom sin autorización.

## Capturas
Capturas JPEG del navegador real (Chromium Linux) con 42 movimientos ficticios importados explícitamente, no prototipos generados.
- dashboard-desktop.jpg: 1440x900, 112402 bytes, SHA256 informado por el generador 02bb39168e881cf473122510aa78b2551a2accabcc241e5db792beb233dcbcd8.
- dashboard-mobile.jpg: 375x900, 44987 bytes, SHA256 informado por el generador b79892d32e7de87a616c4947e15f2ec60c7f7fe55871ddce89bf25269f29643a. Incluye notificación transitoria de operación completada.
- Se comprobó la longitud del contenido base64 y su cabecera JPEG. Las fuentes y fecha nativa pueden diferir por sistema operativo; no son capturas Safari iOS.

## Pendientes y decisión de cierre
Validación Safari real del zoom, formularios y layout; medición Lighthouse reproducible con entorno adecuado, limitación de ampliación accesible documentada. El propietario puede aceptar el cierre funcional con estos pendientes como mantenimiento. No declarar cierre V1.0 o incorporación a P00 sin registrar esa aceptación. P00 no modificado.
