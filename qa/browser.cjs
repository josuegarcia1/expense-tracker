// Browser QA against the actual static build, no external data or secrets.
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium:playwright}=require('playwright-core');
const chromium=require('@sparticuz/chromium');
const root=path.resolve('dist');
const server=http.createServer(async(req,res)=>{try{
 const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));
 if(!file.startsWith(root+path.sep))throw Error('Invalid path');
 const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml'};
 res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');res.end(await fs.readFile(file));
 }catch{res.statusCode=404;res.end('Not found')}});
const key='expense-tracker:v1';
const day=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Santiago'});
const fmt=n=>new Intl.NumberFormat('es-CL',{style:'currency',currency:'CLP',maximumFractionDigits:0}).format(n);
let browser;
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port;
 browser=await playwright.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true});
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,locale:'es-CL',timezoneId:'America/Santiago',acceptDownloads:true});
 const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
 const headings={dashboard:'Tu dashboard financiero',movimientos:'Movimientos',categorias:'Categorías',estadisticas:'Estadísticas',exportar:'Exportar',configuracion:'Configuración'};
 const ready=async id=>{await page.getByRole('heading',{level:1,name:headings[id],exact:true}).waitFor()};
 const go=async hash=>{await page.goto(url+'/#'+hash);await ready(hash)};
 const state=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const balance=async n=>assert.equal(await page.locator('.balance-value').innerText(),fmt(n));
 const fill=async(type,amount,cat,description)=>{const form=page.locator('.transaction-form').last();await form.locator('select[name="Tipo"]').selectOption(type);await form.locator('input[name="Monto"]').fill(String(amount));await form.locator('input[name="Fecha"]').fill(day);await form.locator('select[name="Categoría"]').selectOption(cat);await form.locator('input[name="Descripción"]').fill(description);await form.getByRole('button',{name:'Guardar'}).click()};
 const nav=async id=>{await page.getByRole('button',{name:'Menú',exact:true}).click();await page.locator('nav a[href="#'+id+'"]').click();await page.waitForURL('**/#'+id);await ready(id)};
 await go('dashboard');await balance(0);assert.equal(await page.locator('.empty').count()>0,true);
 await fill('income',100000,'salary','Sueldo mensual');await balance(100000);
 await fill('expense',35000,'food','Supermercado');await balance(65000);
 await page.reload();await page.locator('.balance-value').waitFor();await balance(65000);
 console.log('PASS AC01 and AC05: create, balance and reload');
 await nav('movimientos');let row=page.locator('.transaction-row').filter({hasText:'Supermercado'});await row.getByRole('button',{name:'Editar'}).click();await fill('expense',40000,'food','Supermercado');await page.locator('dialog').waitFor({state:'hidden'});
 await go('dashboard');await balance(60000);
 await nav('movimientos');row=page.locator('.transaction-row').filter({hasText:'Supermercado'});await row.getByRole('button',{name:'Eliminar'}).click();await page.getByRole('button',{name:'Cancelar',exact:true}).click();await page.locator('dialog').waitFor({state:'hidden'});assert.equal((await state()).transactions.length,2);
 await row.getByRole('button',{name:'Eliminar'}).click();await page.getByRole('button',{name:'Confirmar',exact:true}).click();await page.locator('dialog').waitFor({state:'hidden'});await go('dashboard');await balance(100000);
 console.log('PASS AC02: edit and confirmed deletion, cancel preserves row');
 await fill('expense',0,'food','Invalid');assert.equal((await state()).transactions.length,1);
 await fill('expense',35000,'food','Supermercado');await balance(65000);
 await nav('movimientos');await page.locator('select[name="Tipo"]').selectOption('expense');await page.waitForFunction(()=>document.querySelectorAll('.transaction-row').length===1);assert.equal(await page.locator('.transaction-row').count(),1);
 await page.getByPlaceholder('Buscar descripción').fill('no existe');await page.waitForFunction(()=>document.querySelectorAll('.transaction-row').length===0);assert.equal(await page.locator('.transaction-row').count(),0);
 await page.getByRole('button',{name:'Limpiar filtros'}).click();assert.equal(await page.locator('.transaction-row').count(),2);
 await page.locator('select[name="Tipo"]').selectOption('expense');
 await nav('exportar');await page.locator('select[name="Datos"]').selectOption('filtered');let download=page.waitForEvent('download');await page.getByRole('button',{name:'Exportar CSV'}).click();let csv=await fs.readFile(await (await download).path(),'utf8');assert.match(csv,/Supermercado/);assert.doesNotMatch(csv,/Sueldo mensual/);
 await page.locator('select[name="Datos"]').selectOption('all');download=page.waitForEvent('download');await page.getByRole('button',{name:'Exportar CSV'}).click();csv=await fs.readFile(await (await download).path(),'utf8');assert.match(csv,/Supermercado/);assert.match(csv,/Sueldo mensual/);
 console.log('PASS AC03, AC04 and AC07: native invalid amount, filters and CSV downloads');
 await nav('categorias');await page.getByRole('button',{name:'Nueva categoría'}).click();await page.getByLabel('Nombre',{exact:true}).fill('Educación');await page.getByRole('button',{name:'Guardar',exact:true}).click();await page.locator('dialog').waitFor({state:'hidden'});let category=page.locator('.category-row').filter({hasText:'Educación'});assert.equal(await category.count(),1);await category.getByRole('button',{name:'Editar'}).click();await page.getByLabel('Nombre',{exact:true}).fill('Cursos');await page.getByRole('button',{name:'Guardar',exact:true}).click();await page.locator('dialog').waitFor({state:'hidden'});assert.equal(await page.locator('.category-row').filter({hasText:'Cursos'}).count(),1);
 await go('dashboard');await fill('expense',1000,(await state()).categories.find(c=>c.name==='Cursos').id,'Curso');await nav('categorias');assert.equal(await page.locator('.category-row').filter({hasText:'Cursos'}).getByRole('button',{name:'Eliminar'}).count(),0);
 console.log('PASS AC06: category create, rename and used-category deletion blocked');
 await nav('estadisticas');await page.locator('canvas').first().waitFor();assert.equal(await page.locator('canvas').count(),2);assert.ok(await page.locator('.legend').innerText());await page.getByText('Ver valores mensuales').click();assert.ok(await page.locator('.data-details p').first().isVisible());
 console.log('PASS AC08: graphs and text alternatives');
 await nav('configuracion');await page.getByRole('button',{name:'Borrar todos los datos'}).click();await page.getByRole('button',{name:'Confirmar',exact:true}).click();await page.locator('dialog').waitFor({state:'hidden'});assert.equal((await state()).transactions.length,0);
 await page.getByRole('button',{name:'Importar historial de ejemplo'}).click();await page.getByRole('button',{name:'Confirmar',exact:true}).click();await page.locator('dialog').waitFor({state:'hidden'});assert.equal((await state()).transactions.length,42);assert.equal((await state()).settings.demo,true);
 console.log('PASS AC10: explicit reset and sample import');
 await go('dashboard');
 for(const width of [320,375,390,768,1024,1440]){
 await page.setViewportSize({width,height:900});await page.waitForTimeout(180);
 const layout=await page.evaluate(()=>({viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,form:[...document.querySelectorAll('.form-grid input,.form-grid select')].map(e=>{const r=e.getBoundingClientRect();const p=e.parentElement.getBoundingClientRect();return {left:r.left,right:r.right,containerLeft:p.left,containerRight:p.right,top:r.top,bottom:r.bottom}}),h1:parseFloat(getComputedStyle(document.querySelector('h1')).fontSize),h2:parseFloat(getComputedStyle(document.querySelector('h2')).fontSize),brand:parseFloat(getComputedStyle(document.querySelector('.mobile-brand')).fontSize)}));
 assert.ok(layout.scrollWidth<=width+1,'Horizontal overflow at '+width+': '+JSON.stringify(layout));
 assert.ok(layout.form.every(r=>r.left>=r.containerLeft-1&&r.right<=r.containerRight+1),'Form overflow at '+width);
 if(width<=560){assert.ok(layout.h1>layout.h2&&layout.h1>layout.brand);assert.ok(layout.form[2].bottom<=layout.form[3].top)}
 console.log('PASS responsive '+width+'px, no form overlap');
 }
 assert.deepEqual(errors,[]);console.log('PASS no browser JavaScript errors');

