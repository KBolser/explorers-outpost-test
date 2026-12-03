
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
