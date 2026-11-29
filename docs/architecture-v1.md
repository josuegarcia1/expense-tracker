# P01 — Arquitectura técnica V1.0

Estado: aprobado por el propietario el 29 de noviembre de 2026. Implementación iniciada.

## Stack
HTML5 semántico, CSS3, JavaScript ES Modules, Vite (build estático), Chart.js, Web Storage API, Intl y APIs nativas del navegador. Node.js 22.x compatible con las versiones por seleccionar. npm lockfile generado con instalación real. Node test runner para pruebas de reglas puras y persistencia con adaptador simulado. Sin React, backend, router externo, base de datos ni IA en la app.

## Estructura
- index.html: shell, navegación y punto de montaje.
- src/main.js: inicialización, coordinación y navegación por hash.
- src/features/dashboard: resumen y composición.
- src/features/transactions: validación, CRUD, formularios y listas.
- src/features/categories: catálogo por tipo y restricciones.
- src/features/filters: rangos, búsqueda y selección.
- src/features/statistics: agregaciones y adaptador de gráficos.
- src/features/export: CSV puro y descarga.
- src/features/settings: preferencias, ejemplo y borrado.
- src/core/storage: esquema, adaptador LocalStorage, lectura/escritura y manejo de errores.
- src/core/state: único estado de dominio, acciones y suscripción simple.
- src/shared/components: navegación, diálogos y mensajes reutilizables.
- src/shared/styles: tokens, layout, componentes, responsive.
- src/shared/utils: fechas locales, moneda y utilidades pequeñas.
- tests: pruebas Node del dominio, filtros, CSV y persistencia.
- docs: documentación y criterios de aceptación.

## Modelo
Transaction: id, type (income/expense), amount (entero positivo CLP), date (YYYY-MM-DD), categoryId, description (opcional), createdAt, updatedAt.
Category: id, type, name, color (token de paleta validado), isDefault.
Settings: moneda fija CLP, preferencias de visualización y marcador de datos de ejemplo.
Persistencia bajo una clave versionada, envelope {schemaVersion, transactions, categories, settings}. Filtros y vista activa como estado de interfaz separado. Identificadores crypto.randomUUID cuando disponible; comprobar duplicados.
Validar integridad referencial, fechas calendario, importes, sumas seguras y esquema completo al cargar o modificar. Rechazar cambios inválidos.

## Flujo
Evento de usuario -> acción -> validación de dominio -> candidato de estado -> persistir -> publicar estado y renderizar. Si guardar falla, mantener estado anterior e informar. Si la lectura falla por corrupción, no sobrescribir; ofrecer recuperación explícita y preservación del original para respaldo. Escuchar cambios de storage entre pestañas y evitar prometer sincronización transaccional.
Los selectores puros generan balances, categorías, series mensuales y movimientos filtrados. Dashboard y estadísticas consumen los mismos selectores. Chart.js se actualiza o destruye al cambiar vista. No duplicar datos de dominio en el DOM.

## Seguridad y privacidad
textContent para texto ingresado por usuario; no interpolar HTML de entradas. Validar colores e IDs. Sin secretos, credenciales o información bancaria. CSV con escape y neutralización de fórmula para texto; fechas y montos canónicos. Descargar mediante Blob y revocar URL temporal. Confirmación explícita de borrado y carga de datos simulados.

## Orden de construcción
F01: shell, tokens visuales y navegación.
F02: modelo, validación, almacenamiento y estado.
F03: categorías y movimientos CRUD.
F04: filtros y resumen/dashboard.
F05: estadísticas y gráficos.
F06: CSV y configuración.
F07: pruebas, responsive, accesibilidad, documentación y despliegue.
Versiones exactas de paquetes y configuración de Vercel pendientes de verificación durante implementación. No desplegar ni publicar P01 como finalizado hasta aprobar criterios AC01–AC12 del alcance.
