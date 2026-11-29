# Auditoría de navegador

En Linux compatible con Chromium, ejecutar `npm ci` y `sh qa/run-preview.sh`. Instala dependencias QA aisladas en /tmp/p01-qa y sirve dist localmente. Genera capturas codificadas e informes en dist/qa-evidence; no usar este build como producción. El build de producción ejecuta únicamente npm test, npm run build y npm audit. No sustituye Safari real ni métricas de campo.
