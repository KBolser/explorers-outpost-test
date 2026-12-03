
const duckClues=[
 {id:'adventurer',title:'The Adventurer',clue:"The first duck wanted to see the city from above. He's found himself a lovely view, though his new perch is a little warmer than expected."},
 {id:'daydreamer',title:'The Daydreamer',clue:"The second duck found a peaceful place to rest. Surrounded by colorful blooms, he's perfectly content watching the world go by."},
 {id:'homebody',title:'The Homebody',clue:"The third duck quickly grew tired of exploring. Missing his bathtub, he searched for a little water and found an unexpected place to float."}
];
const colorClues=[
 {id:'garden',title:'A Fading Garden',clue:"A resident's garden isn't looking quite as lively as it once did. Two of their beloved plants have lost more than just their sparkle.",instruction:'Find 2 grey plants.',count:2},
 {id:'bird',title:'Odd Bird Out',clue:'Three little birds gathered for a morning splash, but one seems to have lost something rather important. Perhaps his colorful companions can help him find it.',instruction:'Find 1 grey bird.',count:1},
 {id:'laundry',title:'Washed Out',clue:'Laundry day has taken a strange turn! A few freshly washed belongings seem to have come out looking rather dull.',instruction:'Find 3 grey clothing items.',count:3},
 {id:'fruit',title:'Rotten Luck',clue:"Someone's fresh fruit has lost its cheerful colors. Two pieces look suspiciously different from the rest of the harvest.",instruction:'Find 2 grey fruits.',count:2},
 {id:'party',title:'Party Pooper',clue:'The decorations were ready, but something strange happened before the celebration began. A few festive favorites have faded completely.',instruction:'Find 3 grey party supplies.',count:3}
];
const colorKey='explorers-outpost.discovery-002.colors.v1';
let colorProgress={};
try{const saved=JSON.parse(outpostSession.getItem(colorKey)||'{}');if(saved&&typeof saved==='object'){for(const clue of colorClues){colorProgress[clue.id]=Array.from({length:clue.count},(_,i)=>saved[clue.id]?.[i]===true)}}}catch(e){}
for(const clue of colorClues)if(!colorProgress[clue.id])colorProgress[clue.id]=Array(clue.count).fill(false);
const progressKey='explorers-outpost.discovery-001.ducks.v1';
let duckProgress={};
try{const saved=JSON.parse(outpostSession.getItem(progressKey)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved)){for(const duck of duckClues)duckProgress[duck.id]=saved[duck.id]===true}}catch(e){/* Storage may be disabled. Checkboxes still work for this visit. */}
const content={
 discoveries:{title:'Discoveries',entries:[]},
 tales:{title:'Collected Tales',entries:[]},
 people:{title:'People I’ve Met',entries:[]},
 mysteries:{title:'Unsolved Mysteries',entries:[['Pages yet to be filled','Some questions do not have answers. Not yet, anyway.']]},
 worlds:{title:'World Directory',entries:[]},
 notes:{title:'Field Notes',entries:[]}
};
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
function addDuckDiscovery(){
 const wrapper=document.createElement('div');wrapper.className='entry';
 const heading=document.createElement('strong');heading.textContent='No. 001 — The Great Duck Escape';wrapper.append(heading);
 const intro=document.createElement('p');intro.textContent="I've encountered a rather peculiar situation in Bellwether. Three little bath-time companions have gone missing. Their owner insists they were here only moments ago, but I suspect these adventurous ducklings had other plans. I've gathered a few observations that might help us find them.";wrapper.append(intro);
 const count=document.createElement('div');count.className='duck-progress';count.setAttribute('aria-live','polite');wrapper.append(count);
 const list=document.createElement('div');wrapper.append(list);
 const ending=document.createElement('div');ending.className='case-closed';ending.textContent="Well, that settles it. Three ducks, three rather questionable decisions, and not a single one interested in returning to the bathtub. I'll consider this case closed.";wrapper.append(ending);
 function refresh(){const total=duckClues.filter(d=>duckProgress[d.id]).length;count.textContent=`Ducks accounted for: ${total} / ${duckClues.length}`;ending.hidden=total!==duckClues.length;}
 duckClues.forEach((duck,i)=>{
  const item=document.createElement('div');item.className='duck-clue';
  const label=document.createElement('label');label.className='duck-check';
  const input=document.createElement('input');input.type='checkbox';input.checked=!!duckProgress[duck.id];input.setAttribute('aria-label',`Mark ${duck.title} as found`);
  const words=document.createElement('span');const title=document.createElement('span');title.className='duck-name';title.textContent=`Clue ${i+1}: ${duck.title}`;
  const clue=document.createElement('p');clue.className='duck-description';clue.textContent=duck.clue;
  words.append(title,clue);label.append(input,words);item.append(label);
  const status=document.createElement('div');status.className='duck-status';item.append(status);
  function updateItem(){item.classList.toggle('found',input.checked);status.textContent=input.checked?'✓ Found and recorded':'';}
  input.addEventListener('change',()=>{duckProgress[duck.id]=input.checked;if(!window.explorerCloudActive){try{outpostSession.setItem(progressKey,JSON.stringify(duckProgress))}catch(e){}}window.saveExplorerProgress?.();updateItem();refresh()});
  updateItem();list.append(item);
 });
 refresh();sectionContent.append(wrapper);
}

