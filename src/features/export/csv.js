const quote=v=>'"'+String(v).replace(/"/g,'""')+'"';
const safeText=v=>{const s=String(v??'');return /^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(s)?"'"+s:s};
export function makeCsv(rows,categories){const map=new Map(categories.map(c=>[c.id,c.name]));return '\uFEFF'+[['Fecha','Tipo','Categoría','Descripción','Monto','Moneda'],...rows.map(t=>[t.date,t.type==='income'?'Ingreso':'Gasto',safeText(map.get(t.categoryId)),safeText(t.description),t.amount,'CLP'])].map(row=>row.map(quote).join(';')).join('\r\n')+'\r\n'}
export function downloadCsv(rows,categories){const url=URL.createObjectURL(new Blob([makeCsv(rows,categories)],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='movimientos-clp.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
