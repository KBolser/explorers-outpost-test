
/* Bellwether arrival test v5: compare the current zoom to the saved town bookmark.
   The status line reports the actual zoomFactor for verification. */
(function(){
 const status=document.getElementById('webxpTestStatus');
 const notice=document.getElementById('bellwetherNotice');
 const BOOKMARK='The Town of Bellwether';
 const ARRIVE_ZOOM=4.0; // Greet near the saved full-town view (observed zoom 3.33).
 const LEAVE_ZOOM=6.0;  // Reset only after zooming substantially away from town.
 let ready=false, callbacks=0, inTown=false, fieldTimer=null, welcomeTimer=null;
 const recordToast=document.getElementById('fieldRecordToast');
 document.getElementById('dismissFieldRecord').addEventListener('click',()=>{recordToast.hidden=true;});
 function offerFieldRecord(){
   if(!inTown||window.explorerFieldNotes.has('bellwether-arrival-001'))return;
   // The note is stored as soon as it is presented; it is not a second checkbox.
   if(window.explorerFieldNotes.collect('bellwether-arrival-001'))recordToast.hidden=false;
 }
 function maybeWelcome(){if(inTown&&window.explorerWelcomes.claim('bellwether')){notice.hidden=false;clearTimeout(welcomeTimer);welcomeTimer=setTimeout(()=>{notice.hidden=true;},8000);}}
 // Arrival can precede account loading; retry only while still in town.
 setInterval(maybeWelcome,500);
 function show(t){status.textContent=t;}
 if(!window.EndlessPaper){show('Integration library unavailable');return;}
 EndlessPaper.onLoad(function(iframe){
   if(iframe.parentElement?.id!=='world')return;
   show('WebXP connected · loading…');
   try {
     EndlessPaper.onBookmarkNearby({name:BOOKMARK},function(bookmarks){
       callbacks++;
       const found=Array.isArray(bookmarks)?bookmarks:[];
       const match=found.find(b=>b.name===BOOKMARK);
       const zoom=Number(match?.zoomFactor);
       const visibility=match?.intersectionInfo?.visibleBookmarkRatio;
       const intersecting=visibility!=null && visibility>0;
       const valid=!!match && Number.isFinite(zoom) && intersecting;
       // A close zoom alone is not enough: the town must remain on screen.
       if(!inTown && valid && zoom<=ARRIVE_ZOOM) {
         inTown=true;
         window.explorerCompass?.discover('bellwether');
         maybeWelcome();
         clearTimeout(fieldTimer);
         fieldTimer=setTimeout(offerFieldRecord,9000);
       } else if(inTown && (!valid || zoom>LEAVE_ZOOM)) {
         inTown=false;
         notice.hidden=true;
         clearTimeout(fieldTimer);
       }
       if(match){
         show((inTown?'✓ In Bellwether':'Approaching Bellwether')+
           ' · zoom '+(Number.isFinite(zoom)?zoom.toFixed(2):'?')+
           ' · visibility '+(visibility==null?'none':Math.round(visibility*100)+'%'));
       }else{
         show('WebXP '+(ready?'ready':'loading')+' · Bellwether not nearby · events '+callbacks);
       }
     },iframe);
   }catch(err){show('Bookmark listener error: '+String(err.message||err));}
 });
 EndlessPaper.onReady(function(iframe){
   if(iframe.parentElement?.id!=='world')return;
   ready=true;
   if(!callbacks)show('WebXP ready · waiting for Bellwether bookmark');
 });
})();
