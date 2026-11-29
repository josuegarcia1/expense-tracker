import {validDay} from '../../shared/utils/format.js';
export const palette=['#8DAA73','#9CBED3','#F1B393','#E8C983','#ACBFCC','#C9B8D9','#6C977E','#D9A1A5'];
const defaults=[['salary','income','Sueldo',0],['extra','income','Otros ingresos',1],['home','expense','Vivienda',0],['food','expense','Alimentación',1],['transport','expense','Transporte',2],['leisure','expense','Entretenimiento',3],['health','expense','Salud',4],['services','expense','Servicios',5],['other','expense','Otros gastos',6]];
export const initialState=()=>({schemaVersion:1,transactions:[],categories:defaults.map(([id,type,name,color])=>({id,type,name,color:palette[color],isDefault:true})),settings:{currency:'CLP',compact:false,demo:false}});
const types=['income','expense'];
const idOk=v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(v);
const timestampOk=v=>typeof v==='string'&&Number.isFinite(Date.parse(v));
export function validateState(s){
 if(!s||s.schemaVersion!==1||!Array.isArray(s.transactions)||!Array.isArray(s.categories)||s.settings?.currency!=='CLP'||typeof s.settings.compact!=='boolean'||typeof s.settings.demo!=='boolean')throw Error('Formato de datos no válido.');
 const cats=new Map(),names=new Set();
 for(const c of s.categories){if(!c||!idOk(c.id)||cats.has(c.id)||!types.includes(c.type)||typeof c.name!=='string'||!c.name.trim()||c.name.length>60||!palette.includes(c.color)||typeof c.isDefault!=='boolean')throw Error('Categoría no válida.');const key=c.type+':'+c.name.trim().toLocaleLowerCase('es-CL');if(names.has(key))throw Error('La categoría ya existe.');names.add(key);cats.set(c.id,c)}
 for(const c of initialState().categories){const found=cats.get(c.id);if(!found||!found.isDefault||found.type!==c.type)throw Error('Falta una categoría inicial.')}
 const ids=new Set();let income=0,expense=0;
 for(const t of s.transactions){if(!t||!idOk(t.id)||ids.has(t.id)||!types.includes(t.type)||!Number.isSafeInteger(t.amount)||t.amount<=0||!validDay(t.date)||cats.get(t.categoryId)?.type!==t.type||typeof t.description!=='string'||t.description.length>240||!timestampOk(t.createdAt)||!timestampOk(t.updatedAt))throw Error('Movimiento no válido. Revisa monto, fecha y categoría.');ids.add(t.id);if(t.type==='income')income+=t.amount;else expense+=t.amount;if(!Number.isSafeInteger(income)||!Number.isSafeInteger(expense))throw Error('El total supera el límite seguro.')}
 return s;
}
export function transactionFrom(input,existing){const now=new Date().toISOString();const amount=typeof input.amount==='number'?input.amount:/^\d+$/.test(String(input.amount).trim())?Number(input.amount):NaN;return {id:existing?.id??crypto.randomUUID(),type:input.type,amount,date:input.date,categoryId:input.categoryId,description:String(input.description??'').trim(),createdAt:existing?.createdAt??now,updatedAt:now}}
