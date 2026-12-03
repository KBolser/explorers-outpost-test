
/* V15: Compass. Only real discovered bookmarks become navigable. */
(function(){
 const dialog=document.getElementById('compassDialog');
 const entries=document.getElementById('compassDestinations');
 const message=document.getElementById('compassMessage');
 const charted=document.getElementById('compassCharted');
 const KEY='outpost-compass-v15';
 let discovered=false;
 try{discovered=outpostSession.getItem(KEY)==='true'}catch(_){}
 // Existing Bellwether Field Record also proves a previous visit.
 if(window.explorerFieldNotes?.has('bellwether-arrival-001'))discovered=true;
 let noticeTimer;
 function render(){
  const known=discovered || !!window.explorerFieldNotes?.has('bellwether-arrival-001');
  entries.innerHTML='';
  const bell=document.createElement(known?'button':'div');
  bell.className='compass-destination';
  if(known){bell.type='button';bell.addEventListener('click',travel);}
  bell.innerHTML=known?'<span class="symbol"><svg viewBox="0 0 68 68" aria-hidden="true"><g fill="none" stroke="#756342" stroke-width="2" stroke-linecap="round"><path d="M12 55Q31 43 43 24Q51 10 58 15Q63 19 57 24Q53 27 50 22"/><path d="M25 45Q11 42 15 30Q28 33 25 45Z" fill="#a0a887"/><path d="M36 33Q29 19 40 14Q47 24 36 33Z" fill="#a0a887"/><path d="M43 24Q54 30 60 20Q50 16 43 24Z" fill="#a0a887"/></g></svg></span><span><strong>Bellwether</strong><small>Discovered · Return to location</small></span>':'<span class="symbol"><svg viewBox="0 0 68 68" aria-hidden="true"><g fill="none" stroke="#7d684b" stroke-width="3" stroke-linejoin="round"><path d="M23 30V23a11 11 0 0 1 22 0v7"/><rect x="18" y="30" width="32" height="26" rx="4" fill="#e3cc9f"/><circle cx="34" cy="40" r="3" fill="#7d684b"/><path d="M34 43v6"/></g></svg></span><span><strong>Uncharted Destination</strong><small>A path has yet to be found</small></span>';
  entries.appendChild(bell);
  const future=document.createElement('div');
  future.className='compass-destination';
  future.innerHTML='<span class="symbol"><svg viewBox="0 0 68 68" aria-hidden="true"><g fill="none" stroke="#7d684b" stroke-width="3" stroke-linejoin="round"><path d="M23 30V23a11 11 0 0 1 22 0v7"/><rect x="18" y="30" width="32" height="26" rx="4" fill="#e3cc9f"/><circle cx="34" cy="40" r="3" fill="#7d684b"/><path d="M34 43v6"/></g></svg></span><span><strong>Uncharted Destination</strong><small>More paths await discovery</small></span>';
  if(window.explorerWelcomes.get().toadstool){const t=document.createElement('button');t.type='button';t.className='compass-destination';t.innerHTML='<span class="symbol" aria-hidden="true">🍄</span><span><strong>Toadstool Falls</strong><small>Discovered · Return to location</small></span>';t.onclick=()=>travel('Toadstool Falls');entries.appendChild(t);}
  entries.appendChild(future);
 }
 function travel(destination){
  message.textContent='';
  try{
   if(typeof EndlessPaper?.visitBookmark!=='function')throw new Error('Bookmark navigation is not available yet.');
   const iframe=document.querySelector('#world iframe');
   // Bookmark name is the exact working name in the Endless Paper canvas.
   EndlessPaper.visitBookmark(typeof destination==='string'?destination:'The Town of Bellwether',iframe);
   close();
  }catch(err){message.textContent='Could not travel yet: '+(err.message||err);}
 }
 function close(){dialog.classList.remove('open');dialog.setAttribute('aria-hidden','true');}
 window.explorerCompass={
  open(){
   const wasOpen=dialog.classList.contains('open');
   document.getElementById('journal')?.classList.remove('open');
   document.getElementById('journal')?.setAttribute('aria-hidden','true');
   document.getElementById('passportDialog')?.classList.remove('open');
   document.getElementById('passportDialog')?.setAttribute('aria-hidden','true');
   if(wasOpen){close();return;}
   render();dialog.classList.add('open');dialog.setAttribute('aria-hidden','false');document.getElementById('closeCompass').focus();
  },
  close,
  discover(place){
   if(place!=='bellwether'||discovered)return;
   discovered=true;
   try{outpostSession.setItem(KEY,'true')}catch(_){}
   charted.hidden=false;
   clearTimeout(noticeTimer);
   noticeTimer=setTimeout(()=>{charted.hidden=true},4000);
   render();
  }
 };
 document.getElementById('closeCompass').addEventListener('click',close);
 dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.classList.contains('open'))close()});
})();
