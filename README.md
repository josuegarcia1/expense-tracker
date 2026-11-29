# Expense Tracker

P01 — Aplicación web de control de gastos personales.

HTML5, CSS3, JavaScript ES Modules, Vite, Chart.js y LocalStorage. Moneda CLP. Sin backend ni cuenta.

## Estado
Alcance, diseño y arquitectura aprobados. V0.2 desplegada para revisión. Diseño inicial aceptado por el propietario; diez pruebas de dominio superadas, lockfile real y npm ci verificados, auditoría npm sin vulnerabilidades reportadas. Pendientes: pruebas interactivas, responsive, accesibilidad y Lighthouse. No se declara finalizada.

[Demo de desarrollo](https://expense-tracker-five-cyan-82.vercel.app)

## Criterio UX
La experiencia operativa debe ser la de una aplicación real, incluso con un historial de ejemplo. La procedencia se informa en Configuración, sin etiquetas de prueba en dashboard o movimientos. Escala móvil fija solicitada por el propietario: controles de 16 px y bloqueo previsto de pellizco, doble toque y zoom de foco dentro de la app; validación iOS pendiente. Esta decisión limita la ampliación accesible.

## Desarrollo local
Node.js 22 (>=22.12). Dependencias fijadas en package-lock.json; usar npm ci.
```sh
npm ci
npm run dev
npm test
npm run build
```

## Documentación
- [Alcance](docs/scope-v1.md)
- [Diseño](docs/design-v1.md)
- [Arquitectura](docs/architecture-v1.md)
- [Validación inicial V0.1](docs/validation-v0.1.md)
- [Consolidación V0.2](docs/validation-v0.2.md)

MIT.
