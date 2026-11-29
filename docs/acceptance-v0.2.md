# P01 — Aceptación funcional V0.2

Fecha: 29/11/2026. Código evaluado: d43edf0259ce343eee7aa14f856d93a6595592e4.
Preview QA dpl_EtM6LLd69M45UYBYDN7PUGCJfamc READY.
Producción dpl_EeKLaqstEFpEtoSvkfwVhHt9wzAC READY.
URL: https://expense-tracker-five-cyan-82.vercel.app.

## Evidencia
12/12 pruebas Node; build Vite 7.3.7. Producción npm audit: 0 vulnerabilidades reportadas. Pruebas Chromium mediante Playwright en entorno de compilación aislado con almacenamiento nuevo y servidor local sirviendo dist. Los archivos CSS y JS coinciden con los hashes de la compilación de producción según HTTP autenticado. No se usó información financiera personal.

- AC01: ingreso 100.000, gasto 35.000, balance 65.000.
- AC02: editar gasto a 40.000, balance 60.000, cancelar borrado conserva registro, confirmar borrado devuelve balance 100.000.
- AC03: monto cero rechazado en navegador; fecha, categoría y otros montos inválidos cubiertos por pruebas Node.
- AC04: filtro de tipo, búsqueda y limpiar filtros en navegador; inclusividad de fechas cubierta por Node. La primera corrida detectó una discrepancia de sincronización entre navegación y aserción; se reforzaron la espera por encabezado correcto y eventos change de selectores. La causa exacta no se aisló independientemente.
- AC05: persistencia al recargar en Chromium; fallo de escritura y corrupción cubiertos por Node. Recuperación mediante descarga no comprobada en navegador.
- AC06: alta y renombrado de categoría, restricción de eliminación de categoría en uso en navegador.
- AC07: descarga CSV completa y filtrada y contenido esperado en Chromium, neutralización de fórmula en Node.
- AC08: dos gráficos presentes, leyenda y alternativa textual visibles.
- AC09 parcial: dashboard con datos de ejemplo en 320, 375, 390, 768, 1024 y 1440 px, sin overflow horizontal ni campos fuera de sus contenedores, sin solapamiento fecha/categoría en móvil, jerarquía H1 superior a H2 y marca, sin errores JS registrados. No es prueba integral de todas las pantallas ni Safari iOS real.
- AC10: borrado confirmado e importación explícita de 42 movimientos ficticios.
- AC11: npm ci, compilación, documentación y despliegue operativo.
- AC12: diseño revisado favorablemente por propietario; aceptación final pendiente.

## Pendientes de cierre
Prueba Safari/iPhone del zoom, selector nativo y diseño. Auditoría de teclado, contraste y accesibilidad; zoom bloqueado por instrucción expresa del propietario, limitación de accesibilidad. Lighthouse no medido. Validación de recuperación mediante descarga y revisión de pantallas secundarias. No declarar conformidad WCAG ni cierre final sin aceptación expresa. P00 no modificado.
