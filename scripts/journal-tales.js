function addTales(){
 const intro=document.createElement('p');intro.className='field-intro';intro.textContent='Every discovery has a story. Some simply take a little longer to uncover.';sectionContent.append(intro);
 const unlocked=colorClues.every(c=>colorProgress[c.id].every(Boolean));
 const count=document.createElement('div');count.className='duck-progress';count.textContent=unlocked?'1 tale collected':'0 tales collected';sectionContent.append(count);
 if(!unlocked){const locked=document.createElement('p');locked.className='world-ending';locked.textContent='An unwritten tale awaits. Complete a discovery to uncover its story.';sectionContent.append(locked);return;}
 const details=document.createElement('details');details.className='entry tale-entry';const summary=document.createElement('summary');summary.textContent=colorCollectorTale.title;details.append(summary);
 const ending=document.createElement('div');ending.className='case-closed concluding-record';
 const recordTitle=document.createElement('div');recordTitle.className='field-label';recordTitle.textContent=colorCollectorTale.label;ending.append(recordTitle);

 const recordImage=document.createElement('img');recordImage.src=colorCollectorTale.image;recordImage.alt=colorCollectorTale.imageAlt;recordImage.className='collector-sketch';
 const paragraphs=colorCollectorTale.paragraphs;
 paragraphs.forEach((value,i)=>{const paragraph=document.createElement('p');paragraph.className='concluding-paragraph';paragraph.textContent=value;ending.append(paragraph);if(i===0)ending.append(recordImage);});
 details.append(ending);sectionContent.append(details);
}
