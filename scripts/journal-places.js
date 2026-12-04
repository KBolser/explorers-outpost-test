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
