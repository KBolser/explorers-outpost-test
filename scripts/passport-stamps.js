
(function(){
 const button=document.getElementById('pressBellwetherStamp');
 const art=document.getElementById('bellwetherStamp');
 const seal=document.getElementById('stampSealText');
 const status=document.getElementById('stampStatus');
 function eligible(){
  let compass=false;try{compass=outpostSession.getItem('outpost-compass-v15')==='true'}catch(_){}
  return compass||!!window.explorerFieldNotes?.has('bellwether-arrival-001');
 }
 function update(){
  const stamped=window.explorerPassportStamps?.get()===true;
  art.classList.toggle('claimed',stamped);
  art.setAttribute('aria-label',stamped?'Bellwether passport stamp claimed':'Bellwether passport stamp not yet claimed');
  seal.textContent=stamped?'CHARTED':'UNSTAMPED';
  button.disabled=stamped||!eligible();
  button.textContent=stamped?'Stamp Collected':eligible()?'Press Stamp':'Undiscovered';
  status.textContent=stamped?'A little piece of Bellwether travels with you.':eligible()?'A stamp is waiting for you!':'Visit Bellwether to unlock this stamp.';
 }
 button.addEventListener('click',()=>{
  if(button.disabled||!eligible())return;
  window.explorerPassportStamps.claim();
  art.animate([{transform:'rotate(-10deg) scale(1.35)',opacity:.4},{transform:'rotate(-9deg) scale(1)',opacity:1}],{duration:480,easing:'cubic-bezier(.2,.9,.3,1)'});
  update();
 });
 window.addEventListener('outpost-stamp-changed',update);
 const passport=document.getElementById('passportDialog');
 new MutationObserver(update).observe(passport,{attributes:true,attributeFilter:['class']});
 // Also refresh when a new location is charted.
 const original=window.explorerCompass?.discover;
 if(original)window.explorerCompass.discover=function(...args){const result=original.apply(this,args);update();return result};
 update();
})();
