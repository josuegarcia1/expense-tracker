import test from 'node:test';
import assert from 'node:assert/strict';
import {initialState,validateState} from '../src/core/state/model.js';
import {createStore} from '../src/core/state/store.js';
import {createStorage,KEY} from '../src/core/storage/storage.js';
import {totals,byCategory} from '../src/features/statistics/selectors.js';
import {selectTransactions,rangeFor} from '../src/features/filters/ranges.js';
import {makeCsv} from '../src/features/export/csv.js';
function setup(){const map=new Map();const adapter={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};return {map,adapter,store:createStore(createStorage(adapter))}}
const input=(type,amount,categoryId,description='')=>({type,amount,categoryId,date:'2026-11-29',description});
test('CRUD, totals and persisted state',()=>{const {store,adapter}=setup();store.saveTransaction(input('income',100000,'salary'));store.saveTransaction(input('expense',35000,'food'));assert.equal(totals(store.get().transactions).balance,65000);const id=store.get().transactions[1].id;store.saveTransaction(input('expense',40000,'food'),id);assert.equal(totals(store.get().transactions).balance,60000);assert.equal(createStore(createStorage(adapter)).get().transactions.length,2);store.deleteTransaction(id);assert.equal(totals(store.get().transactions).balance,100000)});
test('invalid amount, incompatible category and date rejected',()=>{const {store}=setup();for(const v of [0,-1,2.5,Infinity,'1e3','abc'])assert.throws(()=>store.saveTransaction(input('expense',v,'food')));assert.throws(()=>store.saveTransaction(input('income',100,'food')));assert.throws(()=>store.saveTransaction({...input('expense',100,'food'),date:'2026-02-30'}));assert.equal(store.get().transactions.length,0)});
test('write failure retains prior state',()=>{const {store,adapter}=setup();adapter.setItem=()=>{throw Error('quota')};assert.throws(()=>store.saveTransaction(input('income',100,'salary')));assert.equal(store.get().transactions.length,0)});
test('corrupt data not overwritten',()=>{const {map,adapter}=setup();map.set(KEY,'broken');const s=createStore(createStorage(adapter));assert.ok(s.error());assert.throws(()=>s.saveTransaction(input('income',100,'salary')));assert.equal(map.get(KEY),'broken')});
test('category references and CSV injection',()=>{const {store}=setup();store.saveCategory({type:'expense',name:'=custom'});const c=store.get().categories.at(-1);store.saveTransaction(input('expense',200,c.id,'=SUM(1;2)'));assert.throws(()=>store.deleteCategory(c.id));const csv=makeCsv(store.get().transactions,store.get().categories);assert.ok(csv.includes("'=SUM(1;2)"));assert.ok(csv.includes("'=custom"));assert.equal(byCategory(store.get().transactions,store.get().categories)[0].total,200)});
test('inclusive date and type filters',()=>{const {store}=setup();store.saveTransaction(input('income',100,'salary'));store.saveTransaction(input('expense',50,'food'));const range=rangeFor('month',new Date(2026,10,29));assert.deepEqual(range,{from:'2026-11-01',to:'2026-11-30'});assert.equal(selectTransactions(store.get().transactions,{from:'2026-11-29',to:'2026-11-29',type:'expense'}).length,1)});
test('invalid schema and duplicate ids',()=>{const s=initialState();s.categories.push({...s.categories[0]});assert.throws(()=>validateState(s))});

test('demo requires empty history and reset clears simulated data',()=>{const {store}=setup();store.demo([input('income',100,'salary')]);assert.equal(store.get().settings.demo,true);assert.throws(()=>store.demo([input('income',100,'salary')]));store.reset();assert.equal(store.get().settings.demo,false);assert.equal(store.get().transactions.length,0)});
test('unsafe aggregate is rejected atomically',()=>{const {store}=setup();store.saveTransaction(input('income',Number.MAX_SAFE_INTEGER,'salary'));assert.throws(()=>store.saveTransaction(input('income',1,'salary')));assert.equal(store.get().transactions.length,1)});
test('missing movement cannot be deleted silently',()=>{const {store}=setup();assert.throws(()=>store.deleteTransaction('unknown'))});

import {displayDescription} from '../src/features/transactions/labels.js';
test('legacy example labels are presented naturally without mutating stored records',()=>{const row={categoryId:'food',description:'Supermercado · ejemplo',createdAt:'2026-11-29T10:00:00Z',updatedAt:'2026-11-29T10:00:00Z'};assert.equal(displayDescription(row,true),'Supermercado');assert.equal(row.description,'Supermercado · ejemplo');assert.equal(displayDescription(row,false),row.description);assert.equal(displayDescription({...row,description:'Mi ejemplo personal'},true),'Mi ejemplo personal');assert.equal(displayDescription({...row,updatedAt:'2026-11-29T11:00:00Z'},true),row.description)});
