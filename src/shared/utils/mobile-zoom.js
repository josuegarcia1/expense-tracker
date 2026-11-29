// Safari may ignore the viewport's scale limits. Cancel only zoom gestures,
// leaving normal single-finger scrolling, taps and native form controls intact.
export function lockMobileZoom(target=document){
 const preventZoom=event=>{if(event.cancelable)event.preventDefault()};
 for(const type of ['gesturestart','gesturechange','gestureend']){
  target.addEventListener(type,preventZoom,{passive:false,capture:true});
 }
 const preventPinch=event=>{if(event.touches?.length>1)preventZoom(event)};
 for(const type of ['touchstart','touchmove']){
  target.addEventListener(type,preventPinch,{passive:false,capture:true});
 }
}
