# Expense Tracker

Aplicación web de finanzas personales para registrar, organizar y analizar ingresos y gastos en pesos chilenos (CLP). P01 del portafolio de desarrollo de software.

[Aplicación en producción](https://expense-tracker-five-cyan-82.vercel.app)

![Dashboard en escritorio, captura Chromium con historial ficticio](docs/screenshots/dashboard-desktop.jpg)

[Captura móvil de la auditoría (375 px)](docs/screenshots/dashboard-mobile.jpg)

## Funcionalidades
- Registro, edición y eliminación confirmada de movimientos; categorías personalizables.
- Balance por periodo, filtros, gráficos Chart.js y alternativas textuales.
- Persistencia local, recuperación explícita de datos corruptos con descarga de respaldo.
- Exportación CSV completa o filtrada y protección contra fórmulas en campos de texto.
- Interfaz responsive; los datos se almacenan en el navegador, sin cuenta ni backend.

## Stack y arquitectura
HTML5 semántico, CSS3, JavaScript ES Modules, Vite 7.3.7, Chart.js 4.5.1, LocalStorage y Node.js 22.x. Organización por funcionalidades: dominio/estado y almacenamiento separados de las vistas y selectores. Despliegue estático en Vercel.

## Ejecutar localmente
```sh
npm ci
npm run dev
npm test
npm run build
```
Para reproducir las pruebas de navegador y Lighthouse en Linux, consultar [QA](qa/README.md). Las dependencias de auditoría no forman parte de la aplicación de producción.

## Calidad y estado
V1.0 — cerrado funcionalmente y aceptado por el propietario el 30 de noviembre de 2026. La entrega corresponde a la compilación funcional V0.2 validada, sin cambios de código. 12/12 pruebas Node; flujos Playwright y 18 combinaciones de rutas/anchos superados, incluidos teclado básico y recuperación de datos. Auditoría npm de producción: 0 vulnerabilidades reportadas. Axe identificó el bloqueo de zoom como único tipo de infracción en los casos analizados; no se declara conformidad WCAG. Lighthouse: accesibilidad 94, buenas prácticas 100 y SEO 100, rendimiento no reproducible en el entorno de build. Pendientes de mantenimiento aceptados: validación Safari real y medición de rendimiento reproducible.

## Privacidad y experiencia
No hay sincronización ni almacenamiento remoto de movimientos. El almacenamiento local no es copia de seguridad. El usuario puede importar un historial ficticio explícitamente desde Configuración, sin etiquetas de prueba en las vistas operativas. La escala móvil fija fue solicitada por el propietario y limita la ampliación accesible.

## Documentación
- [Alcance funcional](docs/scope-v1.md)
- [Diseño UX/UI](docs/design-v1.md)
- [Arquitectura](docs/architecture-v1.md)
- [Validación inicial](docs/validation-v0.1.md)
- [Consolidación](docs/validation-v0.2.md)
- [Aceptación funcional](docs/acceptance-v0.2.md)
- [Auditoría final](docs/quality-final-v0.2.md)
- [Acta de cierre V1.0](docs/closure-v1.md)

MIT.
