const characterCatalog=[{id:'nina',name:'Captain Nina',occupation:'Cargo blimp pilot',home:'Bellwether',encounters:[{id:'nina-001',bookmark:'Captain Nina 001',title:'I. The Woman at the Helm',place:'Bellwether',maxZoom:8.5,minVisibility:0.85,paragraphs:["I spotted a rather impressive blimp above Bellwether today, piloted by a woman who introduced herself as Captain Nina.","She makes her living hauling cargo from one place to another, though I suspect she spends considerably more time in the air than she does on solid ground.","When I asked where she was headed next, she rattled off a list of deliveries so lengthy that I grew tired simply listening.","I asked when she intended to rest.","She laughed.","I rather suspect that was her answer.","— A fellow traveler"]}]}];
const characterKey='outpost-character-encounters-v1';
const validEncounters=new Set(characterCatalog.flatMap(c=>c.encounters.map(e=>e.id)));
let characterProgress=[];
function cleanEncounters(ids){return Array.isArray(ids)?[...new Set(ids.filter(id=>validEncounters.has(id)))]:[];}
try{characterProgress=cleanEncounters(JSON.parse(outpostSession.getItem(characterKey)||'[]'))}catch(_){}
function refreshPeople(){if(document.querySelector('.tab[data-section="people"]')?.getAttribute('aria-selected')==='true')showSection('people');}
function addPeople(){
 const intro=document.createElement('p');intro.className='field-intro';intro.textContent='Of all the wonders these worlds hold, perhaps the most interesting are the people who inhabit them.';sectionContent.append(intro);
 if(!characterProgress.length){const p=document.createElement('p');p.textContent='No encounters recorded yet. There are still so many people to meet.';sectionContent.append(p);return;}
 for(const c of characterCatalog){const found=c.encounters.filter(e=>characterProgress.includes(e.id));if(!found.length)continue;
 const card=document.createElement('details');card.className='entry person-entry';card.open=true;
 const name=document.createElement('summary');name.textContent=c.name;card.append(name);
 const info=document.createElement('p');info.textContent=c.occupation;card.append(info);
 const meta=document.createElement('div');meta.className='field-label';meta.textContent=found.length+' encounter'+(found.length===1?'':'s')+' recorded';card.append(meta);
 for(const e of found){const chapter=document.createElement('details');chapter.className='person-chapter';const heading=document.createElement('summary');heading.textContent=e.title;chapter.append(heading);const loc=document.createElement('div');loc.className='field-label';loc.textContent=e.place;chapter.append(loc);for(const text of e.paragraphs){const p=document.createElement('p');p.textContent=text;chapter.append(p);}card.append(chapter);}sectionContent.append(card);
 }
}
