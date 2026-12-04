const colorKey='explorers-outpost.discovery-002.colors.v1';
let colorProgress={};
try{const saved=JSON.parse(outpostSession.getItem(colorKey)||'{}');if(saved&&typeof saved==='object'){for(const clue of colorClues){colorProgress[clue.id]=Array.from({length:clue.count},(_,i)=>saved[clue.id]?.[i]===true)}}}catch(e){}
for(const clue of colorClues)if(!colorProgress[clue.id])colorProgress[clue.id]=Array(clue.count).fill(false);
const progressKey='explorers-outpost.discovery-001.ducks.v1';
let duckProgress={};
try{const saved=JSON.parse(outpostSession.getItem(progressKey)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved)){for(const duck of duckClues)duckProgress[duck.id]=saved[duck.id]===true}}catch(e){/* Storage may be disabled. Checkboxes still work for this visit. */}
