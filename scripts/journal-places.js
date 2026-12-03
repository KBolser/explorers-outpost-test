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
