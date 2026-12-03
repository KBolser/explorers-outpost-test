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
