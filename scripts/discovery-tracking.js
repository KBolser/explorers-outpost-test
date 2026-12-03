
(function(){
 const mapping=new Map(duckClues.map((d,i)=>['Discovery 001 Duck '+(i+1),d]));
 const toast=document.getElementById('duckDiscoveryToast');let timer;
 function record(duck){
  if(duckProgress[duck.id]||window.explorerDiscoveryReady?.()===false)return;
  duckProgress[duck.id]=true;
  if(!window.explorerCloudActive){try{outpostSession.setItem(progressKey,JSON.stringify(duckProgress))}catch(e){}}
  window.saveExplorerProgress?.();
  if(document.querySelector('.tab[aria-selected="true"]')?.dataset.section==='discoveries')showSection('discoveries');
  const count=duckClues.filter(d=>duckProgress[d.id]).length;
  toast.querySelector('strong').textContent=count===3?'Discovery Complete!':'Discovery Recorded!';
  toast.querySelector('span').textContent=duck.title+' found · '+count+' / 3 ducks';
  toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,4500);
 }
 const colors=new Map();
 colorClues.forEach((clue,i)=>{
  for(let j=0;j<clue.count;j++) colors.set('Discovery 002 Clue '+(i+1)+(clue.count===1?'':' '+(j+1)),{clue,j});
 });
 function recordColor({clue,j}){
  if(colorProgress[clue.id][j]||window.explorerDiscoveryReady?.()===false)return;
  colorProgress[clue.id][j]=true;
  if(!window.explorerCloudActive){try{outpostSession.setItem(colorKey,JSON.stringify(colorProgress))}catch(e){}}
  window.saveExplorerProgress?.();
  if(document.querySelector('.tab[aria-selected="true"]')?.dataset.section==='discoveries')showSection('discoveries');else if(document.querySelector('.tab[aria-selected="true"]')?.dataset.section==='tales')showSection('tales');
  const count=colorClues.reduce((n,c)=>n+colorProgress[c.id].filter(Boolean).length,0);
  toast.querySelector('strong').textContent=count===11?'A New Tale Uncovered!':'Discovery Recorded!';
  toast.querySelector('span').textContent=count===11?'A Peculiar Appetite · Added to Tales in your Journal':clue.title+(clue.count>1?' · No. '+(j+1):'')+' found · '+count+' / 11 missing colors';
  toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,4500);
 }
 if(!window.EndlessPaper)return;
 EndlessPaper.onLoad(function(iframe){
  if(iframe.parentElement?.id!=='world')return;
  function listen(name,action,maxZoom=16){try{EndlessPaper.onBookmarkNearby({name:name},function(bookmarks){
   const b=Array.isArray(bookmarks)?bookmarks.find(x=>x.name===name):null;
   if(!b)return;
   const zoom=Number(b.zoomFactor),visible=b.intersectionInfo?.visibleBookmarkRatio;
   if(outpostTesting&&name.startsWith('Discovery 002 Clue 3 ')){const row=document.getElementById('testLaundry'+name.slice(-1));if(row)row.textContent='Clothing '+name.slice(-1)+' · zoom '+zoom.toFixed(2)+' · visible '+(visible==null?'unknown':Math.round(visible*100)+'%');}
   if(name.startsWith('Discovery 002 Clue 1 ')){const row=document.getElementById(name.endsWith(' 1')?'gardenDiag1':'gardenDiag2');if(row)row.textContent=name+' | zoom '+zoom.toFixed(2)+' | visible '+(visible==null?'unknown':Math.round(visible*100)+'%')+' | '+(colorProgress.garden[name.endsWith(' 1')?0:1]?'recorded':'not recorded');}
   if(Number.isFinite(zoom)&&zoom>0&&zoom<=maxZoom&&visible>=(name.startsWith('Discovery 002 Clue 1 ')?0.50:name==='Discovery 002 Clue 3 1'?0.30:name==='Discovery 002 Clue 3 3'?0.65:0.95)){try{action();}catch(e){console.error('Discovery record error',name,e);}}
   if(name.startsWith('Discovery 002 Clue 1 ')){const row=document.getElementById(name.endsWith(' 1')?'gardenDiag1':'gardenDiag2');if(row)row.textContent=name+' | zoom '+zoom.toFixed(2)+' | visible '+(visible==null?'unknown':Math.round(visible*100)+'%')+' | '+(colorProgress.garden[name.endsWith(' 1')?0:1]?'recorded':'not recorded')+' | '+(window.explorerCloudActive?'member':'guest')+' | '+(window.explorerDiscoveryReady?.()===false?'waiting':'ready');}
  },iframe);}catch(e){console.error('Discovery listener error',name,e);}}
  for(const [name,duck] of mapping)listen(name,()=>record(duck));
  for(const [name,item] of colors)listen(name,()=>recordColor(item),name==='Discovery 002 Clue 3 1'?2.5:4);
 });
})();
