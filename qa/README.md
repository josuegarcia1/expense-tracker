# Browser QA

Run against compiled static assets with an isolated Chromium/Playwright environment. No QA dependencies in the production package or lockfile.

```sh
npm ci
npm run build
npm install --prefix /tmp/p01-qa --no-save playwright-core@1.56.1 @sparticuz/chromium@141.0.0
NODE_PATH=/tmp/p01-qa/node_modules node qa/browser.cjs
```

Chromium Linux emulation does not substitute for Safari on real iOS. Tests use isolated browser storage; no actual financial records or live user data are modified.