function addColorDiscovery(){
 const wrapper=document.createElement('div');wrapper.className='entry';
 const heading=document.createElement('strong');heading.textContent='No. 002 — The Case of the Missing Colors';wrapper.append(heading);
 const intro=document.createElement('p');intro.textContent="Something peculiar is happening in Bellwether. I've begun noticing ordinary things losing their colors, seemingly without explanation. I've recorded five rather unusual cases around town. Perhaps you can help me make sense of them.";wrapper.append(intro);
 const count=document.createElement('div');count.className='duck-progress';count.setAttribute('aria-live','polite');wrapper.append(count);
 const list=document.createElement('div');wrapper.append(list);
 const ending=document.createElement('div');ending.className='case-closed';ending.textContent='✓ A new tale uncovered! ';const taleLink=document.createElement('button');taleLink.type='button';taleLink.className='tale-link';taleLink.textContent='Read in Tales ›';taleLink.onclick=()=>showSection('tales');ending.append(taleLink);
 wrapper.append(ending);
 function refresh(){const total=colorClues.reduce((n,c)=>n+colorProgress[c.id].filter(Boolean).length,0);count.textContent=`Missing colors accounted for: ${total} / 11`;ending.hidden=total!==11;}
 colorClues.forEach((clue,i)=>{
  const item=document.createElement('div');item.className='color-clue';
  const title=document.createElement('div');title.className='color-clue-title';title.textContent=`Clue ${i+1}: ${clue.title}`;
  const description=document.createElement('p');description.className='duck-description';description.textContent=clue.clue;
  const instruction=document.createElement('div');instruction.className='color-instruction';instruction.textContent=clue.instruction;
  const checks=document.createElement('div');checks.className='object-checks';
  const status=document.createElement('div');status.className='clue-count';
  clue.count&&Array.from({length:clue.count},(_,j)=>{
   const label=document.createElement('label');label.className='object-check';
   const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.checked=colorProgress[clue.id][j];checkbox.setAttribute('aria-label',`${clue.title}: object ${j+1} found`);
   const labelText=document.createElement('span');labelText.textContent=clue.count===1?'Found':`No. ${j+1}`;
   label.append(checkbox,labelText);checks.append(label);
   checkbox.addEventListener('change',()=>{colorProgress[clue.id][j]=checkbox.checked;if(!window.explorerCloudActive){try{outpostSession.setItem(colorKey,JSON.stringify(colorProgress))}catch(e){}}window.saveExplorerProgress?.();updateStatus();refresh()});
  });
  function updateStatus(){const n=colorProgress[clue.id].filter(Boolean).length;status.textContent=n===clue.count?'✓ All found':`${n} of ${clue.count} found`}
  updateStatus();item.append(title,description,instruction,checks,status);list.append(item);
 });
 refresh();sectionContent.append(wrapper);
}
function addTales(){
 const intro=document.createElement('p');intro.className='field-intro';intro.textContent='Every discovery has a story. Some simply take a little longer to uncover.';sectionContent.append(intro);
 const unlocked=colorClues.every(c=>colorProgress[c.id].every(Boolean));
 const count=document.createElement('div');count.className='duck-progress';count.textContent=unlocked?'1 tale collected':'0 tales collected';sectionContent.append(count);
 if(!unlocked){const locked=document.createElement('p');locked.className='world-ending';locked.textContent='An unwritten tale awaits. Complete a discovery to uncover its story.';sectionContent.append(locked);return;}
 const details=document.createElement('details');details.className='entry tale-entry';const summary=document.createElement('summary');summary.textContent='A Peculiar Appetite';details.append(summary);
 const ending=document.createElement('div');ending.className='case-closed concluding-record';
 const recordTitle=document.createElement('div');recordTitle.className='field-label';recordTitle.textContent='BELLWETHER · DISCOVERY 002';ending.append(recordTitle);

 const recordImage=document.createElement('img');recordImage.src='assets/color-collector-sketch.png';recordImage.alt='Traveler’s sketch of the little color-eating creature nibbling fabric';recordImage.className='collector-sketch';
 const paragraphs=["As it turns out, Bellwether’s missing colors were not the result of some strange illness, nor were they a particularly elaborate prank.", "A local inventor has been caring for a rather peculiar little creature with an appetite for color. Having escaped through an open window, the creature helped itself to an assortment of things around town.", "Eleven unfortunate snacks have now been accounted for.", "The creature has since been returned to the workshop, where it appears perfectly content nibbling on scraps of colorful fabric. The inventor assures me that the missing colors will eventually return.", "I am told the little fellow is quite charming. Though, should I ever have the pleasure of meeting him, I think I’ll wear grey.", "— A fellow traveler"];
 paragraphs.forEach((value,i)=>{const paragraph=document.createElement('p');paragraph.className='concluding-paragraph';paragraph.textContent=value;ending.append(paragraph);if(i===0)ending.append(recordImage);});
 details.append(ending);sectionContent.append(details);
}
const worldEntries=[
 {name:'Bellwether',description:'A bustling little city with peculiar residents, curious happenings, and more secrets than its streets might suggest.',found:'Every journey begins somewhere. Mine began here, though I suspect Bellwether is far more than a starting point.'},
 {name:'Toadstool Falls',description:'An extraordinary forest where mushrooms tower overhead and the familiar becomes wonderfully strange.',found:"I discovered that not every television in Bellwether shows ordinary programs. One offered a view of a forest unlike any I'd seen. Naturally, I had to take a closer look."},
 {name:'Highhollow',description:'A city suspended high above the ground, where rooftops meet the clouds and the streets seem to defy reason.',found:"Another apartment. Another television. This time, instead of a forest, I found a city in the sky. I'm beginning to think Bellwether's residents have no idea what's hiding in their living rooms."}
];
function addWorldDirectory(){
 const intro=document.createElement('p');intro.className='world-intro';intro.textContent="I've learned that the strangest places are often hidden in the most ordinary things. Here are the worlds I've encountered along the way.";sectionContent.append(intro);
 for(const world of worldEntries){
  if(world.name!=='Bellwether' && !(world.name==='Toadstool Falls' && window.explorerWelcomes?.get().toadstool))continue;
  const entry=document.createElement('div');entry.className='entry world-entry';
  const name=document.createElement('strong');name.textContent=world.name;
  const description=document.createElement('p');description.textContent=world.description;
  const label=document.createElement('div');label.className='world-found-label';label.textContent='How I Found It';
  const found=document.createElement('p');found.className='world-found';found.textContent=world.found;
  entry.append(name,description,label,found);sectionContent.append(entry);
 }
 const ending=document.createElement('p');ending.className='world-ending';ending.textContent='More places remain to be discovered...';sectionContent.append(ending);
}
const fieldNotes=[
 {title:'A City of Little Things',location:'BELLWETHER',paragraphs:["I've spent quite some time wandering the streets of Bellwether. At first glance, it seems like an ordinary place. People go about their days, windows glow in the evenings, and somewhere, someone is always in a hurry.","But I've begun to notice something rather wonderful. The longer I look, the more there is to see."]},
 {title:'An Odd Way to Travel',location:'BELLWETHER',paragraphs:["I've heard of people getting lost in a good television program, but I never expected to take the expression quite so literally.","I'm beginning to suspect that the residents of Bellwether have no idea just how interesting their televisions really are."]},
 {title:'A Thought Before Leaving',location:'BELLWETHER',paragraphs:["It's strange how easily we overlook the things right in front of us. I wonder how many extraordinary places I've walked past without ever noticing.","Perhaps I'll take the long way home today."]}
];
const COLLECTIBLE_NOTE_ID='bellwether-arrival-001';
const collectibleNote={title:'First Impressions of Bellwether',location:'BELLWETHER',paragraphs:['At first glance, Bellwether seems like an ordinary place. But the longer I look, the more there is to see.']};
const FIELD_GUEST_KEY='explorers-outpost-field-records-v1';
let collectedFieldNotes=[];
try{collectedFieldNotes=JSON.parse(outpostSession.getItem(FIELD_GUEST_KEY)||'[]');if(!Array.isArray(collectedFieldNotes))collectedFieldNotes=[];}catch{collectedFieldNotes=[];}
function saveGuestFieldNotes(){try{outpostSession.setItem(FIELD_GUEST_KEY,JSON.stringify(collectedFieldNotes));}catch{}}
window.explorerFieldNotes={
 get(){return [...collectedFieldNotes]},
 apply(ids){collectedFieldNotes=Array.isArray(ids)?ids.filter(x=>x===COLLECTIBLE_NOTE_ID):[];saveGuestFieldNotes();if(document.querySelector('.tab[aria-selected="true"]')?.dataset.section==='notes')showSection('field');},
 collect(id){if(id!==COLLECTIBLE_NOTE_ID||collectedFieldNotes.includes(id))return false;collectedFieldNotes.push(id);saveGuestFieldNotes();if(window.explorerCloudActive&&window.saveExplorerProgress)window.saveExplorerProgress();if(document.querySelector('.tab[aria-selected="true"]')?.dataset.section==='notes')showSection('field');return true;},
 has(id){return collectedFieldNotes.includes(id)}
};
function addFieldNotes(){
 const intro=document.createElement('p');intro.className='field-intro';intro.textContent='Not every peculiar thing is a mystery to solve. Some are simply worth remembering.';sectionContent.append(intro);
 if(collectedFieldNotes.includes(COLLECTIBLE_NOTE_ID)){
  const entry=document.createElement('article');entry.className='entry field-entry';
  const label=document.createElement('div');label.className='field-label';label.textContent='COLLECTED FIELD RECORD · BELLWETHER';
  const title=document.createElement('strong');title.textContent=collectibleNote.title;
  const paragraph=document.createElement('p');paragraph.textContent=collectibleNote.paragraphs[0];
  entry.append(label,title,paragraph);sectionContent.append(entry);
 }
 fieldNotes.forEach((note,i)=>{
  const entry=document.createElement('article');entry.className='entry field-entry';
  const label=document.createElement('div');label.className='field-label';label.textContent=`ENTRY NO. ${String(i+1).padStart(3,'0')} · ${note.location}`;
  const title=document.createElement('strong');title.textContent=note.title;
  entry.append(label,title);
  for(const paragraph of note.paragraphs){const p=document.createElement('p');p.textContent=paragraph;entry.append(p)}
  sectionContent.append(entry);
 });
}
const dialog=document.getElementById('journal'),openBtn=document.getElementById('openJournal'),closeBtn=document.getElementById('closeJournal'),sectionContent=document.getElementById('sectionContent');
function showSection(name){const section=content[name];sectionContent.replaceChildren();const h=document.createElement('h2');h.textContent=section.title;sectionContent.append(h);if(name==='discoveries'){addDuckDiscovery();addColorDiscovery();}if(name==='tales')addTales();if(name==='people')addPeople();if(name==='worlds')addWorldDirectory();if(name==='notes')addFieldNotes();for(const [heading,body] of section.entries){const div=document.createElement('div');div.className='entry';const strong=document.createElement('strong');strong.textContent=heading;const p=document.createElement('p');p.textContent=body;div.append(strong,p);sectionContent.append(div)}document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.section===name)))}
function setOpen(isOpen){dialog.classList.toggle('open',isOpen);dialog.setAttribute('aria-hidden',String(!isOpen));if(isOpen)closeBtn.focus();else openBtn.focus()}
openBtn.addEventListener('click',()=>setOpen(true));closeBtn.addEventListener('click',()=>setOpen(false));document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>showSection(b.dataset.section)));dialog.addEventListener('click',e=>{if(e.target===dialog)setOpen(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.classList.contains('open'))setOpen(false);if(e.key==='Tab'&&dialog.classList.contains('open')){const focusables=[closeBtn,...dialog.querySelectorAll('.tab')];const first=focusables[0],last=focusables.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});showSection('discoveries');
const STAMP_GUEST_KEY='outpost-bellwether-stamp-v17';
let bellwetherStamped=false;
try{bellwetherStamped=outpostSession.getItem(STAMP_GUEST_KEY)==='true'}catch(_){}
window.explorerPassportStamps={
 get(){return bellwetherStamped},
 apply(value){bellwetherStamped=value===true;window.dispatchEvent(new Event('outpost-stamp-changed'))},
 claim(){if(bellwetherStamped)return;bellwetherStamped=true;try{outpostSession.setItem(STAMP_GUEST_KEY,'true')}catch(_){};window.dispatchEvent(new Event('outpost-stamp-changed'));if(window.explorerCloudActive&&window.saveExplorerProgress)window.saveExplorerProgress()}
};
// Welcome history uses the same account progress record as discoveries.
let toadStamped=false;try{toadStamped=outpostSession.getItem("toad-stamp")==="true"}catch(_){}
let welcomedPlaces={};
try{welcomedPlaces=JSON.parse(outpostSession.getItem('welcome-places')||'{}')}catch(_){}
window.explorerWelcomeReady=outpostTesting;
window.explorerWelcomes={
 get(){return {...welcomedPlaces}},
 apply(value){welcomedPlaces={...(value||{})};window.dispatchEvent(new Event("toad-changed"))},
 claim(place){if(!window.explorerWelcomeReady||window.explorerDiscoveryReady?.()===false||welcomedPlaces[place])return false;welcomedPlaces[place]=true;if(window.explorerCloudActive)window.saveExplorerProgress?.();else try{outpostSession.setItem('welcome-places',JSON.stringify(welcomedPlaces))}catch(_){};return true}
};
window.explorerProgressBridge={
 snapshot(){return {ducks:Object.fromEntries(duckClues.map(d=>[d.id,!!duckProgress[d.id]])),colors:Object.fromEntries(colorClues.map(c=>[c.id,colorProgress[c.id].map(Boolean)])),characters:[...characterProgress],welcomes:window.explorerWelcomes.get(),fieldRecords:window.explorerFieldNotes.get(),stamps:{bellwether:window.explorerPassportStamps.get(),toadstool:toadStamped}}},
 apply(progress){characterProgress=cleanEncounters(progress?.characters);refreshPeople();toadStamped=progress?.stamps?.toadstool===true;window.explorerWelcomes.apply(progress?.welcomes);const d=progress?.ducks||{},c=progress?.colors||{};window.explorerFieldNotes.apply(progress?.fieldRecords||[]);window.explorerPassportStamps.apply(progress?.stamps?.bellwether===true);for(const duck of duckClues)duckProgress[duck.id]=d[duck.id]===true;for(const clue of colorClues)colorProgress[clue.id]=Array.from({length:clue.count},(_,i)=>c[clue.id]?.[i]===true);if(document.querySelector('.tab[data-section="discoveries"]')?.getAttribute('aria-selected')==='true')showSection('discoveries');else if(document.querySelector('.tab[data-section="tales"]')?.getAttribute('aria-selected')==='true')showSection('tales')}
};
