# P01 — Expense Tracker | Alcance funcional V1.0

Estado: aprobado por el propietario. Fecha: 29 de noviembre de 2026.
Repositorio: josuegarcia1/expense-tracker. Rama principal: master.
P00 cerrado funcionalmente; P01 único proyecto activo.

## 1. Objetivo
Construir una aplicación web funcional de finanzas personales con JavaScript sin framework de interfaz, que permita registrar y analizar ingresos y gastos. Mostrar competencias de lógica de negocio, DOM, eventos, módulos ES, validación, persistencia, visualización de datos, diseño responsive y pruebas. Interfaz en español, CLP como moneda inicial y única en V1.0.

## 2. Usuarios y experiencia
Usuario individual sin cuenta. Aplicación accesible mediante navegador de escritorio, tablet y móvil. Inicio directo al dashboard, registro rápido de movimientos y navegación consistente. Tema claro profesional; identidad y distribución del prototipo seleccionadas y aprobadas; criterios de accesibilidad pendientes de implementación y prueba. No usar datos financieros reales en las demos. Estado inicial vacío con explicación y opción explícita de cargar datos simulados.

## 3. Módulos y alcance

| ID | Módulo | Funcionalidades |
|---|---|---|
| M01 | Dashboard | Balance del periodo, ingresos, gastos, movimientos recientes y acceso a nuevo movimiento. Periodo inicial: mes calendario actual. |
| M02 | Movimientos | Crear, listar, editar y eliminar ingresos/gastos. Campos: tipo, monto, fecha, categoría, descripción opcional. Confirmación de eliminación. |
| M03 | Categorías | Categorías iniciales por tipo; crear, renombrar y eliminar categorías personalizadas sin movimientos asociados. Conservar referencias válidas. |
| M04 | Filtros | Fecha inicial/final inclusive, categoría, tipo, búsqueda de descripción y limpiar filtros. |
| M05 | Estadísticas | Distribución de gastos por categoría y evolución mensual de ingresos/gastos; Chart.js, alternativa textual y estado vacío. |
| M06 | Persistencia | LocalStorage versionado, carga, escritura y validación de datos, recuperación segura ante datos inválidos y comunicación de errores de almacenamiento. |
| M07 | Exportación | CSV de movimientos filtrados o de todo el historial por elección explícita. Fechas ISO, CLP, UTF-8 con BOM, escape de comillas y mitigación de fórmulas en campos de texto. |
| M08 | Configuración | Preferencias básicas de visualización, información de moneda CLP, carga de ejemplo bajo confirmación y eliminación de datos con confirmación explícita. |

## 4. Reglas de negocio
- Montos CLP positivos, enteros, dentro de rango seguro de JavaScript; signo derivado del tipo, nunca del monto ingresado. Validar también límites de sumas; no aceptar NaN, Infinity, cero, negativos ni fracciones.
- Balance = ingresos − gastos; se permiten saldos negativos. Totales calculados exclusivamente a partir del conjunto correspondiente al periodo/filtro indicado.
- Fecha de movimiento en formato YYYY-MM-DD, tratada como día calendario local, sin desplazamientos UTC. No aceptar fechas inválidas. Se permiten fechas futuras con carácter de registro, sin proyección.
- IDs únicos estables; categoría debe corresponder al tipo. Al editar el tipo, exigir selección de categoría compatible.
- No eliminar categorías utilizadas ni generar transacciones huérfanas.
- Datos ficticios identificados en Configuración y confirmación de importación, sin banners de prueba en vistas operativas; cargar ejemplo solo con confirmación y sin duplicación o sustitución silenciosa de registros existentes.
- Mostrar CLP con Intl.NumberFormat es-CL. No conversión, cotizaciones, multimoneda ni cambio de unidad de importes en esta versión.
- Mostrar descripciones de usuario como texto, sin HTML ejecutable.
- LocalStorage no es copia de seguridad ni almacenamiento cifrado; no almacenar claves, tarjetas, credenciales o datos bancarios. No prometer sincronización entre dispositivos.
- No persistir un cambio si falla su escritura sin informar al usuario. No sobrescribir datos inválidos de manera silenciosa.
- CSV: exportar importes como enteros con columna moneda CLP, tipo explícito y fecha ISO. Escapar delimitadores, comillas y saltos; neutralizar campos de texto con posibles prefijos de fórmula.

## 5. Stack propuesto
HTML5 semántico, CSS3, JavaScript ES Modules, Vite, Chart.js, LocalStorage. Git/GitHub y Vercel para despliegue estático. Node.js 22.x sujeto a compatibilidad con las versiones elegidas; versiones exactas y lockfile se definirán y validarán durante arquitectura. Sin React, servidor, API externa, base de datos, autenticación, IA integrada ni servicios de pago.

## 6. Arquitectura preliminar
src/features/{dashboard,transactions,categories,filters,statistics,export,settings}; src/core/storage; src/shared/{components,styles,utils}; src/main.js; tests/; docs/. Mantener una única fuente de verdad y separar reglas puras, persistencia y representación DOM. Evitar capas o dependencias innecesarias. Decisiones técnicas detalladas pendientes de aprobación en la etapa de arquitectura.

## 7. Fuera de alcance
Integraciones bancarias, pagos, datos de terceros, multiusuario, sincronización, nube, login, presupuestos avanzados, inversiones, asesoría financiera, recurrencias automáticas, notificaciones push, PWA instalable, IA dentro de la aplicación.

## 8. Criterios de aceptación
- AC01: crear ingreso de CLP 100.000 y gasto de CLP 35.000, mostrar balance CLP 65.000 en el mismo periodo.
- AC02: editar gasto a CLP 40.000, balance CLP 60.000; eliminar tras confirmar, balance CLP 100.000.
- AC03: impedir monto no válido, fecha inválida y categoría incompatible; no guardar registros inválidos.
- AC04: filtros por fechas inclusivas, tipo y categoría, búsqueda y reset; cálculos y gráficos corresponden al periodo indicado.
- AC05: recargar navegador y conservar registros válidos; gestionar fallos de escritura y corrupción sin pérdida silenciosa.
- AC06: crear/renombrar categorías; impedir borrado de una usada.
- AC07: CSV completo o filtrado, importes y fechas correctos, texto con comillas y prefijos de fórmula tratado de forma segura.
- AC08: gráficos y vistas vacías comprensibles; alternativas textuales disponibles.
- AC09: teclado, foco visible, etiquetas de formulario, contraste objetivo WCAG AA, responsive sin desbordamiento en 375, 768 y 1440 px; pruebas de navegador reales pendientes de implementación.
- AC10: carga y borrado de ejemplo explícitos; sin datos financieros reales incorporados.
- AC11: build reproducible mediante npm ci, pruebas de lógica y persistencia, despliegue estático verificable y README con instrucciones.
- AC12: aprobación visual antes de implementar y revisión final antes de incorporar al catálogo de P00.

## 9. Orden de trabajo
1. Repositorio — verificado.
2. Alcance — V1.0 aprobado.
3. Diseño UX/UI — referencia seleccionada y aprobada; véase docs/design-v1.md.
4. Arquitectura técnica — especificación y dependencias.
5. Implementación por módulos.
6. Pruebas.
7. Despliegue.
8. Documentación.
9. Cierre e incorporación al portafolio.

No se ha comenzado la programación. No se modificará P00, ni se abrirán otros proyectos durante P01.
