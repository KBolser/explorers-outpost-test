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
