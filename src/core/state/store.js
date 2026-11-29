import {initialState,validateState,transactionFrom,palette} from './model.js';
export function createStore(storage){
 let state=initialState(),error=null;const listeners=new Set();try{state=storage.read()}catch(e){error='No se pudieron leer los datos. El original se conserva. '+e.message}
 const notify=()=>listeners.forEach(fn=>fn());
 const commit=(fn,{recover=false}={})=>{if(error&&!recover)throw Error(error);const next=structuredClone(state);fn(next);validateState(next);storage.write(next);state=next;error=null;notify()};
 return {get:()=>state,error:()=>error,subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn)},reload(){try{state=storage.read();error=null}catch(e){error='No se pudieron leer los datos. El original se conserva. '+e.message}notify()},
 saveTransaction(input,id){commit(s=>{const old=id?s.transactions.find(t=>t.id===id):undefined;if(id&&!old)throw Error('Movimiento no encontrado.');const t=transactionFrom(input,old);s.transactions=id?s.transactions.map(x=>x.id===id?t:x):[...s.transactions,t]})},
 deleteTransaction(id){commit(s=>{if(!s.transactions.some(t=>t.id===id))throw Error('Movimiento no encontrado.');s.transactions=s.transactions.filter(t=>t.id!==id)})},
 saveCategory(input,id){commit(s=>{const old=id?s.categories.find(c=>c.id===id):undefined;if(id&&!old)throw Error('Categoría no encontrada.');const next={id:id??crypto.randomUUID(),type:old?.type??input.type,name:String(input.name??'').trim(),color:input.color??old?.color??palette[0],isDefault:old?.isDefault??false};s.categories=id?s.categories.map(c=>c.id===id?next:c):[...s.categories,next]})},
 deleteCategory(id){commit(s=>{const c=s.categories.find(x=>x.id===id);if(!c||c.isDefault||s.transactions.some(t=>t.categoryId===id))throw Error('No se puede eliminar una categoría inicial o en uso.');s.categories=s.categories.filter(x=>x.id!==id)})},
 settings(input){commit(s=>{s.settings={...s.settings,...input}})},
 demo(rows){commit(s=>{if(s.transactions.length||s.settings.demo)throw Error('El ejemplo solo puede cargarse en un historial vacío.');s.transactions=rows.map(r=>transactionFrom(r));s.settings.demo=true})},
 reset(){if(error)throw Error('Descarga primero el respaldo original desde Configuración.');commit(s=>Object.assign(s,initialState()))},
 recover(){if(!error)throw Error('No hay datos inválidos que recuperar.');const raw=storage.raw();if(raw!==null)storageBackup(raw);commit(s=>Object.assign(s,initialState()),{recover:true})},
 raw:()=>storage.raw()
 };
 function storageBackup(raw){const blob=new Blob([raw],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='expense-tracker-respaldo.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
}
