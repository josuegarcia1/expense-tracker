import test from 'node:test';
import assert from 'node:assert/strict';
import {lockMobileZoom} from '../src/shared/utils/mobile-zoom.js';
test('zoom handlers cancel gestures and multitouch without cancelling single-touch scrolling',()=>{
 const events=new Map();lockMobileZoom({addEventListener:(name,fn,options)=>events.set(name,{fn,options})});
 for(const name of ['gesturestart','gesturechange','gestureend','touchstart','touchmove']){
 const {fn,options}=events.get(name);assert.equal(options.passive,false);assert.equal(options.capture,true);
 let cancelled=false;fn({cancelable:true,touches:[{},{}],preventDefault(){cancelled=true}});assert.equal(cancelled,true);
 }
 for(const name of ['touchstart','touchmove']){let cancelled=false;events.get(name).fn({cancelable:true,touches:[{}],preventDefault(){cancelled=true}});assert.equal(cancelled,false)}
});
