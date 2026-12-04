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
