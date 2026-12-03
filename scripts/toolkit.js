
/* V13: Open the existing dialogs directly from the toolkit. */
(function(){
 const journal=document.getElementById('openJournal'),passport=document.getElementById('openPassport'),kit=document.getElementById('explorerKit'),fold=document.getElementById('kitFold');
 function showJournal(section){
   const panel=document.getElementById('journal');
   const wasOpen=panel.classList.contains('open');
   window.explorerCompass?.close();
   document.getElementById('passportDialog')?.classList.remove('open');
   document.getElementById('passportDialog')?.setAttribute('aria-hidden','true');
   if(wasOpen){panel.classList.remove('open');panel.setAttribute('aria-hidden','true');return;}
   panel.classList.add('open');
   panel.setAttribute('aria-hidden','false');
   if(section){
     const tab=panel.querySelector('.tab[data-section="'+section+'"]');
     if(tab) tab.click();
   }
   document.getElementById('closeJournal')?.focus();
 }
 function showPassport(){
   const panel=document.getElementById('passportDialog');
   const wasOpen=panel.classList.contains('open');
   window.explorerCompass?.close();
   document.getElementById('journal')?.classList.remove('open');
   document.getElementById('journal')?.setAttribute('aria-hidden','true');
   if(wasOpen){panel.classList.remove('open');panel.setAttribute('aria-hidden','true');return;}
   panel.classList.add('open');
   panel.setAttribute('aria-hidden','false');
   document.getElementById('closePassport')?.focus();
 }
 document.getElementById('kitJournal').addEventListener('click',()=>showJournal());
 document.getElementById('kitPassport').addEventListener('click',showPassport);
 document.getElementById('kitPlaces').addEventListener('click',()=>window.explorerCompass.open());
 fold.addEventListener('click',()=>{const collapsed=kit.classList.toggle('is-folded');fold.textContent=collapsed?'+':'−';fold.setAttribute('aria-expanded',String(!collapsed));fold.setAttribute('aria-label',collapsed?"Expand explorer's toolkit":"Collapse explorer's toolkit");});
})();
