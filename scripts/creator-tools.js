
(function(){
 const guest=document.getElementById('passportGuest');
 if(guest){const p=document.createElement('p');p.textContent='Every adventure is worth remembering. Create your Explorer’s Passport to preserve your discoveries, collected records, and travels between worlds. Guest progress lasts for this browsing session.';guest.prepend(p);}
 if(!outpostTesting)return;
 const panel=document.createElement('details');panel.style.cssText='position:fixed;top:8px;left:8px;z-index:2000;background:#f0dfbd;color:#493b2a;padding:8px;max-width:85vw;font:14px sans-serif;border:1px solid #94764f;border-radius:5px';panel.open=true;
 const summary=document.createElement('summary');summary.textContent='Creator test V40 · isolated guest session';panel.append(summary);
 function reset(which){if(!confirm('Reset '+which+' in this test session only?'))return;if(which==='people')outpostSession.setItem(characterKey,'[]');if(which==='toad'){const w=JSON.parse(outpostSession.getItem('welcome-places')||'{}');delete w.toadstool;outpostSession.setItem('welcome-places',JSON.stringify(w));outpostSession.setItem('toad-stamp','false');}if(which==='welcome')outpostSession.setItem('welcome-places','{}');if(which==='ducks'||which==='all')outpostSession.setItem(progressKey,'{}');if(which==='colors'||which==='all')outpostSession.setItem(colorKey,'{}');if(which==='clothing'){const current=JSON.parse(outpostSession.getItem(colorKey)||'{}');current.laundry=[false,false,false];outpostSession.setItem(colorKey,JSON.stringify(current));}location.reload();}
 for(const [label,key] of [['Reset ducks','ducks'],['Reset missing colors','colors'],['Reset Washed Out','clothing'],['Reset both discoveries','all'],['Reset welcome','welcome'],['Reset Toadstool Falls','toad'],['Reset character encounters','people']]){const b=document.createElement('button');b.textContent=label;b.style.cssText='margin:4px;padding:6px';b.onclick=()=>reset(key);panel.append(b);}
 for(let i=1;i<=3;i++){const r=document.createElement('div');r.id='testLaundry'+i;r.textContent='Clothing '+i+' · waiting for bookmark';panel.append(r);}
 const exit=document.createElement('a');exit.href=location.pathname;exit.textContent='Exit testing mode';exit.style.cssText='display:block;margin:6px;color:#38563d';panel.append(exit);document.body.append(panel);
})();
