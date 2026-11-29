import {initialState,validateState} from '../state/model.js';
export const KEY='expense-tracker:v1';
export function createStorage(storage){return {read(){const raw=storage.getItem(KEY);return raw===null?initialState():validateState(JSON.parse(raw))},write(state){validateState(state);storage.setItem(KEY,JSON.stringify(state))},raw(){return storage.getItem(KEY)}}}
