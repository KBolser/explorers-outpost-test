
(function(){
 const toast=document.getElementById('characterToast');let timer;const nearby=new Map();
 function collect(c,e){if(characterProgress.includes(e.id)||!window.explorerWelcomeReady||window.explorerDiscoveryReady?.()===false)return;
 const familiar=c.encounters.some(x=>characterProgress.includes(x.id));characterProgress.push(e.id);
 if(window.explorerCloudActive)window.saveExplorerProgress?.();else try{outpostSession.setItem(characterKey,JSON.stringify(characterProgress))}catch(_){}
 refreshPeople();toast.querySelector('strong').textContent=familiar?'A Familiar Face!':'A New Face Along the Way!';toast.querySelector('span').textContent=c.name+' · '+e.title.replace(/^I\. /,'');toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,6000);
 }
 function check(){for(const {c,e,inside} of nearby.values())if(inside)collect(c,e);}
 setInterval(check,500);
 if(window.EndlessPaper)EndlessPaper.onLoad(iframe=>{if(iframe.parentElement?.id!=='world')return;for(const c of characterCatalog)for(const e of c.encounters){EndlessPaper.onBookmarkNearby({name:e.bookmark},bookmarks=>{const b=bookmarks?.find(x=>x.name===e.bookmark);const z=Number(b?.zoomFactor),v=b?.intersectionInfo?.visibleBookmarkRatio;nearby.set(e.id,{c,e,inside:!!b&&Number.isFinite(z)&&z>0&&z<=e.maxZoom&&v>=e.minVisibility});check();if(outpostTesting){let d=document.getElementById('diag-'+e.id);if(!d){d=document.createElement('div');d.id='diag-'+e.id;document.querySelector('details:has(#testLaundry1)')?.append(d);}d.textContent=e.bookmark+' · zoom '+(Number.isFinite(z)?z.toFixed(2):'—')+' · visibility '+(v==null?'unknown':Math.round(v*100)+'%')+' · '+(characterProgress.includes(e.id)?'recorded':'not recorded');}},iframe);}});
})();