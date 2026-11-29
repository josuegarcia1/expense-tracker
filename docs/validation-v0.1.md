# P01 — Validación inicial V0.1

Código desplegado: 5de65844532711a20f63050ac4a6edf07988dbe8
Deployment: dpl_CoBFp8eyH7yRKCd3WfwsK8VALPaB (READY).
URL: https://expense-tracker-five-cyan-82.vercel.app

Primera creación del proyecto Vercel generó un despliegue de producción; se utiliza únicamente como demo de revisión, no como versión final aceptada. No se añadió al catálogo P00.

## Resultados
- 7/7 pruebas Node de dominio superadas: CRUD y persistencia, entradas inválidas, fallo de escritura, corrupción de datos, categorías y CSV, filtros inclusivos, esquema/duplicados.
- Vite 7.2.2: build correcto; 19 módulos transformados, 1.23 s de compilación, build total 9 s.
- GET /, JS, CSS y tres SVG: HTTP 200 mediante conector Vercel.
- Interfaz implementada con paleta, rejilla, sidebar y motivos botánicos de la referencia; no hay comparación visual renderizada aún.

## Pendientes
- Recuperar package-lock.json generado mediante instalación real y verificar npm ci.
- Revisar en navegador formularios, diálogos, gráficos, navegación, persistencia, exportación y recuperación. No se presume que las pruebas de dominio cubran toda la UI.
- Validar responsive, teclado, foco, contraste, accesibilidad, Lighthouse y fidelidad visual.
- Revisar el enlace de salto al contenido, gestión de foco tras re-render y comportamiento del almacenamiento en múltiples pestañas. No se promete sincronización transaccional.
- Confirmar todos los criterios AC01–AC12 y obtener aprobación antes del cierre y de incorporar P01 a P00.

No se modificó P00 ni otro repositorio. No se añadió backend, autenticación o servicios de pago.
