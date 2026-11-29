# P01 — Diseño UX/UI V1.0

Estado: referencia visual aprobada por el propietario, 29 de noviembre de 2026.
Prototipo seleccionado: tercera propuesta de seis; dashboard editorial claro con menú lateral, tonos salvia y crema, acentos melocotón y azul suave, tarjetas modulares, gráficos y motivos botánicos. La imagen adjunta seleccionada en el chat es la referencia original; este documento describe su implementación, no afirma que la imagen binaria se haya subido al repositorio.

## 1. Dirección visual
- Fondo marfil cálido #FAF5ED, superficies #FFFCF8, texto #20311F, verde principal #41643A, salvia #DCE7CB, melocotón #F6DCC9, azul suave #E1EDF5, lavanda #DED4E8, borde #E5DDD3.
- Valores aproximados derivados visualmente del prototipo, sujetos a comprobación de contraste. Verde oscuro para texto y botones primarios, acentos pastel como superficies y gráficos, nunca como único indicador.
- Títulos editoriales serif (Georgia o alternativa local); controles, cifras auxiliares y texto de interfaz sans-serif de sistema. Cifras monetarias tabulares, CLP sin decimales.
- Tarjetas con esquinas 14–18 px, bordes finos, sombras discretas, espacios 12–24 px; sistema de iconos lineales mediante SVG. Ilustraciones botánicas decorativas SVG/CSS propias, no capturas del prototipo utilizadas como interfaz.
- No dependencias de fuentes o imágenes remotas. Estado hover, foco visible, disabled, error y loading cuando corresponda. Respetar reduced-motion.

## 2. Dashboard de escritorio
- Menú lateral claro de aproximadamente 210–240 px; logo y navegación de módulos, pie con configuración.
- Encabezado con título y selector de periodo compartido.
- Primera fila: balance protagonista con ingresos y gastos como tarjetas subordinadas; distribución de gastos por categoría con donut y leyenda textual.
- Segunda fila: resumen de balance/ahorro del periodo (no objetivo configurable), formulario rápido para nuevo movimiento y filtros rápidos.
- Tercera fila: comparación mensual de ingresos y gastos y lista de movimientos recientes.
- Rejilla CSS de 12 columnas; proporciones similares al prototipo, ajuste natural de altura y desplazamiento vertical si es necesario.
- Los periodos y montos deben salir del estado real de la app, no de las cifras impresas en la referencia. Sin datos iniciales hasta que el usuario elija cargar ejemplo.

## 3. Ajustes respecto al prototipo
El alcance V1.0 aprobado tiene prioridad sobre los elementos decorativos o ficticios de la imagen.
- Sustituir "Objetivo de ahorro" por balance del periodo y, si ingresos > 0, proporción del balance respecto a ingresos. No metas ni presupuestos.
- Menú: Dashboard, Movimientos, Categorías, Estadísticas, Exportar y Configuración. Filtros integrados en vistas; no cuentas, autenticación ni notificaciones.
- Formulario rápido: tipo, monto entero CLP, fecha, categoría compatible y descripción opcional. Validación y confirmación de éxito/error.
- No variaciones porcentuales ficticias frente a meses anteriores. Mostrar comparación solo con datos suficientes y fórmula definida, o suprimirla.
- No nombres de usuarios ni fechas fijas. Mes actual según calendario local.
- Filtros rápidos: mes actual, mes anterior, últimos 3 meses y año actual; conservar rangos inclusivos y ofrecer fechas personalizadas en movimientos.

## 4. Adaptación responsive
- Escritorio: sidebar persistente, rejilla de varias columnas.
- Tablet: sidebar compacta o menú desplegable, rejilla de dos columnas si hay espacio.
- Móvil: encabezado y menú accesible, una columna; orden balance, registro rápido, filtros, categoría, comparación y recientes. Controles táctiles de al menos 44 px; tarjetas de movimientos en lugar de tabla extensa. Sin scroll horizontal en 375 px.
- Gráficos Chart.js responsivos con alternativa textual y leyenda; no depender del hover para consultar importes.
- Navegación por teclado, etiquetas explícitas, mensajes aria-live, diálogo de confirmación con foco restaurado, contraste objetivo WCAG AA. No declarar conformidad antes de comprobarla.