// Secondary views, keyboard and recovery. Axe results are measured, not suppressed.
const {AxeBuilder}=require('@axe-core/playwright');
const out=path.join(root,'qa-evidence');await fs.mkdir(out,{recursive:true});
const results=[];
for(const width of [375,768,1440]){
 await page.setViewportSize({width,height:900});
 for(const id of Object.keys(headings)){
  await go(id);await page.waitForTimeout(100);
  const metrics=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,invalid:[...document.querySelectorAll('main input,main select')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.left< -1||r.right>innerWidth+1)}).length}));
  assert.ok(metrics.scroll<=width+1, id+' overflow '+JSON.stringify(metrics));assert.equal(metrics.h1,1);assert.equal(metrics.invalid,0);
  if(width!==768){const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();results.push({width,id,violations:audit.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});console.log('AXE '+width+' '+id+' '+JSON.stringify(audit.violations.map(v=>({id:v.id,nodes:v.nodes.length}))));}
  console.log('PASS route layout '+id+' '+width);
  if(id==='dashboard'&&(width===375||width===1440)){await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(150);const shot=await page.screenshot({type:'jpeg',quality:82,fullPage:false,animations:'disabled'});const encoded=shot.toString('base64');const parts=encoded.match(/.{1,16000}/g);for(let i=0;i<parts.length;i++)await fs.writeFile(path.join(out,'dashboard-'+width+'-'+i+'.txt'),parts[i]);await fs.writeFile(path.join(out,'dashboard-'+width+'.json'),JSON.stringify({parts:parts.length,bytes:shot.length,sha256:require('node:crypto').createHash('sha256').update(shot).digest('hex')}));}
 }
}
await fs.writeFile(path.join(out,'axe.json'),JSON.stringify(results,null,2));
await page.setViewportSize({width:390,height:844});await go('dashboard');
await page.locator('.skip').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.id),'main');
await nav('movimientos');await page.getByRole('button',{name:'Nuevo movimiento'}).focus();await page.keyboard.press('Enter');await page.locator('dialog').waitFor();assert.ok(await page.evaluate(()=>document.querySelector('dialog').contains(document.activeElement)));await page.keyboard.press('Escape');await page.locator('dialog').waitFor({state:'hidden'});assert.equal(await page.evaluate(()=>document.activeElement.textContent.trim()),'Nuevo movimiento');console.log('PASS keyboard skip, dialog and focus restoration');
await page.evaluate(k=>localStorage.setItem(k,'{corrupt-data'),key);await page.reload();await page.locator('.error-banner').waitFor();assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),'{corrupt-data');
await go('configuracion');await page.getByRole('button',{name:'Descargar original y reiniciar'}).click();let backup=page.waitForEvent('download');await page.getByRole('button',{name:'Confirmar',exact:true}).click();const downloaded=await backup;assert.equal(await fs.readFile(await downloaded.path(),'utf8'),'{corrupt-data');await page.locator('dialog').waitFor({state:'hidden'});assert.equal((await state()).transactions.length,0);console.log('PASS corrupted data backup and explicit recovery');
assert.deepEqual(errors,[]);console.log('PASS extended browser checks');

 await ctx.close();
})().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{if(browser)await browser.close();server.close()});
