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