## 5. Vistas secundarias
Movimientos: filtros, lista, formulario de edición, borrado confirmado y estados vacíos.
Categorías: listas por tipo, alta/edición y restricción de borrado de categorías utilizadas.
Estadísticas: periodos, gráfico por categoría, comparación mensual y alternativa textual.
Exportar: seleccionar historial completo o filtrado, informar recuento y descargar CSV.
Configuración: moneda CLP informativa, preferencias, ejemplo y borrado confirmado; advertencia de almacenamiento local sin respaldo.

## 6. Criterios de fidelidad
Comparar capturas reales con la referencia aprobada a 1440 px, 768 px y 375 px; comprobar distribución, tipografía, colores, espaciado y controles. Priorizar legibilidad y alcance funcional. La estética se aprueba; la implementación y las pruebas aún no existen.

## 7. Experiencia de producto real (instrucción del propietario)
La interfaz de todos los proyectos del portafolio debe transmitir una experiencia de aplicación real incluso si el usuario importa información ficticia. No mostrar banners de prueba, sufijos de ejemplo en movimientos generados ni textos internos de desarrollo. La información de procedencia del historial se mantiene discretamente en Configuración y en la confirmación de importación. Las funcionalidades, validaciones y cálculos son reales. No importar datos sin autorización ni mezclar silenciosamente datos ficticios y reales. Los nombres de registros antiguos de ejemplo se adaptan únicamente para presentación; no se reescribe el almacenamiento al abrir la app. El CSV exporta las descripciones almacenadas, sin transformarlas salvo el escape de seguridad. Los textos que el usuario haya escrito no se eliminan globalmente.

## 8. Escala móvil estable (instrucción del propietario)
Evitar zoom automático al enfocar campos de formulario y zoom por doble toque. Viewport a escala 1 con minimum-scale=1, maximum-scale=1 y user-scalable=no; controles de al menos 16 px y ajuste tipográfico estable. Por solicitud expresa del propietario, bloquear también el pellizco manual y el doble toque dentro de la app mediante touch-action: pan-x pan-y y cancelación de gestos multitáctiles de Safari. Mantener desplazamiento normal y controles nativos. Esta decisión limita la accesibilidad de ampliación y no puede garantizar la anulación de funciones de accesibilidad del navegador o del sistema. Validar en Safari iOS real, incluidos formularios del dashboard, movimientos, filtros y diálogos. No confundir el soporte CSS con una prueba de dispositivo.

## 9. Formularios adaptables al ancho disponible
Fecha y Categoría no deben superponerse. Rejillas con minmax(0,1fr), controles limitados al ancho de su celda y disposición vertical en móvil y contenedores de formulario estrechos (hasta 360 px). Fecha nativa iOS con ancho controlado; mantener selector de fecha y tamaño de texto de 16 px. Revisar también filtros y diálogos. No se recortan valores ni se ocultan campos para corregir el defecto.

## 10. Jerarquía tipográfica móvil
Revisión posterior del propietario: el encabezado anterior era demasiado grande. En móvil, marca 20 px (18 px hasta 360 px), H1 24 px, H2 18 px, importe principal 30 px, importes secundarios 21 px, cuerpo 13–14 px, etiquetas 13 px, metadatos 11–12 px y campos nativos 16 px para prevenir zoom de foco. No confundir el importe destacado con un título. Tablet: H1 30 px, H2 21 px; escritorio conserva prototipo. Reducir altura y espaciados de encabezado y tarjetas sin reducir objetivos táctiles de 44 px. Verificar jerarquía y densidad en todas las vistas, no solo en dashboard. La aprobación visual de la revisión sigue pendiente.
