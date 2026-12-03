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
